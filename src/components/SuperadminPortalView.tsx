import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { User } from 'firebase/auth';
import {
  ArrowRight,
  Check,
  ClipboardList,
  Copy,
  Eye,
  EyeOff,
  HeartHandshake,
  ImagePlus,
  KeyRound,
  Layers,
  Lock,
  LogIn,
  Pencil,
  Power,
  RefreshCw,
  Search,
  Shield,
  Shuffle,
  Sparkles,
  Trash2,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  DEFAULT_GREETING_BANNERS,
  deleteQuickRegistrationForSuperAdmin,
  fetchAllGreetingBannersForSuperAdmin,
  fetchAllMaterialReviews,
  fetchAllUsersForSuperAdmin,
  fetchParticipantAccountsForSuperAdmin,
  fetchQuickRegistrationsForSuperAdmin,
  generateSuggestedAccessCode,
  normalizeAccessCode,
  QUICK_CLASS_OPTIONS,
  SUPERADMIN_EMAIL,
  superAdminCreateParticipantAccount,
  superAdminDeleteGreetingBanner,
  superAdminDeleteParticipantAccount,
  superAdminSaveGreetingBanner,
  superAdminSetUserRole,
  superAdminToggleParticipantActive,
} from '../services/learningEngine';
import {
  GreetingBannerItem,
  ManagedUserSummary,
  ParticipantAccountRecord,
  QuickRegistrationRecord,
  StudentState,
  UserRole,
} from '../types';
import { fetchAllEsurveyResponsesForSuperAdmin } from '../utils/surveyAnalytics';
import { SuperadminArchitectureDoc } from './SuperadminArchitectureDoc';

interface SuperadminPortalViewProps {
  currentUser: User | null;
  studentState: StudentState;
  isOffline: boolean;
  onSignInGoogle: () => void;
  onUpdateStudentState: (next: StudentState) => void;
  onOpenEsurvey: () => void;
  onOpenDonation: () => void;
  onOpenOtherUsers: () => void;
}

const ROLE_LABELS: Record<UserRole, string> = {
  superadmin: 'Superadmin',
  guru: 'Guru / Penilai',
  peserta_didik: 'Peserta Didik',
  pengguna: 'Pengguna Umum',
};

type UserFilter = 'all' | 'pending_guru' | UserRole;
type SuperadminSubTab = 'kendali' | 'ucapan' | 'arsitektur';

const BUILTIN_GREETING_PRESETS = [
  {
    label: 'Prestasi TKA SMP (Santriwati)',
    imageUrl: '/src/assets/images/greeting_santriwati_tka_1798018240546.jpg',
  },
  {
    label: 'Semangat Liburan Santri',
    imageUrl: '/src/assets/images/greeting_semangat_liburan_1797438584466.jpg',
  },
  {
    label: 'Juara Sains & Numerasi',
    imageUrl: '/src/assets/images/greeting_juara_sains_1797438583695.jpg',
  },
];

async function compressBannerImageToDataUrl(file: File): Promise<string> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Gagal membaca berkas gambar.'));
      el.src = objectUrl;
    });

    const maxWidth = 960;
    const scale = img.width > maxWidth ? maxWidth / img.width : 1;
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Kanvas kompresi tidak tersedia di browser.');
    ctx.drawImage(img, 0, 0, width, height);

    let dataUrl = canvas.toDataURL('image/jpeg', 0.78);
    if (dataUrl.length > 250000) {
      dataUrl = canvas.toDataURL('image/jpeg', 0.62);
    }
    if (dataUrl.length > 340000) {
      throw new Error('Ukuran gambar masih terlalu besar setelah kompresi. Pilih gambar yang lebih kecil.');
    }
    return dataUrl;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export const SuperadminPortalView: React.FC<SuperadminPortalViewProps> = ({
  currentUser,
  studentState,
  isOffline,
  onSignInGoogle,
  onUpdateStudentState,
  onOpenEsurvey,
  onOpenDonation,
  onOpenOtherUsers,
}) => {
  const isSuperAdmin =
    !!currentUser && !!currentUser.emailVerified && studentState.role === 'superadmin';

  const [activeSubTab, setActiveSubTab] = useState<SuperadminSubTab>('kendali');

  const [managedUsers, setManagedUsers] = useState<ManagedUserSummary[]>([]);
  const [participantAccounts, setParticipantAccounts] = useState<ParticipantAccountRecord[]>([]);
  const [quickRegistrations, setQuickRegistrations] = useState<QuickRegistrationRecord[]>([]);
  const [greetingBanners, setGreetingBanners] = useState<GreetingBannerItem[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [updatingUserId, setUpdatingUserId] = useState<string | null>(null);
  const [adminNotice, setAdminNotice] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<UserFilter>('all');

  // Create Participant Account form state
  const [newFullName, setNewFullName] = useState('');
  const [newClassLevel, setNewClassLevel] = useState<string>('Kelas VII');
  const [newSchool, setNewSchool] = useState('');
  const [newRole, setNewRole] = useState<'peserta_didik' | 'pengguna'>('peserta_didik');
  const [newAccessCode, setNewAccessCode] = useState<string>(() => generateSuggestedAccessCode());
  const [creatingParticipant, setCreatingParticipant] = useState(false);
  const [participantNotice, setParticipantNotice] = useState<string | null>(null);
  const [participantError, setParticipantError] = useState<string | null>(null);
  const [participantSearch, setParticipantSearch] = useState('');
  const [togglingParticipantId, setTogglingParticipantId] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Greeting Banner CRUD state
  const [editingBannerId, setEditingBannerId] = useState<string | null>(null);
  const [bannerTitle, setBannerTitle] = useState('');
  const [bannerCategory, setBannerCategory] = useState('Ucapan Selamat');
  const [bannerMessage, setBannerMessage] = useState('');
  const [bannerImageUrl, setBannerImageUrl] = useState(
    BUILTIN_GREETING_PRESETS[0].imageUrl
  );
  const [bannerOrder, setBannerOrder] = useState<number>(1);
  const [bannerActive, setBannerActive] = useState<boolean>(true);
  const [savingBanner, setSavingBanner] = useState(false);
  const [bannerNotice, setBannerNotice] = useState<string | null>(null);
  const [bannerError, setBannerError] = useState<string | null>(null);

  const [surveyCount, setSurveyCount] = useState<number>(0);
  const [reviewCount, setReviewCount] = useState<number>(0);

  const loadSuperadminData = useCallback(async () => {
    if (!isSuperAdmin || isOffline) return;
    setLoadingUsers(true);
    setAdminNotice(null);
    try {
      const [usersList, participantsList, quickList, surveysList, reviewsList, bannersList] =
        await Promise.all([
          fetchAllUsersForSuperAdmin(),
          fetchParticipantAccountsForSuperAdmin().catch(() => []),
          fetchQuickRegistrationsForSuperAdmin().catch(() => []),
          fetchAllEsurveyResponsesForSuperAdmin().catch(() => []),
          fetchAllMaterialReviews(true).catch(() => []),
          fetchAllGreetingBannersForSuperAdmin().catch(() => []),
        ]);
      setManagedUsers(usersList);
      setParticipantAccounts(participantsList);
      setQuickRegistrations(quickList);
      setSurveyCount(surveysList.length);
      setReviewCount(reviewsList.length);
      setGreetingBanners(bannersList);
    } catch (err) {
      setAdminNotice(
        err instanceof Error ? err.message : 'Gagal memuat data kendali Superadmin.'
      );
    } finally {
      setLoadingUsers(false);
    }
  }, [isSuperAdmin, isOffline]);

  const resetBannerForm = () => {
    setEditingBannerId(null);
    setBannerTitle('');
    setBannerCategory('Ucapan Selamat');
    setBannerMessage('');
    setBannerImageUrl(BUILTIN_GREETING_PRESETS[0].imageUrl);
    setBannerOrder(greetingBanners.length + 1);
    setBannerActive(true);
  };

  const handleUploadBannerFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBannerError(null);
    try {
      const compressed = await compressBannerImageToDataUrl(file);
      setBannerImageUrl(compressed);
      setBannerNotice('Gambar berhasil dioptimalkan dan siap disimpan.');
    } catch (err) {
      setBannerError(
        err instanceof Error ? err.message : 'Gagal memproses berkas gambar ucapan.'
      );
    } finally {
      e.target.value = '';
    }
  };

  const handleSaveBanner = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSuperAdmin || !currentUser || isOffline) return;
    setBannerError(null);
    setBannerNotice(null);
    setSavingBanner(true);
    try {
      const saved = await superAdminSaveGreetingBanner(currentUser, {
        id: editingBannerId || undefined,
        title: bannerTitle,
        categoryLabel: bannerCategory,
        message: bannerMessage,
        imageUrl: bannerImageUrl,
        isActive: bannerActive,
        displayOrder: bannerOrder,
      });
      setGreetingBanners((prev) =>
        [saved, ...prev.filter((b) => b.id !== saved.id)].sort(
          (a, b) => a.displayOrder - b.displayOrder
        )
      );
      setBannerNotice(
        editingBannerId
          ? `Ucapan "${saved.title}" berhasil diperbarui.`
          : `Ucapan "${saved.title}" berhasil ditambahkan ke layar utama!`
      );
      resetBannerForm();
    } catch (err) {
      setBannerError(
        err instanceof Error ? err.message : 'Gagal menyimpan kartu ucapan selamat.'
      );
    } finally {
      setSavingBanner(false);
    }
  };

  const handleSeedDefaultBanners = async () => {
    if (!isSuperAdmin || !currentUser || isOffline) return;
    setBannerError(null);
    setBannerNotice(null);
    setSavingBanner(true);
    try {
      const savedList: GreetingBannerItem[] = [];
      for (const preset of DEFAULT_GREETING_BANNERS) {
        const res = await superAdminSaveGreetingBanner(currentUser, {
          id: preset.id,
          title: preset.title,
          categoryLabel: preset.categoryLabel,
          message: preset.message,
          imageUrl: preset.imageUrl,
          isActive: true,
          displayOrder: preset.displayOrder,
        });
        savedList.push(res);
      }
      setGreetingBanners((prev) => {
        const map = new Map<string, GreetingBannerItem>();
        prev.forEach((b) => map.set(b.id, b));
        savedList.forEach((b) => map.set(b.id, b));
        return Array.from(map.values()).sort((a, b) => a.displayOrder - b.displayOrder);
      });
      setBannerNotice('3 ucapan selamat bawaan berhasil dimuat ke cloud untuk diedit kapan saja.');
    } catch (err) {
      setBannerError(
        err instanceof Error ? err.message : 'Gagal memuat template ucapan bawaan.'
      );
    } finally {
      setSavingBanner(false);
    }
  };

  const handleEditBanner = (b: GreetingBannerItem) => {
    setEditingBannerId(b.id);
    setBannerTitle(b.title);
    setBannerCategory(b.categoryLabel);
    setBannerMessage(b.message);
    setBannerImageUrl(b.imageUrl);
    setBannerOrder(b.displayOrder);
    setBannerActive(b.isActive);
    setBannerNotice(`Mengedit ucapan "${b.title}".`);
    setBannerError(null);
  };

  const handleToggleBannerActive = async (b: GreetingBannerItem) => {
    if (!isSuperAdmin || !currentUser || isOffline) return;
    setBannerError(null);
    try {
      const updated = await superAdminSaveGreetingBanner(currentUser, {
        id: b.id,
        title: b.title,
        categoryLabel: b.categoryLabel,
        message: b.message,
        imageUrl: b.imageUrl,
        isActive: !b.isActive,
        displayOrder: b.displayOrder,
      });
      setGreetingBanners((prev) =>
        prev.map((item) => (item.id === updated.id ? updated : item))
      );
      setBannerNotice(
        `Ucapan "${b.title}" ${updated.isActive ? 'ditampilkan' : 'disembunyikan'} di layar utama.`
      );
    } catch (err) {
      setBannerError(
        err instanceof Error ? err.message : 'Gagal mengubah status tampil ucapan.'
      );
    }
  };

  const handleDeleteBanner = async (bannerId: string, title: string) => {
    if (!isSuperAdmin || isOffline) return;
    setBannerError(null);
    try {
      await superAdminDeleteGreetingBanner(bannerId);
      setGreetingBanners((prev) => prev.filter((item) => item.id !== bannerId));
      if (editingBannerId === bannerId) resetBannerForm();
      setBannerNotice(`Ucapan "${title}" berhasil dihapus.`);
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : 'Gagal menghapus ucapan.');
    }
  };

  const handleCreateParticipant = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSuperAdmin || !currentUser || isOffline) return;
    setParticipantError(null);
    setParticipantNotice(null);
    setCreatingParticipant(true);
    try {
      const created = await superAdminCreateParticipantAccount(currentUser, {
        fullName: newFullName,
        classLevel: newClassLevel,
        school: newSchool,
        accessCode: newAccessCode,
        role: newRole,
      });
      setParticipantAccounts((prev) => [created, ...prev.filter((p) => p.id !== created.id)]);
      setParticipantNotice(
        `Akun peserta "${created.displayName}" berhasil dibuat! Bagikan Kode Login: ${created.accessCode}`
      );
      setNewFullName('');
      setNewAccessCode(generateSuggestedAccessCode());
    } catch (err) {
      setParticipantError(
        err instanceof Error ? err.message : 'Gagal membuat akun peserta baru.'
      );
    } finally {
      setCreatingParticipant(false);
    }
  };

  const handleToggleParticipantActive = async (acc: ParticipantAccountRecord) => {
    if (!isSuperAdmin || isOffline) return;
    setTogglingParticipantId(acc.id);
    setParticipantError(null);
    try {
      const nextActive = !acc.isActive;
      await superAdminToggleParticipantActive(acc.id, nextActive, acc);
      setParticipantAccounts((prev) =>
        prev.map((item) => (item.id === acc.id ? { ...item, isActive: nextActive } : item))
      );
      setParticipantNotice(
        `Akun ${acc.displayName} (${acc.accessCode}) ${
          nextActive ? 'diaktifkan kembali' : 'dinonaktifkan'
        }.`
      );
    } catch (err) {
      setParticipantError(
        err instanceof Error ? err.message : 'Gagal memperbarui status akun peserta.'
      );
    } finally {
      setTogglingParticipantId(null);
    }
  };

  const handleDeleteParticipant = async (accountId: string, name: string) => {
    if (!isSuperAdmin || isOffline) return;
    setTogglingParticipantId(accountId);
    setParticipantError(null);
    try {
      await superAdminDeleteParticipantAccount(accountId);
      setParticipantAccounts((prev) => prev.filter((item) => item.id !== accountId));
      setParticipantNotice(`Akun peserta "${name}" (${accountId}) berhasil dihapus.`);
    } catch (err) {
      setParticipantError(
        err instanceof Error ? err.message : 'Gagal menghapus akun peserta.'
      );
    } finally {
      setTogglingParticipantId(null);
    }
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      window.setTimeout(() => {
        setCopiedCode((curr) => (curr === code ? null : curr));
      }, 2000);
    } catch {
      setParticipantNotice(`Kode Login peserta: ${code}`);
    }
  };

  const handleDeleteQuickReg = async (regId: string) => {
    if (!isSuperAdmin || isOffline) return;
    try {
      await deleteQuickRegistrationForSuperAdmin(regId);
      setQuickRegistrations((prev) => prev.filter((r) => r.id !== regId));
      setAdminNotice('Catatan arsip pendaftar berhasil dihapus.');
    } catch (err) {
      setAdminNotice(
        err instanceof Error ? err.message : 'Gagal menghapus catatan pendaftar.'
      );
    }
  };

  useEffect(() => {
    if (isSuperAdmin && !isOffline) {
      void loadSuperadminData();
    }
  }, [isSuperAdmin, isOffline, loadSuperadminData]);

  const handleChangeUserRole = async (targetUid: string, newRole: UserRole) => {
    if (!isSuperAdmin || isOffline) return;
    setUpdatingUserId(targetUid);
    setAdminNotice(null);
    try {
      await superAdminSetUserRole(targetUid, newRole);
      setManagedUsers((prev) =>
        prev.map((u) =>
          u.uid === targetUid ? { ...u, role: newRole, roleRequest: 'none' } : u
        )
      );
      if (targetUid === studentState.uid) {
        onUpdateStudentState({ ...studentState, role: newRole, roleRequest: 'none' });
      }
      setAdminNotice(`Peran akun berhasil diperbarui menjadi ${ROLE_LABELS[newRole]}.`);
    } catch (err) {
      setAdminNotice(
        err instanceof Error ? err.message : 'Gagal memperbarui peran akun pengguna.'
      );
    } finally {
      setUpdatingUserId(null);
    }
  };

  const pendingGuruCount = useMemo(
    () => managedUsers.filter((u) => u.roleRequest === 'guru').length,
    [managedUsers]
  );

  const filteredParticipants = useMemo(() => {
    const q = participantSearch.trim().toLowerCase();
    if (!q) return participantAccounts;
    return participantAccounts.filter(
      (p) =>
        p.displayName.toLowerCase().includes(q) ||
        p.accessCode.toLowerCase().includes(q) ||
        p.classLevel.toLowerCase().includes(q) ||
        p.schoolOrInstitution.toLowerCase().includes(q)
    );
  }, [participantAccounts, participantSearch]);

  const filteredUsers = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return managedUsers.filter((u) => {
      const matchesFilter =
        roleFilter === 'all'
          ? true
          : roleFilter === 'pending_guru'
          ? u.roleRequest === 'guru'
          : u.role === roleFilter;
      const matchesQuery =
        !q ||
        u.displayName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.schoolOrInstitution.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [managedUsers, roleFilter, searchTerm]);

  if (!isSuperAdmin) {
    return (
      <div className="space-y-6">
        <section className="rounded-2xl bg-[#0B1936] text-white border border-[#1E3A6E] p-7 md:p-9 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#FBBF24]">
            <Lock className="w-4 h-4" />
            <span>Akses Terbatas · Khusus Superadmin Terverifikasi</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold leading-tight text-balance">
            Halaman Kendali Superadmin
          </h1>
          <p className="text-sm md:text-base text-[#CBD8F0] leading-relaxed max-w-2xl">
            Halaman ini digunakan untuk mengelola hak akses seluruh akun (Pengguna, Peserta Didik, Guru, dan Superadmin), menyetujui verifikasi Guru, serta mengakses pusat kendali E-Survey &amp; Donasi OVO.
          </p>
        </section>

        <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-7 md:p-9 space-y-5 max-w-2xl">
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-[#0B1730] dark:text-white">
              {currentUser
                ? 'Akun Anda Bukan Superadmin'
                : 'Masuk sebagai Superadmin untuk Melanjutkan'}
            </h2>
            <p className="text-sm text-[#4A5B7C] dark:text-[#9CB0D4] leading-relaxed">
              {currentUser ? (
                <>
                  Anda sedang masuk sebagai{' '}
                  <strong className="text-[#0B1730] dark:text-white">
                    {currentUser.email || studentState.displayName}
                  </strong>{' '}
                  ({ROLE_LABELS[studentState.role]}). Masuk dengan akun{' '}
                  <strong className="font-mono-num text-[#0B1730] dark:text-white">
                    {SUPERADMIN_EMAIL}
                  </strong>{' '}
                  atau akun yang telah diberi peran Superadmin.
                </>
              ) : (
                <>
                  Klik tombol di bawah untuk masuk menggunakan akun Google Superadmin (
                  <strong className="font-mono-num text-[#0B1730] dark:text-white">
                    {SUPERADMIN_EMAIL}
                  </strong>
                  ).
                </>
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!currentUser && (
              <button
                type="button"
                onClick={onSignInGoogle}
                disabled={isOffline}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B1936] hover:bg-[#152E61] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
              >
                <LogIn className="w-4 h-4" />
                Masuk dengan Google (Superadmin)
              </button>
            )}
            <button
              type="button"
              onClick={onOpenOtherUsers}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-xs font-semibold text-[#0B1730] dark:text-white cursor-pointer"
            >
              <Users className="w-4 h-4" />
              Buka Halaman Pengguna Lainnya
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="rounded-2xl bg-[#0B1936] text-white border border-[#1E3A6E] p-7 md:p-9 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2.5 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#FBBF24]">
              <Shield className="w-4 h-4" />
              <span>Halaman Superadmin · Kendali Terpusat Cloud</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-extrabold leading-tight text-balance">
              Dasbor Manajemen Superadmin
            </h1>
            <p className="text-sm md:text-base text-[#CBD8F0] leading-relaxed">
              Kelola peran akun pengguna lintas perangkat, setujui permohonan Guru Penilai Materi, serta akses cepat analitik E-Survey Santri dan pengaturan Donasi OVO / QRIS.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => void loadSuperadminData()}
              disabled={loadingUsers || isOffline}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#173263] hover:bg-[#1E4080] border border-[#2D5194] text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingUsers ? 'animate-spin' : ''}`} />
              Segarkan Data Cloud
            </button>
          </div>
        </div>
      </section>

      {/* 4-Column KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-1">
          <div className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">Akun Peserta Berkode</div>
          <div className="text-2xl font-bold font-mono-num text-[#0B1730] dark:text-white">
            {participantAccounts.length}
          </div>
          <div className="text-xs text-[#64748B] dark:text-[#7E96BF]">
            + {managedUsers.length} akun Google cloud
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-1">
          <div className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">Permohonan Guru</div>
          <div className="text-2xl font-bold font-mono-num text-[#B45309] dark:text-[#FBBF24]">
            {pendingGuruCount}
          </div>
          <div className="text-xs text-[#64748B] dark:text-[#7E96BF]">
            Menunggu persetujuan peran
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-1">
          <div className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">Respon E-Survey Santri</div>
          <div className="text-2xl font-bold font-mono-num text-[#132D5E] dark:text-[#38BDF8]">
            {surveyCount}
          </div>
          <button
            type="button"
            onClick={onOpenEsurvey}
            className="text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8] hover:underline cursor-pointer"
          >
            Buka Analisis Lengkap →
          </button>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-1">
          <div className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">Penilaian Materi Guru</div>
          <div className="text-2xl font-bold font-mono-num text-emerald-700 dark:text-emerald-300">
            {reviewCount}
          </div>
          <button
            type="button"
            onClick={onOpenOtherUsers}
            className="text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8] hover:underline cursor-pointer"
          >
            Lihat Ulasan Materi →
          </button>
        </div>
      </section>

      {/* Superadmin Sub-Navigation Tabs (Strictly visible only when isSuperAdmin) */}
      <section className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A]">
        {(
          [
            {
              id: 'kendali' as SuperadminSubTab,
              label: 'Akun Peserta & Pengguna',
              icon: <Users className="w-4 h-4" />,
            },
            {
              id: 'ucapan' as SuperadminSubTab,
              label: `Menu Ucapan Selamat (${greetingBanners.length})`,
              icon: <Sparkles className="w-4 h-4" />,
            },
            {
              id: 'arsitektur' as SuperadminSubTab,
              label: 'Konstruksi, Fitur & Peta Konsep',
              icon: <Layers className="w-4 h-4" />,
            },
          ] as const
        ).map((tab) => {
          const active = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSubTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                  : 'text-[#4A5B7C] dark:text-[#9CB0D4] hover:text-[#0B1730] dark:hover:text-white'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </section>

      {activeSubTab === 'arsitektur' ? (
        <SuperadminArchitectureDoc />
      ) : activeSubTab === 'ucapan' ? (
        <div className="space-y-6">
          {/* Greeting Banner Form */}
          <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#B45309] dark:text-[#FBBF24]">
                  <ImagePlus className="w-4 h-4" />
                  <span>Khusus Superadmin · Banner Ucapan Selamat Bergeser di Layar Utama</span>
                </div>
                <h2 className="text-lg md:text-xl font-bold text-[#0B1730] dark:text-white">
                  {editingBannerId ? 'Edit Ucapan Selamat' : 'Tambah Ucapan Selamat Baru'}
                </h2>
                <p className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
                  Setiap banner yang berstatus Aktif otomatis tampil pada karusel gambar bergeser di halaman Beranda seluruh pengunjung.
                </p>
              </div>

              <button
                type="button"
                onClick={() => void handleSeedDefaultBanners()}
                disabled={savingBanner || isOffline}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-xs font-semibold text-[#0B1730] dark:text-white hover:border-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
                Muat 3 Template Ucapan Bawaan
              </button>
            </div>

            <form
              onSubmit={handleSaveBanner}
              className="rounded-xl bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-5"
            >
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <label className="block space-y-1.5 lg:col-span-2">
                  <span className="text-xs font-semibold text-[#354B73] dark:text-[#CBD8F0]">
                    Judul Ucapan Selamat <span className="text-rose-600">*</span>
                  </span>
                  <input
                    type="text"
                    value={bannerTitle}
                    onChange={(e) => setBannerTitle(e.target.value)}
                    minLength={2}
                    maxLength={100}
                    required
                    placeholder="Contoh: Selamat Sukses Meraih Nilai Terbaik TKA!"
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] text-xs text-[#0B1730] dark:text-white focus:outline-none focus:border-[#2563EB]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#354B73] dark:text-[#CBD8F0]">
                    Label Kategori
                  </span>
                  <input
                    type="text"
                    value={bannerCategory}
                    onChange={(e) => setBannerCategory(e.target.value)}
                    maxLength={40}
                    placeholder="Ucapan Selamat"
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] text-xs text-[#0B1730] dark:text-white focus:outline-none focus:border-[#2563EB]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#354B73] dark:text-[#CBD8F0]">
                    Urutan Slide
                  </span>
                  <input
                    type="number"
                    min={0}
                    max={999}
                    value={bannerOrder}
                    onChange={(e) => setBannerOrder(Number(e.target.value || 0))}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] text-xs font-mono-num text-[#0B1730] dark:text-white focus:outline-none focus:border-[#2563EB]"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#354B73] dark:text-[#CBD8F0]">
                  Pesan Ucapan Selamat <span className="text-rose-600">*</span>
                </span>
                <textarea
                  rows={2}
                  value={bannerMessage}
                  onChange={(e) => setBannerMessage(e.target.value)}
                  minLength={2}
                  maxLength={260}
                  required
                  placeholder="Tuliskan ucapan selamat, apresiasi santri, atau motivasi belajar..."
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] text-xs text-[#0B1730] dark:text-white focus:outline-none focus:border-[#2563EB]"
                />
              </label>

              {/* Image Upload + Built-in Presets + Preview */}
              <div className="grid lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-7 space-y-3">
                  <div className="space-y-1.5">
                    <span className="text-xs font-semibold text-[#354B73] dark:text-[#CBD8F0] block">
                      Gambar Banner (Pilih Template, Upload Berkas, atau URL Gambar)
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B1936] hover:bg-[#152E61] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white text-xs font-semibold whitespace-nowrap cursor-pointer">
                        <ImagePlus className="w-3.5 h-3.5" />
                        Upload Gambar
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => void handleUploadBannerFile(e)}
                          className="sr-only"
                        />
                      </label>

                      {BUILTIN_GREETING_PRESETS.map((preset) => (
                        <button
                          key={preset.imageUrl}
                          type="button"
                          onClick={() => setBannerImageUrl(preset.imageUrl)}
                          className={`px-3 py-2 rounded-xl text-xs font-semibold border whitespace-nowrap cursor-pointer ${
                            bannerImageUrl === preset.imageUrl
                              ? 'bg-[#F59E0B] border-[#D97706] text-[#071124]'
                              : 'bg-white dark:bg-[#0E1B33] border-[#DCE4F0] dark:border-[#1E335A] text-[#354B73] dark:text-[#CBD8F0]'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="block space-y-1">
                    <span className="text-[11px] text-[#64748B] dark:text-[#9CB0D4]">
                      Atau tempel URL gambar eksternal / Data URL terkompresi:
                    </span>
                    <input
                      type="text"
                      value={bannerImageUrl}
                      onChange={(e) => setBannerImageUrl(e.target.value)}
                      required
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] text-xs font-mono-num text-[#0B1730] dark:text-white focus:outline-none focus:border-[#2563EB]"
                    />
                  </label>

                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B1730] dark:text-white cursor-pointer">
                    <input
                      type="checkbox"
                      checked={bannerActive}
                      onChange={(e) => setBannerActive(e.target.checked)}
                      className="rounded border-[#CBD5E1]"
                    />
                    Tampilkan langsung di karusel layar utama
                  </label>
                </div>

                <div className="lg:col-span-5 space-y-1.5">
                  <span className="text-xs font-semibold text-[#354B73] dark:text-[#CBD8F0] block">
                    Pratinjau Gambar Banner
                  </span>
                  <div className="relative h-36 rounded-xl overflow-hidden border border-[#DCE4F0] dark:border-[#1E335A] bg-[#0B1936]">
                    <img
                      src={bannerImageUrl}
                      alt="Pratinjau banner ucapan selamat"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060F24]/90 via-[#060F24]/30 to-transparent p-3 flex flex-col justify-end text-white">
                      <span className="text-[11px] font-semibold text-[#FBBF24]">
                        {bannerCategory || 'Ucapan Selamat'}
                      </span>
                      <span className="text-xs font-bold line-clamp-1">
                        {bannerTitle || 'Judul Ucapan Selamat'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {bannerError && (
                <div className="text-xs font-semibold text-rose-700 dark:text-rose-300">
                  {bannerError}
                </div>
              )}

              {bannerNotice && (
                <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 px-3.5 py-2.5 text-xs font-semibold text-emerald-800 dark:text-emerald-200">
                  {bannerNotice}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="submit"
                  disabled={savingBanner || isOffline}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#071124] text-xs font-bold whitespace-nowrap cursor-pointer disabled:opacity-50"
                >
                  <ImagePlus className="w-4 h-4" />
                  {savingBanner
                    ? 'Menyimpan...'
                    : editingBannerId
                    ? 'Simpan Perubahan Ucapan'
                    : 'Tambahkan ke Layar Utama'}
                </button>
                {editingBannerId && (
                  <button
                    type="button"
                    onClick={resetBannerForm}
                    className="px-4 py-2.5 rounded-xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] text-xs font-semibold text-[#354B73] dark:text-[#CBD8F0] cursor-pointer"
                  >
                    Batal Edit
                  </button>
                )}
              </div>
            </form>

            {/* Saved Greeting Banners List */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-[#0B1730] dark:text-white">
                Daftar Ucapan Selamat Tersimpan di Cloud ({greetingBanners.length})
              </h3>
              {greetingBanners.length === 0 ? (
                <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] p-5 text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
                  Belum ada ucapan khusus di cloud (saat ini layar utama menampilkan 3 ucapan selamat bawaan secara otomatis). Tambahkan ucapan baru di atas atau klik <strong>Muat 3 Template Ucapan Bawaan</strong>.
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-4">
                  {greetingBanners.map((b) => (
                    <div
                      key={b.id}
                      className="rounded-xl bg-[#F8FAFC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] overflow-hidden flex flex-col"
                    >
                      <div className="relative h-36 bg-[#0B1936]">
                        <img
                          src={b.imageUrl}
                          alt={b.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#060F24]/90 via-transparent to-transparent p-3 flex items-end justify-between text-white">
                          <span className="text-[11px] font-semibold text-[#FBBF24]">
                            Urutan #{b.displayOrder} · {b.categoryLabel}
                          </span>
                          <span
                            className={`text-[11px] font-bold ${
                              b.isActive ? 'text-emerald-300' : 'text-rose-300'
                            }`}
                          >
                            {b.isActive ? 'Tampil' : 'Disembunyikan'}
                          </span>
                        </div>
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                        <div className="space-y-1">
                          <div className="text-sm font-bold text-[#0B1730] dark:text-white">
                            {b.title}
                          </div>
                          <p className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4] leading-relaxed">
                            {b.message}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#EBF0F7] dark:border-[#1A2D4F]">
                          <button
                            type="button"
                            onClick={() => handleEditBanner(b)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] text-[11px] font-semibold text-[#0B1730] dark:text-white cursor-pointer"
                          >
                            <Pencil className="w-3 h-3" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleToggleBannerActive(b)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] text-[11px] font-semibold text-[#354B73] dark:text-[#CBD8F0] cursor-pointer"
                          >
                            {b.isActive ? (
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
                            onClick={() => void handleDeleteBanner(b.id, b.title)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-rose-700 dark:text-rose-300 hover:underline cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                            Hapus
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>
      ) : (
        <>
          {/* Quick Control Shortcuts */}
          <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              type="button"
              onClick={onOpenEsurvey}
              className="text-left rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] hover:border-[#1D4ED8] p-5 flex items-center justify-between gap-4 transition-colors cursor-pointer"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0B1730] dark:text-white">
                  <ClipboardList className="w-4 h-4 text-[#1D4ED8] dark:text-[#38BDF8]" />
                  <span>Analisis E-Survey</span>
                </div>
                <p className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
                  Statistik pemahaman konsep, kritis, kreatif, numerasi &amp; sains.
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#64748B] shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setActiveSubTab('ucapan')}
              className="text-left rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] hover:border-[#F59E0B] p-5 flex items-center justify-between gap-4 transition-colors cursor-pointer"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0B1730] dark:text-white">
                  <Sparkles className="w-4 h-4 text-[#D97706] dark:text-[#FBBF24]" />
                  <span>Menu Ucapan Selamat</span>
                </div>
                <p className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
                  Kelola gambar banner ucapan selamat yang bergeser di Beranda.
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#64748B] shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setActiveSubTab('arsitektur')}
              className="text-left rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] hover:border-[#2563EB] p-5 flex items-center justify-between gap-4 transition-colors cursor-pointer"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0B1730] dark:text-white">
                  <Layers className="w-4 h-4 text-[#2563EB] dark:text-[#38BDF8]" />
                  <span>Konstruksi &amp; Peta Konsep</span>
                </div>
                <p className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
                  Ringkasan arsitektur, fitur, keunggulan belajar, &amp; peta konsep.
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#64748B] shrink-0" />
            </button>

            <button
              type="button"
              onClick={onOpenDonation}
              className="text-left rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] hover:border-emerald-500 p-5 flex items-center justify-between gap-4 transition-colors cursor-pointer"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0B1730] dark:text-white">
                  <HeartHandshake className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Atur Donasi OVO / QRIS</span>
                </div>
                <p className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
                  Perubahan langsung tampil di seluruh perangkat pengunjung.
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#64748B] shrink-0" />
            </button>
          </section>

      {/* Superadmin Exclusive: Create & Manage Participant Accounts (Nama Lengkap, Kelas, Sekolah, Kode Login) */}
      <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#B45309] dark:text-[#FBBF24]">
              <UserPlus className="w-4 h-4" />
              <span>Khusus Superadmin · Pembuatan Akun Peserta Didik</span>
            </div>
            <h2 className="text-lg md:text-xl font-bold text-[#0B1730] dark:text-white">
              Buat Akun Peserta (Nama Lengkap, Kelas, Sekolah &amp; Kode Login)
            </h2>
            <p className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
              Peserta tidak dapat mendaftar sendiri secara bebas. Buatkan akun di sini lalu bagikan Kode Login agar peserta bisa masuk dari Menu Login.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleCreateParticipant}
          className="rounded-xl bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-4"
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#354B73] dark:text-[#CBD8F0]">
                Nama Lengkap <span className="text-rose-600">*</span>
              </span>
              <input
                type="text"
                value={newFullName}
                onChange={(e) => setNewFullName(e.target.value)}
                minLength={2}
                maxLength={80}
                required
                placeholder="Contoh: Ahmad Fauzan"
                className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] text-xs text-[#0B1730] dark:text-white focus:outline-none focus:border-[#2563EB]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#354B73] dark:text-[#CBD8F0]">
                Kelas <span className="text-rose-600">*</span>
              </span>
              <select
                value={newClassLevel}
                onChange={(e) => setNewClassLevel(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] text-xs text-[#0B1730] dark:text-white focus:outline-none focus:border-[#2563EB]"
              >
                {QUICK_CLASS_OPTIONS.map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#354B73] dark:text-[#CBD8F0]">
                Sekolah / Pondok <span className="text-rose-600">*</span>
              </span>
              <input
                type="text"
                value={newSchool}
                onChange={(e) => setNewSchool(e.target.value)}
                minLength={2}
                maxLength={120}
                required
                placeholder="Contoh: MTs Ar-Robbani Wanasaba"
                className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] text-xs text-[#0B1730] dark:text-white focus:outline-none focus:border-[#2563EB]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#354B73] dark:text-[#CBD8F0]">
                Peran Peserta
              </span>
              <select
                value={newRole}
                onChange={(e) =>
                  setNewRole(e.target.value === 'pengguna' ? 'pengguna' : 'peserta_didik')
                }
                className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] text-xs text-[#0B1730] dark:text-white focus:outline-none focus:border-[#2563EB]"
              >
                <option value="peserta_didik">Peserta Didik (Siswa / Santri)</option>
                <option value="pengguna">Pengguna Umum</option>
              </select>
            </label>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex-1 max-w-md space-y-1.5">
              <span className="text-xs font-semibold text-[#354B73] dark:text-[#CBD8F0] block">
                Kode Login Peserta <span className="text-rose-600">*</span>
              </span>
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <KeyRound className="w-3.5 h-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={newAccessCode}
                    onChange={(e) => setNewAccessCode(normalizeAccessCode(e.target.value))}
                    minLength={4}
                    maxLength={32}
                    required
                    placeholder="FIMA-4821"
                    className="w-full pl-8 pr-3 py-2 rounded-xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] text-xs font-bold font-mono-num tracking-wider text-[#0B1730] dark:text-white focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setNewAccessCode(generateSuggestedAccessCode())}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] text-xs font-semibold text-[#354B73] dark:text-[#CBD8F0] hover:border-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  Acak Kode
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={creatingParticipant || isOffline}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#071124] text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
            >
              <UserPlus className="w-4 h-4" />
              {creatingParticipant ? 'Membuat Akun...' : 'Buat Akun Peserta'}
            </button>
          </div>

          {participantError && (
            <div className="text-xs font-semibold text-rose-700 dark:text-rose-300">
              {participantError}
            </div>
          )}

          {participantNotice && (
            <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 px-3.5 py-2.5 text-xs font-semibold text-emerald-800 dark:text-emerald-200">
              {participantNotice}
            </div>
          )}
        </form>

        {/* Participant Accounts Roster */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 className="text-sm font-bold text-[#0B1730] dark:text-white">
              Daftar Akun Peserta Dibuat Superadmin ({participantAccounts.length})
            </h3>
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={participantSearch}
                onChange={(e) => setParticipantSearch(e.target.value)}
                placeholder="Cari nama, kode, sekolah..."
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[#F6F8FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-xs text-[#0B1730] dark:text-white"
              />
            </div>
          </div>

          {isOffline ? (
            <p className="text-xs text-[#64748B] dark:text-[#9CB0D4]">
              Mode offline aktif. Hubungkan internet untuk membuat dan melihat akun peserta.
            </p>
          ) : filteredParticipants.length === 0 ? (
            <div className="py-5 text-center text-xs text-[#64748B] dark:text-[#9CB0D4]">
              {loadingUsers
                ? 'Memuat daftar akun peserta...'
                : 'Belum ada akun peserta berkode login. Gunakan formulir di atas untuk membuat akun pertama.'}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#DCE4F0] dark:border-[#1E335A] text-[#4A5B7C] dark:text-[#9CB0D4]">
                    <th className="py-2.5 pr-4 font-semibold">Nama Lengkap</th>
                    <th className="py-2.5 pr-4 font-semibold">Kelas &amp; Peran</th>
                    <th className="py-2.5 pr-4 font-semibold">Sekolah</th>
                    <th className="py-2.5 pr-4 font-semibold">Kode Login</th>
                    <th className="py-2.5 pr-4 font-semibold">Status</th>
                    <th className="py-2.5 font-semibold">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EBF0F7] dark:divide-[#1A2D4F]">
                  {filteredParticipants.map((acc) => (
                    <tr key={acc.id}>
                      <td className="py-3 pr-4 font-bold text-[#0B1730] dark:text-white">
                        {acc.displayName}
                      </td>
                      <td className="py-3 pr-4 whitespace-nowrap">
                        <span className="font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
                          {acc.classLevel}
                        </span>{' '}
                        <span className="text-[#64748B] dark:text-[#9CB0D4]">
                          · {acc.role === 'pengguna' ? 'Umum' : 'Peserta'}
                        </span>
                      </td>
                      <td className="py-3 pr-4 text-[#334155] dark:text-[#CBD8F0]">
                        {acc.schoolOrInstitution}
                      </td>
                      <td className="py-3 pr-4 whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <span className="font-mono-num font-bold text-[#0B1730] dark:text-[#FBBF24]">
                            {acc.accessCode}
                          </span>
                          <button
                            type="button"
                            onClick={() => void handleCopyCode(acc.accessCode)}
                            title="Salin Kode Login"
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-[11px] font-semibold text-[#354B73] dark:text-[#CBD8F0] hover:border-[#1D4ED8] whitespace-nowrap cursor-pointer"
                          >
                            {copiedCode === acc.accessCode ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-600" />
                                Disalin
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                Salin
                              </>
                            )}
                          </button>
                        </div>
                      </td>
                      <td className="py-3 pr-4 whitespace-nowrap font-semibold">
                        <span
                          className={
                            acc.isActive
                              ? 'text-emerald-700 dark:text-emerald-300'
                              : 'text-rose-700 dark:text-rose-300'
                          }
                        >
                          {acc.isActive ? 'Aktif' : 'Nonaktif'}
                        </span>
                      </td>
                      <td className="py-3 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={togglingParticipantId === acc.id}
                            onClick={() => void handleToggleParticipantActive(acc)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-[11px] font-semibold text-[#354B73] dark:text-[#CBD8F0] hover:border-[#1D4ED8] cursor-pointer disabled:opacity-50"
                          >
                            <Power className="w-3 h-3" />
                            {acc.isActive ? 'Nonaktifkan' : 'Aktifkan'}
                          </button>
                          <button
                            type="button"
                            disabled={togglingParticipantId === acc.id}
                            onClick={() => void handleDeleteParticipant(acc.id, acc.displayName)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-700 dark:text-rose-300 hover:underline cursor-pointer disabled:opacity-50"
                          >
                            <Trash2 className="w-3 h-3" />
                            Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* Account & Role Management Table */}
      <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg md:text-xl font-bold text-[#0B1730] dark:text-white">
              Daftar Akun &amp; Pengaturan Peran Pengguna
            </h2>
            <p className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
              Setiap perubahan peran langsung tersimpan di Firestore dan otomatis aktif pada komputer pengguna bersangkutan.
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari nama, email, instansi..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#F6F8FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-xs text-[#0B1730] dark:text-white"
            />
          </div>
        </div>

        {/* Role Filter Segmented Controls */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F4F7FC] dark:bg-[#091428] rounded-xl border border-[#DCE4F0] dark:border-[#1E335A]">
          {(
            [
              { id: 'all', label: `Semua (${managedUsers.length})` },
              { id: 'pending_guru', label: `Permohonan Guru (${pendingGuruCount})` },
              { id: 'peserta_didik', label: 'Peserta Didik' },
              { id: 'pengguna', label: 'Pengguna Umum' },
              { id: 'guru', label: 'Guru' },
              { id: 'superadmin', label: 'Superadmin' },
            ] as { id: UserFilter; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setRoleFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                roleFilter === tab.id
                  ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                  : 'text-[#4A5B7C] dark:text-[#9CB0D4] hover:text-[#0B1730] dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {adminNotice && (
          <div className="rounded-xl bg-[#EEF2F9] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] px-4 py-2.5 text-xs font-semibold text-[#0B1730] dark:text-[#93C5FD]">
            {adminNotice}
          </div>
        )}

        {isOffline ? (
          <p className="text-xs text-[#64748B] dark:text-[#9CB0D4]">
            Mode offline aktif. Hubungkan internet untuk mengelola daftar akun cloud.
          </p>
        ) : filteredUsers.length === 0 ? (
          <div className="py-6 text-center text-xs text-[#64748B] dark:text-[#9CB0D4]">
            {loadingUsers
              ? 'Memuat daftar pengguna dari cloud...'
              : 'Tidak ada akun yang sesuai dengan filter pencarian.'}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#DCE4F0] dark:border-[#1E335A] text-[#4A5B7C] dark:text-[#9CB0D4]">
                  <th className="py-2.5 pr-4 font-semibold">Nama &amp; Email</th>
                  <th className="py-2.5 pr-4 font-semibold">Instansi</th>
                  <th className="py-2.5 pr-4 font-semibold">Progres Belajar</th>
                  <th className="py-2.5 pr-4 font-semibold">Peran Aktif</th>
                  <th className="py-2.5 font-semibold">Tetapkan Peran</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EBF0F7] dark:divide-[#1A2D4F]">
                {filteredUsers.map((u) => (
                  <tr key={u.uid}>
                    <td className="py-3 pr-4">
                      <div className="font-bold text-[#0B1730] dark:text-white">
                        {u.displayName}
                        {u.roleRequest === 'guru' && (
                          <span className="ml-2 text-[11px] font-bold text-[#B45309] dark:text-[#FBBF24]">
                            · Minta Akses Guru
                          </span>
                        )}
                      </div>
                      <div className="text-[#64748B] dark:text-[#9CB0D4]">{u.email || u.uid}</div>
                    </td>
                    <td className="py-3 pr-4 text-[#334155] dark:text-[#CBD8F0]">
                      {u.schoolOrInstitution || '—'}
                    </td>
                    <td className="py-3 pr-4 font-mono-num text-[#334155] dark:text-[#CBD8F0] whitespace-nowrap">
                      Lv.{u.level} · {u.xp} XP · {u.quizzesCompleted} kuis
                    </td>
                    <td className="py-3 pr-4 font-semibold text-[#1D4ED8] dark:text-[#38BDF8] whitespace-nowrap">
                      {ROLE_LABELS[u.role]}
                    </td>
                    <td className="py-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {(['peserta_didik', 'pengguna', 'guru', 'superadmin'] as UserRole[]).map(
                          (roleOpt) => (
                            <button
                              key={roleOpt}
                              type="button"
                              disabled={updatingUserId === u.uid || u.role === roleOpt}
                              onClick={() => void handleChangeUserRole(u.uid, roleOpt)}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer disabled:opacity-50 ${
                                u.role === roleOpt
                                  ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                                  : 'bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-[#354B73] dark:text-[#CBD8F0] hover:border-[#132D5E]'
                              }`}
                            >
                              {roleOpt === 'peserta_didik'
                                ? 'Peserta Didik'
                                : roleOpt === 'pengguna'
                                ? 'Pengguna'
                                : roleOpt === 'guru'
                                ? 'Guru'
                                : 'Superadmin'}
                            </button>
                          )
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Legacy Archive: Quick Registrations (only shown if archive records exist) */}
      {quickRegistrations.length > 0 && (
        <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#64748B] dark:text-[#9CB0D4]">
                <UserPlus className="w-4 h-4" />
                <span>Arsip Pendaftaran Mandiri Sebelumnya ({quickRegistrations.length})</span>
              </div>
              <h2 className="text-lg font-bold text-[#0B1730] dark:text-white">
                Arsip Pendaftar Lama
              </h2>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#DCE4F0] dark:border-[#1E335A] text-[#4A5B7C] dark:text-[#9CB0D4]">
                  <th className="py-2.5 pr-4 font-semibold">Nama Lengkap</th>
                  <th className="py-2.5 pr-4 font-semibold">Kelas</th>
                  <th className="py-2.5 pr-4 font-semibold">Sekolah</th>
                  <th className="py-2.5 pr-4 font-semibold">Waktu Daftar</th>
                  <th className="py-2.5 font-semibold">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EBF0F7] dark:divide-[#1A2D4F]">
                {quickRegistrations.map((reg) => (
                  <tr key={reg.id}>
                    <td className="py-3 pr-4 font-bold text-[#0B1730] dark:text-white">
                      {reg.displayName}
                    </td>
                    <td className="py-3 pr-4 font-semibold text-[#1D4ED8] dark:text-[#38BDF8] whitespace-nowrap">
                      {reg.classLevel}
                    </td>
                    <td className="py-3 pr-4 text-[#334155] dark:text-[#CBD8F0]">
                      {reg.schoolOrInstitution}
                    </td>
                    <td className="py-3 pr-4 font-mono-num text-[#64748B] dark:text-[#9CB0D4] whitespace-nowrap">
                      {new Date(reg.createdAtIso).toLocaleDateString('id-ID', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>
                    <td className="py-3">
                      <button
                        type="button"
                        onClick={() => void handleDeleteQuickReg(reg.id)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-700 dark:text-rose-300 hover:underline cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
        </>
      )}
    </div>
  );
};
