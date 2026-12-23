import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { User } from 'firebase/auth';
import {
  Camera,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  Film,
  Heart,
  ImagePlus,
  Lock,
  Plus,
  RefreshCw,
  ShieldCheck,
  Trash2,
  Users,
  Video,
  X,
} from 'lucide-react';
import {
  compressForumPhotoToDataUrl,
  createSantriMediaPost,
  extractVideoEmbedUrl,
  fetchSantriMediaPosts,
  getLikedPostIds,
  getSavedSantriGroup,
  likeSantriMediaPost,
  saveSantriGroup,
  superAdminDeleteSantriMediaPost,
  superAdminToggleSantriMediaApproval,
} from '../services/santriMediaService';
import { QUICK_CLASS_OPTIONS } from '../services/learningEngine';
import { SantriGroup, SantriMediaPost, SantriMediaType, StudentState } from '../types';

interface SantriMediaForumViewProps {
  currentUser: User | null;
  studentState: StudentState;
  activeVisitorName: string;
  isOffline: boolean;
}

function formatDateId(iso: string): string {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

export const SantriMediaForumView: React.FC<SantriMediaForumViewProps> = ({
  currentUser,
  studentState,
  activeVisitorName,
  isOffline,
}) => {
  const isSuperAdmin =
    !!currentUser && !!currentUser.emailVerified && studentState.role === 'superadmin';

  const [selectedGroup, setSelectedGroup] = useState<SantriGroup | null>(() => {
    const saved = getSavedSantriGroup();
    if (saved) return saved;
    return null;
  });

  // Superadmin starts inspecting Santriwan separately (never combined in one feed)
  const effectiveGroup: SantriGroup | null = isSuperAdmin
    ? selectedGroup || 'santriwan'
    : selectedGroup;

  const [posts, setPosts] = useState<SantriMediaPost[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [mediaFilter, setMediaFilter] = useState<'semua' | SantriMediaType>('semua');
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());

  // Composer state
  const [showComposer, setShowComposer] = useState(false);
  const [postMediaType, setPostMediaType] = useState<SantriMediaType>('foto');
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [mediaUrl, setMediaUrl] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [authorClass, setAuthorClass] = useState(studentState.classLevel || 'Kelas 7');
  const [isCompressing, setIsCompressing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  // Explicit reset confirmation modal for shared device
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // Pre-fill author name cleanly
  useEffect(() => {
    const preferred =
      activeVisitorName ||
      (studentState.displayName && studentState.displayName !== 'Siswa FIMA'
        ? studentState.displayName
        : '');
    if (preferred && !authorName) {
      setAuthorName(preferred);
    }
  }, [activeVisitorName, studentState.displayName, authorName]);

  const loadPosts = useCallback(async (group: SantriGroup) => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const list = await fetchSantriMediaPosts(group, {
        isOnline: !isOffline,
        includeHiddenForSuperAdmin: isSuperAdmin,
      });
      // Extra client-side isolation guard: never mix groups
      setPosts(list.filter((p) => p.group === group));
      setLikedIds(getLikedPostIds(group));
    } catch (err) {
      setLoadError(
        err instanceof Error ? err.message : 'Gagal memuat kiriman forum. Coba muat ulang.'
      );
    } finally {
      setIsLoading(false);
    }
  }, [isOffline, isSuperAdmin]);

  useEffect(() => {
    if (!effectiveGroup) {
      setPosts([]);
      return;
    }
    loadPosts(effectiveGroup);
  }, [effectiveGroup, loadPosts]);

  const visiblePosts = useMemo(() => {
    if (!effectiveGroup) return [];
    return posts.filter((p) => {
      if (p.group !== effectiveGroup) return false;
      if (mediaFilter !== 'semua' && p.mediaType !== mediaFilter) return false;
      return true;
    });
  }, [posts, effectiveGroup, mediaFilter]);

  const handleChooseGroup = (group: SantriGroup) => {
    saveSantriGroup(group);
    setSelectedGroup(group);
    setMediaFilter('semua');
    setShowComposer(false);
    setFormError(null);
    setFormSuccess(null);
  };

  const handleResetDeviceGroup = () => {
    saveSantriGroup(null);
    setSelectedGroup(null);
    setPosts([]);
    setShowComposer(false);
    setShowResetConfirm(false);
  };

  const handlePickPhotoFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFormError(null);
    if (!file.type.startsWith('image/')) {
      setFormError('Pilih berkas gambar (JPG, PNG, atau WebP).');
      return;
    }
    setIsCompressing(true);
    try {
      const dataUrl = await compressForumPhotoToDataUrl(file);
      setMediaUrl(dataUrl);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Gagal memproses foto.');
    } finally {
      setIsCompressing(false);
    }
  };

  const handleSubmitPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!effectiveGroup) return;
    setFormError(null);
    setFormSuccess(null);

    if (isOffline) {
      setFormError('Sedang dalam Mode Offline. Hubungkan internet untuk mengirim foto atau video.');
      return;
    }

    setIsSubmitting(true);
    try {
      const created = await createSantriMediaPost(
        effectiveGroup,
        {
          mediaType: postMediaType,
          title,
          caption,
          mediaUrl,
          authorName,
          authorClass,
        },
        currentUser,
        studentState.uid || `santri_${effectiveGroup}`
      );
      setPosts((prev) => [created, ...prev.filter((p) => p.group === effectiveGroup)]);
      setTitle('');
      setCaption('');
      setMediaUrl('');
      setFormSuccess(
        `Kiriman berhasil dibagikan ke ${
          effectiveGroup === 'santriwan' ? 'Forum Santriwan (Putra)' : 'Forum Santriwati (Putri)'
        }.`
      );
      setShowComposer(false);
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : 'Gagal mengirim ke forum. Periksa kembali isian.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLike = async (post: SantriMediaPost) => {
    if (!effectiveGroup || isOffline || likedIds.has(post.id)) return;
    try {
      const nextLikes = await likeSantriMediaPost(effectiveGroup, post);
      setLikedIds((prev) => {
        const next = new Set(prev);
        next.add(post.id);
        return next;
      });
      setPosts((prev) =>
        prev.map((item) => (item.id === post.id ? { ...item, likesCount: nextLikes } : item))
      );
    } catch (err) {
      console.warn('Gagal memberi apresiasi:', err);
    }
  };

  const handleToggleApproval = async (post: SantriMediaPost) => {
    if (!effectiveGroup || !isSuperAdmin) return;
    const next = !post.isApproved;
    try {
      await superAdminToggleSantriMediaApproval(effectiveGroup, post.id, next);
      setPosts((prev) =>
        prev.map((item) => (item.id === post.id ? { ...item, isApproved: next } : item))
      );
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Gagal mengubah status tampil.');
    }
  };

  const handleDeletePost = async (post: SantriMediaPost) => {
    if (!effectiveGroup || !isSuperAdmin) return;
    try {
      await superAdminDeleteSantriMediaPost(effectiveGroup, post.id);
      setPosts((prev) => prev.filter((item) => item.id !== post.id));
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Gagal menghapus kiriman.');
    }
  };

  // ==================== STRICT GROUP GATE (For Non-Superadmin Not Yet Selected) ====================
  if (!effectiveGroup) {
    return (
      <div className="space-y-6">
        <section className="rounded-2xl bg-[#0B1936] text-white border border-[#1E3A6E] p-6 sm:p-8 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#FBBF24]">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Forum Foto &amp; Video Santri · Dipisahkan Sesuai Adab Pesantren</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold leading-snug">
            Pilih Ruang Khusus Sebelum Masuk Forum Foto &amp; Video
          </h1>
          <p className="text-xs sm:text-sm text-[#CBD8F0] leading-relaxed max-w-2xl">
            Untuk menjaga kenyamanan dan adab belajar, dokumentasi foto dan video{' '}
            <strong>Santriwan (Putra)</strong> dan <strong>Santriwati (Putri)</strong> disimpan di
            dua forum yang <strong>terpisah sepenuhnya</strong> dan tidak pernah dicampur dalam
            satu layar.
          </p>
        </section>

        <div className="grid md:grid-cols-2 gap-5">
          {/* Santriwan Gate Card */}
          <button
            type="button"
            onClick={() => handleChooseGroup('santriwan')}
            className="text-left rounded-2xl bg-white dark:bg-[#0E1B33] border-2 border-[#1E3A6E]/25 dark:border-[#1E3A6E] hover:border-[#2563EB] dark:hover:border-[#38BDF8] p-6 sm:p-7 space-y-4 transition-colors cursor-pointer"
          >
            <div className="w-12 h-12 rounded-xl bg-[#DBEAFE] dark:bg-[#132D5E] text-[#1D4ED8] dark:text-[#38BDF8] flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-xl font-bold text-[#0B1730] dark:text-white">
                Forum Santriwan (Putra)
              </h2>
              <p className="text-xs sm:text-sm text-[#4A5B7C] dark:text-[#CBD8F0] leading-relaxed">
                Khusus foto kegiatan belajar, eksperimen IPA, dan video karya sesama{' '}
                <strong>Santriwan (Putra)</strong>.
              </p>
            </div>
            <div className="pt-2 text-xs sm:text-sm font-bold text-[#1D4ED8] dark:text-[#38BDF8] inline-flex items-center gap-1.5">
              <span>Masuk Forum Santriwan</span>
              <Lock className="w-3.5 h-3.5" />
            </div>
          </button>

          {/* Santriwati Gate Card */}
          <button
            type="button"
            onClick={() => handleChooseGroup('santriwati')}
            className="text-left rounded-2xl bg-white dark:bg-[#0E1B33] border-2 border-emerald-700/25 dark:border-emerald-800 hover:border-emerald-600 dark:hover:border-emerald-400 p-6 sm:p-7 space-y-4 transition-colors cursor-pointer"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-xl font-bold text-[#0B1730] dark:text-white">
                Forum Santriwati (Putri)
              </h2>
              <p className="text-xs sm:text-sm text-[#4A5B7C] dark:text-[#CBD8F0] leading-relaxed">
                Khusus foto kegiatan belajar, eksperimen IPA, dan video karya sesama{' '}
                <strong>Santriwati (Putri)</strong>.
              </p>
            </div>
            <div className="pt-2 text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-300 inline-flex items-center gap-1.5">
              <span>Masuk Forum Santriwati</span>
              <Lock className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>
      </div>
    );
  }

  const isPutra = effectiveGroup === 'santriwan';
  const groupTitle = isPutra ? 'Forum Santriwan (Putra)' : 'Forum Santriwati (Putri)';
  const groupSubtitle = isPutra
    ? 'Dokumentasi foto dan video khusus sesama santriwan — terpisah sepenuhnya dari forum santriwati.'
    : 'Dokumentasi foto dan video khusus sesama santriwati — terpisah sepenuhnya dari forum santriwan.';

  const photoCount = posts.filter((p) => p.mediaType === 'foto').length;
  const videoCount = posts.filter((p) => p.mediaType === 'video').length;

  return (
    <div className="space-y-6">
      {/* Header Banner — Strictly Segregated Visual Identity */}
      <section
        className={`rounded-2xl border p-5 sm:p-6 text-white space-y-4 ${
          isPutra
            ? 'bg-[#0B1936] border-[#1E3A6E]'
            : 'bg-[#0A2B24] border-emerald-800/80'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#FBBF24]">
              <Lock className="w-3.5 h-3.5 shrink-0" />
              <span>Ruang Khusus Terpisah · Tidak Dicampur</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold leading-snug">{groupTitle}</h1>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed max-w-2xl">
              {groupSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setFormError(null);
                setFormSuccess(null);
                setShowComposer((v) => !v);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#071124] font-bold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {showComposer ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              <span>{showComposer ? 'Tutup Form' : 'Bagikan Foto / Video'}</span>
            </button>

            <button
              type="button"
              onClick={() => loadPosts(effectiveGroup)}
              disabled={isLoading}
              aria-label="Muat ulang forum"
              className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              <span>Muat Ulang</span>
            </button>

            {!isSuperAdmin && (
              <button
                type="button"
                onClick={() => setShowResetConfirm(true)}
                className="px-3 py-2.5 rounded-xl bg-transparent hover:bg-white/10 border border-white/20 text-white/85 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
              >
                Ganti Kelompok
              </button>
            )}
          </div>
        </div>

        {/* Superadmin Separate Moderation Switcher (NEVER merged into one feed) */}
        {isSuperAdmin && (
          <div className="pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-[#FDE68A]">
              Mode Moderasi Superadmin (Tetap Dibuka Terpisah):
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleChooseGroup('santriwan')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer ${
                  isPutra
                    ? 'bg-[#2563EB] text-white'
                    : 'bg-white/10 text-white/85 hover:bg-white/20'
                }`}
              >
                Ruang Santriwan (Putra)
              </button>
              <button
                type="button"
                onClick={() => handleChooseGroup('santriwati')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer ${
                  !isPutra
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white/10 text-white/85 hover:bg-white/20'
                }`}
              >
                Ruang Santriwati (Putri)
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Shared-device Reset Confirmation Modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-4">
            <h3 className="text-base font-bold text-[#0B1730] dark:text-white">
              Ganti Kelompok Forum di Perangkat Ini?
            </h3>
            <p className="text-xs sm:text-sm text-[#4A5B7C] dark:text-[#CBD8F0] leading-relaxed">
              Gunakan fitur ini hanya jika perangkat dipakai bergantian atau tadi salah memilih
              kelompok. Isi forum santriwan dan santriwati tetap terpisah dan tidak pernah dicampur.
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2 rounded-xl bg-[#EEF2F9] dark:bg-[#152544] text-xs font-semibold text-[#0B1730] dark:text-white cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleResetDeviceGroup}
                className="px-4 py-2 rounded-xl bg-[#0B1936] dark:bg-[#2563EB] text-white text-xs font-semibold cursor-pointer"
              >
                Ya, Pilih Ulang
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success / Error Toast Notices */}
      {formSuccess && (
        <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800 px-4 py-3 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{formSuccess}</span>
        </div>
      )}
      {loadError && (
        <div className="rounded-xl bg-rose-50 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-800 px-4 py-3 text-xs sm:text-sm text-rose-800 dark:text-rose-200">
          {loadError}
        </div>
      )}

      {/* Composer Form */}
      {showComposer && (
        <form
          onSubmit={handleSubmitPost}
          className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 sm:p-6 space-y-4"
        >
          <div className="space-y-1">
            <h2 className="text-base sm:text-lg font-bold text-[#0B1730] dark:text-white">
              Kirim ke {groupTitle}
            </h2>
            <p className="text-xs text-[#64748B] dark:text-[#9CB0D4]">
              Pastikan foto/video sopan, bermanfaat untuk belajar, dan hanya menampilkan sesama{' '}
              {isPutra ? 'santriwan (putra)' : 'santriwati (putri)'}.
            </p>
          </div>

          {/* Media Type Switcher */}
          <div className="inline-flex p-1 rounded-xl bg-[#EEF2F9] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] gap-1">
            <button
              type="button"
              onClick={() => {
                setPostMediaType('foto');
                setMediaUrl('');
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                postMediaType === 'foto'
                  ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                  : 'text-[#4A5B7C] dark:text-[#9CB0D4]'
              }`}
            >
              <Camera className="w-3.5 h-3.5" />
              Foto
            </button>
            <button
              type="button"
              onClick={() => {
                setPostMediaType('video');
                setMediaUrl('');
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                postMediaType === 'video'
                  ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                  : 'text-[#4A5B7C] dark:text-[#9CB0D4]'
              }`}
            >
              <Video className="w-3.5 h-3.5" />
              Video
            </button>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <label className="space-y-1 block">
              <span className="text-xs font-semibold text-[#1E293B] dark:text-[#CBD8F0]">
                Nama Pengirim
              </span>
              <input
                type="text"
                required
                maxLength={60}
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder={isPutra ? 'Contoh: Ahmad Fauzan' : 'Contoh: Siti Aisyah'}
                className="w-full px-3.5 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-sm text-[#0B1730] dark:text-white"
              />
            </label>

            <label className="space-y-1 block">
              <span className="text-xs font-semibold text-[#1E293B] dark:text-[#CBD8F0]">
                Kelas
              </span>
              <select
                value={authorClass}
                onChange={(e) => setAuthorClass(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-sm text-[#0B1730] dark:text-white"
              >
                {QUICK_CLASS_OPTIONS.map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="space-y-1 block">
            <span className="text-xs font-semibold text-[#1E293B] dark:text-[#CBD8F0]">
              Judul Kegiatan / Karya
            </span>
            <input
              type="text"
              required
              maxLength={100}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Praktikum Pengukuran Daun & Batu di Halaman Pondok"
              className="w-full px-3.5 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-sm text-[#0B1730] dark:text-white"
            />
          </label>

          <label className="space-y-1 block">
            <span className="text-xs font-semibold text-[#1E293B] dark:text-[#CBD8F0]">
              Cerita / Keterangan Singkat
            </span>
            <textarea
              required
              maxLength={320}
              rows={2}
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Ceritakan singkat apa yang dipelajari..."
              className="w-full px-3.5 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-sm text-[#0B1730] dark:text-white"
            />
          </label>

          {postMediaType === 'foto' ? (
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#EEF2F9] dark:bg-[#152544] border border-[#CBD5E1] dark:border-[#2D5194] text-xs font-semibold text-[#0B1730] dark:text-white cursor-pointer">
                  <ImagePlus className="w-4 h-4" />
                  <span>{isCompressing ? 'Mengompresi...' : 'Pilih Foto dari HP / Laptop'}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={handlePickPhotoFile}
                    disabled={isCompressing}
                  />
                </label>
                <span className="text-[11px] text-[#64748B] dark:text-[#9CB0D4]">
                  Atau tempel tautan gambar HTTPS di bawah
                </span>
              </div>

              <input
                type="url"
                value={mediaUrl.startsWith('data:') ? '' : mediaUrl}
                onChange={(e) => setMediaUrl(e.target.value)}
                placeholder="https://... (tautan foto opsional jika sudah memilih file di atas)"
                className="w-full px-3.5 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-sm text-[#0B1730] dark:text-white"
              />

              {mediaUrl && (
                <div className="rounded-xl overflow-hidden border border-[#DCE4F0] dark:border-[#1E335A] max-w-xs">
                  <img
                    src={mediaUrl}
                    alt="Pratinjau foto"
                    referrerPolicy="no-referrer"
                    className="w-full h-44 object-cover"
                  />
                </div>
              )}
            </div>
          ) : (
            <label className="space-y-1 block">
              <span className="text-xs font-semibold text-[#1E293B] dark:text-[#CBD8F0]">
                Tautan Video (YouTube, Google Drive, atau MP4 HTTPS)
              </span>
              <input
                type="url"
                required
                value={mediaUrl}
                onChange={(e) => setMediaUrl(e.target.value)}
                placeholder="https://youtu.be/... atau https://drive.google.com/file/d/..."
                className="w-full px-3.5 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-sm text-[#0B1730] dark:text-white"
              />
            </label>
          )}

          {formError && (
            <div className="text-xs text-rose-700 dark:text-rose-300 font-medium">{formError}</div>
          )}

          <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowComposer(false)}
              className="px-4 py-2 rounded-xl bg-[#EEF2F9] dark:bg-[#152544] text-xs font-semibold text-[#0B1730] dark:text-white cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSubmitting || isCompressing}
              className="px-5 py-2 rounded-xl bg-[#0B1936] hover:bg-[#173263] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-bold disabled:opacity-60 cursor-pointer"
            >
              {isSubmitting ? 'Mengirim...' : `Kirim ke ${groupTitle}`}
            </button>
          </div>
        </form>
      )}

      {/* Filter Bar (Strictly within the active single group) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-xl bg-[#E8EEF7] dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] gap-1">
          {(
            [
              { id: 'semua' as const, label: `Semua (${posts.length})` },
              { id: 'foto' as const, label: `Foto (${photoCount})` },
              { id: 'video' as const, label: `Video (${videoCount})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMediaFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer tabular-nums ${
                mediaFilter === tab.id
                  ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                  : 'text-[#354B73] dark:text-[#9CB0D4]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <span className="text-xs text-[#64748B] dark:text-[#9CB0D4]">
          Hanya menampilkan kiriman <strong>{isPutra ? 'Santriwan' : 'Santriwati'}</strong>
        </span>
      </div>

      {/* Feed Grid */}
      {isLoading && posts.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-10 text-center text-sm text-[#64748B] dark:text-[#9CB0D4]">
          Memuat {groupTitle}...
        </div>
      ) : visiblePosts.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-10 text-center space-y-2">
          <Film className="w-8 h-8 mx-auto text-[#94A3B8]" />
          <h3 className="text-base font-bold text-[#0B1730] dark:text-white">
            Belum ada kiriman di {groupTitle}
          </h3>
          <p className="text-xs sm:text-sm text-[#64748B] dark:text-[#9CB0D4]">
            Jadilah yang pertama berbagi foto catatan atau video eksperimen bersama sesama{' '}
            {isPutra ? 'santriwan' : 'santriwati'}.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-5">
          {visiblePosts.map((post) => {
            const isLiked = likedIds.has(post.id);
            const videoEmbed =
              post.mediaType === 'video' ? extractVideoEmbedUrl(post.mediaUrl) : null;

            return (
              <article
                key={post.id}
                className={`rounded-2xl bg-white dark:bg-[#0E1B33] border overflow-hidden flex flex-col ${
                  !post.isApproved
                    ? 'border-amber-400 dark:border-amber-600 opacity-80'
                    : 'border-[#DCE4F0] dark:border-[#1E335A]'
                }`}
              >
                {/* Media Frame */}
                <div className="bg-[#071124] aspect-video w-full overflow-hidden flex items-center justify-center relative">
                  {post.mediaType === 'foto' ? (
                    <img
                      src={post.mediaUrl}
                      alt={post.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : videoEmbed?.kind === 'iframe' ? (
                    <iframe
                      src={videoEmbed.url}
                      title={post.title}
                      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  ) : videoEmbed?.kind === 'video' ? (
                    <video
                      src={videoEmbed.url}
                      controls
                      preload="metadata"
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <a
                      href={post.mediaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#132D5E] hover:bg-[#1E4080] text-white text-xs font-semibold"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Buka Video</span>
                    </a>
                  )}
                </div>

                {/* Body */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-[#64748B] dark:text-[#9CB0D4]">
                      <span>
                        <strong className="text-[#0B1730] dark:text-white">
                          {post.authorName}
                        </strong>{' '}
                        · {post.authorClass} · {post.mediaType === 'foto' ? 'Foto' : 'Video'}
                      </span>
                      <span className="font-mono-num">{formatDateId(post.createdAtIso)}</span>
                    </div>

                    <h3 className="text-base font-bold text-[#0B1730] dark:text-white leading-snug">
                      {post.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#4A5B7C] dark:text-[#CBD8F0] leading-relaxed">
                      {post.caption}
                    </p>

                    {!post.isApproved && (
                      <div className="text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                        Disembunyikan oleh Superadmin
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-[#EBF0F7] dark:border-[#1A2D4F] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleLike(post)}
                      disabled={isLiked || isOffline}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
                        isLiked
                          ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-300'
                          : 'bg-[#EEF2F9] dark:bg-[#152544] text-[#354B73] dark:text-[#CBD8F0] hover:text-rose-600'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
                      <span>Apresiasi ({post.likesCount})</span>
                    </button>

                    {isSuperAdmin && (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleToggleApproval(post)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#EEF2F9] dark:bg-[#152544] text-[#0B1730] dark:text-[#CBD8F0] text-[11px] font-semibold cursor-pointer"
                        >
                          {post.isApproved ? (
                            <>
                              <EyeOff className="w-3 h-3" />
                              Sembunyikan
                            </>
                          ) : (
                            <>
                              <Eye className="w-3 h-3" />
                              Tampilkan
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeletePost(post)}
                          aria-label="Hapus kiriman"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 text-[11px] font-semibold cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          Hapus
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
