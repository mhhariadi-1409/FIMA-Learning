import { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { SantriGroup, SantriMediaPost, SantriMediaType } from '../types';

const GROUP_STORAGE_KEY = 'fima_santri_forum_group_v1';
const LIKED_STORAGE_PREFIX = 'fima_santri_liked_v1_';

function collectionNameForGroup(group: SantriGroup): 'santriwanMedia' | 'santriwatiMedia' {
  return group === 'santriwan' ? 'santriwanMedia' : 'santriwatiMedia';
}

function cacheKeyForGroup(group: SantriGroup): string {
  return `fima_media_cache_v1_${group}`;
}

export function getSavedSantriGroup(): SantriGroup | null {
  try {
    const val = localStorage.getItem(GROUP_STORAGE_KEY);
    if (val === 'santriwan' || val === 'santriwati') return val;
    return null;
  } catch {
    return null;
  }
}

export function saveSantriGroup(group: SantriGroup | null): void {
  try {
    if (group === 'santriwan' || group === 'santriwati') {
      localStorage.setItem(GROUP_STORAGE_KEY, group);
    } else {
      localStorage.removeItem(GROUP_STORAGE_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

export function loadLocalMediaCache(group: SantriGroup): SantriMediaPost[] {
  try {
    const raw = localStorage.getItem(cacheKeyForGroup(group));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return (parsed as SantriMediaPost[]).filter((p) => p && p.group === group);
  } catch {
    return [];
  }
}

function saveLocalMediaCache(group: SantriGroup, posts: SantriMediaPost[]): void {
  try {
    const strictlyFiltered = posts.filter((p) => p.group === group).slice(0, 40);
    localStorage.setItem(cacheKeyForGroup(group), JSON.stringify(strictlyFiltered));
  } catch {
    // ignore quota errors
  }
}

export function getLikedPostIds(group: SantriGroup): Set<string> {
  try {
    const raw = localStorage.getItem(`${LIKED_STORAGE_PREFIX}${group}`);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? new Set(arr.map(String)) : new Set();
  } catch {
    return new Set();
  }
}

function markPostLiked(group: SantriGroup, postId: string): void {
  try {
    const liked = getLikedPostIds(group);
    liked.add(postId);
    localStorage.setItem(
      `${LIKED_STORAGE_PREFIX}${group}`,
      JSON.stringify(Array.from(liked).slice(-200))
    );
  } catch {
    // ignore
  }
}

function mapDocToPost(
  id: string,
  data: Record<string, unknown>,
  expectedGroup: SantriGroup
): SantriMediaPost {
  const createdTs = data.createdAt as { toDate?: () => Date } | undefined;
  const updatedTs = data.updatedAt as { toDate?: () => Date } | undefined;
  const nowIso = new Date().toISOString();

  return {
    id,
    group: expectedGroup,
    mediaType: data.mediaType === 'video' ? 'video' : 'foto',
    title: String(data.title || '').slice(0, 100),
    caption: String(data.caption || '').slice(0, 320),
    mediaUrl: String(data.mediaUrl || ''),
    authorName: String(data.authorName || 'Santri FIMA').slice(0, 60),
    authorClass: String(data.authorClass || '-').slice(0, 40),
    createdByKey: String(data.createdByKey || 'local_santri'),
    likesCount: Math.max(0, Number(data.likesCount || 0)),
    isApproved: Boolean(data.isApproved),
    createdAtIso: createdTs?.toDate ? createdTs.toDate().toISOString() : nowIso,
    updatedAtIso: updatedTs?.toDate ? updatedTs.toDate().toISOString() : nowIso,
  };
}

export async function fetchSantriMediaPosts(
  group: SantriGroup,
  options: { isOnline: boolean; includeHiddenForSuperAdmin?: boolean }
): Promise<SantriMediaPost[]> {
  const colName = collectionNameForGroup(group);
  const local = loadLocalMediaCache(group);

  if (!options.isOnline) {
    return options.includeHiddenForSuperAdmin
      ? local
      : local.filter((p) => p.isApproved);
  }

  try {
    const q = options.includeHiddenForSuperAdmin
      ? query(collection(db, colName), limit(60))
      : query(
          collection(db, colName),
          where('group', '==', group),
          where('isApproved', '==', true),
          limit(50)
        );
    const snap = await getDocs(q);
    const posts = snap.docs
      .map((d) => mapDocToPost(d.id, d.data() as Record<string, unknown>, group))
      .sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso));
    saveLocalMediaCache(group, posts);
    return posts;
  } catch (err) {
    console.warn(`Gagal memuat ${colName}, memakai cache lokal:`, err);
    return options.includeHiddenForSuperAdmin
      ? local
      : local.filter((p) => p.isApproved);
  }
}

export function isValidMediaUrlForPost(url: string, mediaType: SantriMediaType): boolean {
  const trimmed = url.trim();
  if (trimmed.length < 8 || trimmed.length > 350000) return false;
  if (/^https:\/\/.+/.test(trimmed)) return true;
  if (
    mediaType === 'foto' &&
    /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(trimmed)
  ) {
    return true;
  }
  return false;
}

export async function createSantriMediaPost(
  group: SantriGroup,
  payload: {
    mediaType: SantriMediaType;
    title: string;
    caption: string;
    mediaUrl: string;
    authorName: string;
    authorClass: string;
  },
  currentUser: User | null,
  fallbackKey: string
): Promise<SantriMediaPost> {
  const colName = collectionNameForGroup(group);
  const title = payload.title.trim().slice(0, 100);
  const caption = payload.caption.trim().slice(0, 320);
  const mediaUrl = payload.mediaUrl.trim();
  const authorName = payload.authorName.trim().slice(0, 60);
  const authorClass = (payload.authorClass.trim() || 'SMP').slice(0, 40);

  if (title.length < 2) throw new Error('Judul kiriman minimal 2 karakter.');
  if (caption.length < 2) throw new Error('Keterangan singkat minimal 2 karakter.');
  if (authorName.length < 2) throw new Error('Nama pengirim minimal 2 karakter.');
  if (!isValidMediaUrlForPost(mediaUrl, payload.mediaType)) {
    throw new Error(
      payload.mediaType === 'foto'
        ? 'Gunakan unggahan foto (JPG/PNG/WebP maks. ~220 KB) atau tautan https:// yang valid.'
        : 'Gunakan tautan video https:// yang valid (misalnya YouTube, Google Drive, atau tautan MP4).'
    );
  }

  const rawKey = currentUser?.uid || fallbackKey || 'santri_local';
  const createdByKey = rawKey.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128);
  const safeCreatedByKey = createdByKey.length >= 2 ? createdByKey : 'santri_local';

  const postId = `${group === 'santriwan' ? 'sw' : 'si'}_${Date.now().toString(36)}_${Math.random()
    .toString(36)
    .slice(2, 6)}`.slice(0, 64);

  const ref = doc(db, colName, postId);
  try {
    await setDoc(ref, {
      id: postId,
      group,
      mediaType: payload.mediaType,
      title,
      caption,
      mediaUrl,
      authorName,
      authorClass,
      createdByKey: safeCreatedByKey,
      likesCount: 0,
      isApproved: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `${colName}/${postId}`);
  }

  const nowIso = new Date().toISOString();
  const created: SantriMediaPost = {
    id: postId,
    group,
    mediaType: payload.mediaType,
    title,
    caption,
    mediaUrl,
    authorName,
    authorClass,
    createdByKey: safeCreatedByKey,
    likesCount: 0,
    isApproved: true,
    createdAtIso: nowIso,
    updatedAtIso: nowIso,
  };

  const cached = loadLocalMediaCache(group);
  saveLocalMediaCache(group, [created, ...cached]);
  return created;
}

export async function likeSantriMediaPost(
  group: SantriGroup,
  post: SantriMediaPost
): Promise<number> {
  const liked = getLikedPostIds(group);
  if (liked.has(post.id)) return post.likesCount;

  const colName = collectionNameForGroup(group);
  const nextLikes = Math.min(100000, Math.max(0, post.likesCount) + 1);
  try {
    await updateDoc(doc(db, colName, post.id), {
      likesCount: nextLikes,
      updatedAt: serverTimestamp(),
    });
    markPostLiked(group, post.id);
    return nextLikes;
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `${colName}/${post.id}`);
  }
}

export async function superAdminToggleSantriMediaApproval(
  group: SantriGroup,
  postId: string,
  nextApproved: boolean
): Promise<void> {
  const colName = collectionNameForGroup(group);
  try {
    await updateDoc(doc(db, colName, postId), {
      isApproved: nextApproved,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `${colName}/${postId}`);
  }
}

export async function superAdminDeleteSantriMediaPost(
  group: SantriGroup,
  postId: string
): Promise<void> {
  const colName = collectionNameForGroup(group);
  try {
    await deleteDoc(doc(db, colName, postId));
    const remaining = loadLocalMediaCache(group).filter((p) => p.id !== postId);
    saveLocalMediaCache(group, remaining);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `${colName}/${postId}`);
  }
}

export function extractVideoEmbedUrl(rawUrl: string): { kind: 'iframe' | 'video' | 'link'; url: string } {
  const trimmed = rawUrl.trim();
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();

    // YouTube watch / share / shorts
    if (host.includes('youtube.com') || host.includes('youtu.be')) {
      let videoId = '';
      if (host.includes('youtu.be')) {
        videoId = parsed.pathname.replace('/', '').split('/')[0];
      } else if (parsed.pathname.startsWith('/shorts/')) {
        videoId = parsed.pathname.split('/shorts/')[1]?.split('/')[0] || '';
      } else if (parsed.pathname.startsWith('/embed/')) {
        videoId = parsed.pathname.split('/embed/')[1]?.split('/')[0] || '';
      } else {
        videoId = parsed.searchParams.get('v') || '';
      }
      if (/^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) {
        return {
          kind: 'iframe',
          url: `https://www.youtube-nocookie.com/embed/${videoId}`,
        };
      }
    }

    // Google Drive file preview
    if (host.includes('drive.google.com')) {
      const match = parsed.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
      if (match?.[1]) {
        return {
          kind: 'iframe',
          url: `https://drive.google.com/file/d/${match[1]}/preview`,
        };
      }
    }

    // Direct MP4 / WebM
    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(parsed.pathname)) {
      return { kind: 'video', url: trimmed };
    }
  } catch {
    // ignore invalid URL
  }
  return { kind: 'link', url: trimmed };
}

export async function compressForumPhotoToDataUrl(file: File): Promise<string> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Gagal membaca berkas gambar.'));
      el.src = objectUrl;
    });

    const maxWidth = 820;
    const scale = img.width > maxWidth ? maxWidth / img.width : 1;
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Browser tidak mendukung kompresi foto.');
    ctx.drawImage(img, 0, 0, width, height);

    let dataUrl = canvas.toDataURL('image/jpeg', 0.72);
    if (dataUrl.length > 290000) {
      dataUrl = canvas.toDataURL('image/jpeg', 0.52);
    }
    if (dataUrl.length > 340000) {
      throw new Error('Ukuran foto terlalu besar setelah kompresi. Pilih foto lain atau gunakan tautan.');
    }
    return dataUrl;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
