import React, { useEffect, useMemo, useState } from 'react';
import { User } from 'firebase/auth';
import {
  ArrowRight,
  Award,
  BookCheck,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  LogIn,
  RefreshCw,
  Shield,
  Star,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { LEARNING_TOPICS } from '../data/curriculum';
import {
  deleteMaterialReview,
  fetchAllMaterialReviews,
  QUICK_CLASS_OPTIONS,
  submitMaterialReview,
  updateOwnAccountPreferences,
} from '../services/learningEngine';
import {
  MaterialReviewRecord,
  ReviewVerdict,
  StudentState,
  UserRole,
} from '../types';

interface AccountAndReviewViewProps {
  currentUser: User | null;
  studentState: StudentState;
  isOffline: boolean;
  onSignInGoogle: () => void;
  onUpdateStudentState: (next: StudentState) => void;
  onOpenTopic: (topicId: string) => void;
  onOpenLogin?: () => void;
  onOpenSuperadmin?: () => void;
}

const ROLE_LABELS: Record<UserRole, { label: string; desc: string }> = {
  superadmin: {
    label: 'Superadmin',
    desc: 'Kendali penuh manajemen peran akun (Pengguna, Peserta Didik, Guru, Superadmin) serta kurasi dan penilaian materi.',
  },
  guru: {
    label: 'Guru / Penilai Materi',
    desc: 'Dapat memberikan penilaian kesesuaian kurikulum, kejelasan konsep, keruntutan solusi soal, dan catatan perbaikan per bab.',
  },
  peserta_didik: {
    label: 'Peserta Didik',
    desc: 'Akses penuh materi runut, penyelesaian soal bertahap, Tryout TKA, XP, lencana, analitik, dan papan peringkat.',
  },
  pengguna: {
    label: 'Pengguna Umum',
    desc: 'Orang tua/masyarakat umum: dapat menelusuri materi, melihat hasil penilaian kesesuaian guru, dan berpartisipasi mendukung Donasi Pendidikan.',
  },
};

const VERDICT_META: Record<ReviewVerdict, { label: string; cls: string }> = {
  sangat_sesuai: {
    label: 'Sangat Sesuai Kurikulum',
    cls: 'text-emerald-700 dark:text-emerald-300',
  },
  sesuai: {
    label: 'Sesuai (Layak Pakai)',
    cls: 'text-[#1D4ED8] dark:text-[#38BDF8]',
  },
  perlu_revisi: {
    label: 'Perlu Revisi / Pengayaan',
    cls: 'text-amber-700 dark:text-amber-300',
  },
};

export const AccountAndReviewView: React.FC<AccountAndReviewViewProps> = ({
  currentUser,
  studentState,
  isOffline,
  onSignInGoogle,
  onUpdateStudentState,
  onOpenTopic,
  onOpenLogin,
  onOpenSuperadmin,
}) => {
  const [displayName, setDisplayName] = useState(studentState.displayName);
  const [classLevel, setClassLevel] = useState(studentState.classLevel || '');
  const [schoolOrInstitution, setSchoolOrInstitution] = useState(
    studentState.schoolOrInstitution || ''
  );
  const [selfRoleChoice, setSelfRoleChoice] = useState<'pengguna' | 'peserta_didik'>(
    studentState.role === 'pengguna' ? 'pengguna' : 'peserta_didik'
  );
  const [requestGuru, setRequestGuru] = useState<boolean>(
    studentState.roleRequest === 'guru'
  );
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileNotice, setProfileNotice] = useState<string | null>(null);

  // Material Reviews state
  const [reviews, setReviews] = useState<MaterialReviewRecord[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(false);
  const [selectedTopicId, setSelectedTopicId] = useState<string>(LEARNING_TOPICS[0]?.id || '');
  const [alignScore, setAlignScore] = useState<number>(5);
  const [clarityScore, setClarityScore] = useState<number>(5);
  const [stepsScore, setStepsScore] = useState<number>(5);
  const [verdict, setVerdict] = useState<ReviewVerdict>('sangat_sesuai');
  const [notes, setNotes] = useState<string>('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewNotice, setReviewNotice] = useState<string | null>(null);
  const [filterTopicId, setFilterTopicId] = useState<string>('all');

  useEffect(() => {
    setDisplayName(studentState.displayName);
    setClassLevel(studentState.classLevel || '');
    setSchoolOrInstitution(studentState.schoolOrInstitution || '');
    setSelfRoleChoice(studentState.role === 'pengguna' ? 'pengguna' : 'peserta_didik');
    setRequestGuru(studentState.roleRequest === 'guru');
  }, [studentState]);

  const loadReviews = async () => {
    setLoadingReviews(true);
    try {
      const list = await fetchAllMaterialReviews(!isOffline);
      setReviews(list);
    } finally {
      setLoadingReviews(false);
    }
  };

  useEffect(() => {
    void loadReviews();
  }, [isOffline]);

  const isPrivilegedReviewer =
    studentState.role === 'guru' || studentState.role === 'superadmin';
  const isSuperAdmin =
    !!currentUser && !!currentUser.emailVerified && studentState.role === 'superadmin';

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileNotice(null);
    try {
      const next = await updateOwnAccountPreferences(
        !isOffline ? currentUser : null,
        studentState,
        {
          displayName,
          role: selfRoleChoice,
          roleRequest: requestGuru ? 'guru' : 'none',
          schoolOrInstitution,
          classLevel,
        }
      );
      onUpdateStudentState(next);
      setProfileNotice(
        requestGuru && !isPrivilegedReviewer
          ? 'Profil disimpan & permohonan verifikasi Akun Guru dikirim ke Superadmin.'
          : 'Pengaturan profil dan peran akun berhasil disimpan.'
      );
    } catch (err) {
      setProfileNotice(
        err instanceof Error ? err.message : 'Gagal menyimpan profil.'
      );
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !isPrivilegedReviewer) return;
    if (notes.trim().length < 5) {
      setReviewNotice('Mohon isi catatan evaluasi kesesuaian materi minimal 5 karakter.');
      return;
    }
    const topic = LEARNING_TOPICS.find((t) => t.id === selectedTopicId);
    if (!topic) return;

    setSubmittingReview(true);
    setReviewNotice(null);
    try {
      const saved = await submitMaterialReview(
        currentUser,
        studentState.displayName,
        studentState.role === 'superadmin' ? 'superadmin' : 'guru',
        {
          topicId: topic.id,
          topicTitle: topic.title,
          curriculumAlignmentScore: alignScore,
          clarityScore,
          solutionStepsScore: stepsScore,
          verdict,
          notes,
        }
      );
      setReviews((prev) => [saved, ...prev.filter((r) => r.id !== saved.id)]);
      setNotes('');
      setReviewNotice(`Penilaian kesesuaian materi untuk "${topic.title}" berhasil disimpan.`);
    } catch (err) {
      setReviewNotice(
        err instanceof Error ? err.message : 'Gagal menyimpan penilaian materi.'
      );
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    try {
      await deleteMaterialReview(reviewId);
      setReviews((prev) => prev.filter((r) => r.id !== reviewId));
      setReviewNotice('Penilaian materi berhasil dihapus.');
    } catch (err) {
      setReviewNotice(
        err instanceof Error ? err.message : 'Gagal menghapus penilaian.'
      );
    }
  };

  const visibleReviews = useMemo(
    () =>
      filterTopicId === 'all'
        ? reviews
        : reviews.filter((r) => r.topicId === filterTopicId),
    [reviews, filterTopicId]
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="rounded-2xl bg-[#0B1936] text-white border border-[#1E3A6E] p-7 md:p-9 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#93C5FD]">
              <UserCheck className="w-4 h-4 text-[#FBBF24]" />
              <span>Halaman Pengguna Lainnya · Peserta Didik, Pengguna Umum &amp; Guru</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-extrabold leading-tight">
              Halaman Pengguna Lainnya &amp; Panel Guru
            </h1>
            <p className="text-sm md:text-base text-[#CBD8F0] leading-relaxed">
              Kelola profil belajar Anda sebagai Peserta Didik atau Pengguna Umum, ajukan verifikasi peran Guru penilai kurikulum, serta baca dan kirim penilaian kesesuaian materi setiap bab.
            </p>
          </div>

          <div className="rounded-xl bg-[#071124]/85 border border-[#1E3A6E] p-4 space-y-2.5 lg:min-w-[280px] shrink-0">
            <div className="text-xs text-[#93C5FD]">Peran Akun Aktif Saat Ini</div>
            <div className="text-xl font-extrabold text-[#FBBF24]">
              {ROLE_LABELS[studentState.role].label}
            </div>
            <div className="text-xs text-[#CBD8F0]">
              {currentUser
                ? `${currentUser.email || studentState.displayName} · Terverifikasi`
                : 'Mode Lokal / Tamu (Masuk Google untuk sinkron peran)'}
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {!currentUser && (
                <button
                  onClick={onOpenLogin || onSignInGoogle}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  Buka Halaman Login
                </button>
              )}
              {currentUser && onOpenLogin && (
                <button
                  onClick={onOpenLogin}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#132D5E] hover:bg-[#1E4080] text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Status Login
                </button>
              )}
              {isSuperAdmin && onOpenSuperadmin && (
                <button
                  onClick={onOpenSuperadmin}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#071124] text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Shield className="w-3.5 h-3.5" />
                  Buka Superadmin
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 3 Other-User Role Overview Strip */}
        <div className="grid sm:grid-cols-3 gap-3 pt-3 border-t border-[#1E3A6E]">
          {(['peserta_didik', 'pengguna', 'guru'] as UserRole[]).map((r) => {
            const active = studentState.role === r;
            return (
              <div
                key={r}
                className={`rounded-xl border p-3.5 space-y-1 ${
                  active
                    ? 'bg-[#132D5E] border-[#FBBF24]'
                    : 'bg-[#091428]/80 border-[#1E3A6E]'
                }`}
              >
                <div className="text-xs font-bold text-white flex items-center justify-between gap-2">
                  <span>{ROLE_LABELS[r].label}</span>
                  {active && <span className="text-[11px] text-[#FBBF24]">Aktif</span>}
                </div>
                <p className="text-[11px] text-[#CBD8F0] leading-relaxed">
                  {ROLE_LABELS[r].desc}
                </p>
              </div>
            );
          })}
        </div>

        {onOpenSuperadmin && !isSuperAdmin && (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#1E3A6E]/70 text-xs text-[#CBD8F0]">
            <span>
              Pengaturan hak akses semua akun &amp; analisis E-Survey dikelola terpusat di Halaman Superadmin.
            </span>
            <button
              onClick={onOpenSuperadmin}
              className="inline-flex items-center gap-1.5 font-semibold text-[#FBBF24] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ke Halaman Superadmin
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </section>

      {/* Profile & Role Preference Form */}
      <section className="grid lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSaveProfile}
          className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-4"
        >
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-[#1D4ED8] dark:text-[#38BDF8]" />
            <h2 className="text-lg font-bold text-[#0B1730] dark:text-white">
              Pengaturan Akun &amp; Identitas
            </h2>
          </div>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-[#354B73] dark:text-[#CBD8F0]">
              Nama Lengkap / Tampilan
            </span>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              maxLength={80}
              required
              className="w-full px-3.5 py-2 rounded-xl bg-[#F6F8FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-sm text-[#0B1730] dark:text-white"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-[#354B73] dark:text-[#CBD8F0]">
              Kelas (Opsional)
            </span>
            <select
              value={classLevel}
              onChange={(e) => setClassLevel(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-[#F6F8FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-sm text-[#0B1730] dark:text-white"
            >
              <option value="">Pilih Kelas</option>
              {QUICK_CLASS_OPTIONS.map((cls) => (
                <option key={cls} value={cls}>
                  {cls}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-[#354B73] dark:text-[#CBD8F0]">
              Asal Sekolah / Instansi (Opsional)
            </span>
            <input
              type="text"
              value={schoolOrInstitution}
              onChange={(e) => setSchoolOrInstitution(e.target.value)}
              maxLength={120}
              placeholder="Contoh: SMP Negeri 1 / Umum"
              className="w-full px-3.5 py-2 rounded-xl bg-[#F6F8FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-sm text-[#0B1730] dark:text-white"
            />
          </label>

          {!isPrivilegedReviewer ? (
            <div className="space-y-3 pt-1">
              <div className="space-y-1.5">
                <span className="text-xs font-semibold text-[#354B73] dark:text-[#CBD8F0]">
                  Pilih Peran Penggunaan Anda
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSelfRoleChoice('peserta_didik')}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border cursor-pointer ${
                      selfRoleChoice === 'peserta_didik'
                        ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white border-transparent'
                        : 'bg-[#F6F8FC] dark:bg-[#091428] border-[#DCE4F0] dark:border-[#1E335A] text-[#354B73] dark:text-[#CBD8F0]'
                    }`}
                  >
                    Peserta Didik
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelfRoleChoice('pengguna')}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border cursor-pointer ${
                      selfRoleChoice === 'pengguna'
                        ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white border-transparent'
                        : 'bg-[#F6F8FC] dark:bg-[#091428] border-[#DCE4F0] dark:border-[#1E335A] text-[#354B73] dark:text-[#CBD8F0]'
                    }`}
                  >
                    Pengguna Umum
                  </button>
                </div>
              </div>

              <label className="flex items-start gap-2.5 rounded-xl bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] p-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={requestGuru}
                  onChange={(e) => setRequestGuru(e.target.checked)}
                  className="mt-0.5 accent-[#0B1936]"
                />
                <span className="text-xs text-[#334155] dark:text-[#CBD8F0] leading-relaxed">
                  <strong>Ajukan Peran Guru Penilai Materi</strong> — tandai jika Anda seorang guru/pendidik yang ingin menilai kesesuaian materi kurikulum (akan disetujui oleh Superadmin).
                </span>
              </label>
            </div>
          ) : (
            <div className="rounded-xl bg-[#EEF2F9] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] p-3.5 text-xs text-[#334155] dark:text-[#CBD8F0]">
              Akun Anda telah memiliki hak akses{' '}
              <strong className="text-[#0B1730] dark:text-white">
                {ROLE_LABELS[studentState.role].label}
              </strong>{' '}
              yang terverifikasi.
            </div>
          )}

          {profileNotice && (
            <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              {profileNotice}
            </div>
          )}

          <button
            type="submit"
            disabled={savingProfile}
            className="w-full py-2.5 rounded-xl bg-[#0B1936] hover:bg-[#152E61] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white text-xs font-bold cursor-pointer disabled:opacity-60"
          >
            {savingProfile ? 'Menyimpan...' : 'Simpan Pengaturan Akun'}
          </button>
        </form>

        {/* Right Column: Guru Material Suitability Assessment Form */}
        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <ClipboardCheck className="w-5 h-5 text-[#B45309] dark:text-[#FBBF24]" />
              <h2 className="text-lg font-bold text-[#0B1730] dark:text-white">
                Penilaian Kesesuaian Materi oleh Guru
              </h2>
            </div>
            <span className="text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
              {isPrivilegedReviewer ? 'Akses Penilai Aktif' : 'Khusus Akun Guru / Superadmin'}
            </span>
          </div>

          {isPrivilegedReviewer && currentUser && !isOffline ? (
            <form onSubmit={handleSubmitReview} className="space-y-4">
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#354B73] dark:text-[#CBD8F0]">
                  Pilih Bab Materi yang Dinilai
                </span>
                <select
                  value={selectedTopicId}
                  onChange={(e) => setSelectedTopicId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F8FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-sm text-[#0B1730] dark:text-white"
                >
                  {LEARNING_TOPICS.map((t) => (
                    <option key={t.id} value={t.id}>
                      [{t.grade} · {t.subject === 'matematika' ? 'Matematika' : 'Fisika'}] {t.title}
                    </option>
                  ))}
                </select>
              </label>

              <div className="grid sm:grid-cols-3 gap-3">
                {[
                  { label: 'Kesesuaian Kurikulum', val: alignScore, setVal: setAlignScore },
                  { label: 'Kejelasan Konsep & Ilustrasi', val: clarityScore, setVal: setClarityScore },
                  { label: 'Keruntutan Solusi Soal', val: stepsScore, setVal: setStepsScore },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl bg-[#F6F8FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] p-3 space-y-2"
                  >
                    <div className="text-[11px] font-semibold text-[#354B73] dark:text-[#CBD8F0]">
                      {metric.label}
                    </div>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => metric.setVal(star)}
                          className="p-0.5 cursor-pointer"
                          aria-label={`${metric.label} nilai ${star}`}
                        >
                          <Star
                            className={`w-4 h-4 ${
                              star <= metric.val
                                ? 'fill-[#F59E0B] text-[#F59E0B]'
                                : 'text-[#CBD5E1] dark:text-[#334155]'
                            }`}
                          />
                        </button>
                      ))}
                      <span className="ml-1 font-mono-num text-xs font-bold text-[#0B1730] dark:text-white">
                        {metric.val}/5
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-semibold text-[#354B73] dark:text-[#CBD8F0]">
                  Keputusan Kesesuaian Materi
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(['sangat_sesuai', 'sesuai', 'perlu_revisi'] as ReviewVerdict[]).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setVerdict(v)}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold border cursor-pointer ${
                        verdict === v
                          ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white border-transparent'
                          : 'bg-[#F6F8FC] dark:bg-[#091428] border-[#DCE4F0] dark:border-[#1E335A] text-[#354B73] dark:text-[#CBD8F0]'
                      }`}
                    >
                      {VERDICT_META[v].label}
                    </button>
                  ))}
                </div>
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#354B73] dark:text-[#CBD8F0]">
                  Catatan Ahli Guru &amp; Rekomendasi Perbaikan
                </span>
                <textarea
                  rows={3}
                  maxLength={1000}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tuliskan penilaian kesesuaian dengan ATP Kurikulum Merdeka, kejelasan langkah pembahasan soal, atau saran perbaikan..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F8FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-sm text-[#0B1730] dark:text-white"
                />
              </label>

              {reviewNotice && (
                <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  {reviewNotice}
                </div>
              )}

              <button
                type="submit"
                disabled={submittingReview}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#071124] text-xs font-bold cursor-pointer disabled:opacity-60"
              >
                <BookCheck className="w-4 h-4" />
                {submittingReview ? 'Mengirim Penilaian...' : 'Simpan Penilaian Kesesuaian Materi'}
              </button>
            </form>
          ) : (
            <div className="rounded-xl bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-2 text-sm text-[#334155] dark:text-[#CBD8F0]">
              <div className="flex items-center gap-2 font-bold text-[#0B1730] dark:text-white">
                <GraduationCap className="w-4 h-4 text-[#1D4ED8] dark:text-[#38BDF8]" />
                <span>Formulir Evaluasi Khusus Guru Terverifikasi</span>
              </div>
              <p className="text-xs leading-relaxed">
                {!currentUser
                  ? 'Silakan masuk dengan akun Google terlebih dahulu, lalu ajukan peran Guru atau hubungi Superadmin untuk mengaktifkan hak penilaian kesesuaian materi.'
                  : isOffline
                  ? 'Anda sedang dalam mode offline. Hubungkan internet untuk mengirim penilaian materi ke cloud.'
                  : 'Akun Anda saat ini berstatus Peserta Didik / Pengguna Umum. Centang "Ajukan Peran Guru Penilai Materi" di kolom kiri agar Superadmin dapat menyetujui akses penilaian Anda.'}
              </p>
            </div>
          )}
        </div>
      {/* Right Column end handled above */}
      </section>

      {/* Public Transparency List: Material Reviews from Teachers */}
      <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-lg font-bold text-[#0B1730] dark:text-white">
              Hasil Penilaian Kesesuaian Materi oleh Guru ({visibleReviews.length})
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <select
              aria-label="Filter penilaian per bab"
              value={filterTopicId}
              onChange={(e) => setFilterTopicId(e.target.value)}
              className="max-w-[240px] px-3 py-1.5 rounded-xl bg-[#F6F8FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-xs text-[#0B1730] dark:text-white"
            >
              <option value="all">Semua Bab Materi</option>
              {LEARNING_TOPICS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title}
                </option>
              ))}
            </select>
            <button
              onClick={() => void loadReviews()}
              className="p-2 rounded-xl bg-[#EEF2F9] dark:bg-[#132544] text-[#0B1730] dark:text-white cursor-pointer"
              aria-label="Segarkan penilaian"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingReviews ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {visibleReviews.length === 0 ? (
          <p className="text-sm text-[#4A5B7C] dark:text-[#9CB0D4]">
            Belum ada penilaian kesesuaian materi yang diterbitkan untuk filter ini. Akun Guru atau Superadmin dapat menilai bab materi melalui formulir di atas.
          </p>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {visibleReviews.map((rev) => {
              const verdictInfo = VERDICT_META[rev.verdict];
              const canDelete =
                isSuperAdmin || (isPrivilegedReviewer && currentUser?.uid === rev.authorUid);
              return (
                <article
                  key={rev.id}
                  className="rounded-xl bg-[#F8FAFC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <button
                        onClick={() => onOpenTopic(rev.topicId)}
                        className="text-left text-sm font-bold text-[#0B1730] dark:text-white hover:underline cursor-pointer"
                      >
                        {rev.topicTitle}
                      </button>
                      <div className="text-xs text-[#64748B] dark:text-[#9CB0D4]">
                        Penilai: <strong>{rev.authorName}</strong> ({rev.authorRole === 'superadmin' ? 'Superadmin' : 'Guru'})
                      </div>
                    </div>
                    <span className={`inline-flex items-center gap-1 text-xs font-bold ${verdictInfo.cls}`}>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {verdictInfo.label}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-[11px] font-mono-num">
                    <div className="rounded-lg bg-white dark:bg-[#0E1B33] border border-[#E2E8F0] dark:border-[#1E335A] px-2.5 py-1.5">
                      Kurikulum: <strong>{rev.curriculumAlignmentScore}/5</strong>
                    </div>
                    <div className="rounded-lg bg-white dark:bg-[#0E1B33] border border-[#E2E8F0] dark:border-[#1E335A] px-2.5 py-1.5">
                      Kejelasan: <strong>{rev.clarityScore}/5</strong>
                    </div>
                    <div className="rounded-lg bg-white dark:bg-[#0E1B33] border border-[#E2E8F0] dark:border-[#1E335A] px-2.5 py-1.5">
                      Langkah Soal: <strong>{rev.solutionStepsScore}/5</strong>
                    </div>
                  </div>

                  <p className="text-xs text-[#334155] dark:text-[#CBD8F0] leading-relaxed">
                    {rev.notes}
                  </p>

                  {canDelete && (
                    <div className="flex justify-end">
                      <button
                        onClick={() => void handleDeleteReview(rev.id)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-700 dark:text-rose-300 hover:underline cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                        Hapus Penilaian
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
