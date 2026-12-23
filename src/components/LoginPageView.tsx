import React, { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Cloud,
  CloudOff,
  GraduationCap,
  KeyRound,
  LogIn,
  LogOut,
  RefreshCw,
  Shield,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  loadLocalQuickRegistrations,
  normalizeAccessCode,
  SUPERADMIN_EMAIL,
} from '../services/learningEngine';
import { QuickRegistrationRecord, StudentState, UserRole } from '../types';

interface LoginPageViewProps {
  currentUser: User | null;
  studentState: StudentState;
  isOffline: boolean;
  isSyncing: boolean;
  onLoginWithCode: (accessCode: string) => Promise<void> | void;
  onLoginExistingQuick: (regId: string) => void;
  onLogoutQuick: () => void;
  onSignInGoogle: () => Promise<void> | void;
  onSignOut: () => Promise<void> | void;
  onTriggerSync: () => Promise<void> | void;
  onOpenSuperadmin: () => void;
  onOpenOtherUsers: () => void;
  onOpenMateri: () => void;
}

const ROLE_LABELS: Record<UserRole, string> = {
  superadmin: 'Superadmin',
  guru: 'Guru / Penilai Materi',
  peserta_didik: 'Peserta Didik',
  pengguna: 'Pengguna Umum',
};

export const LoginPageView: React.FC<LoginPageViewProps> = ({
  currentUser,
  studentState,
  isOffline,
  isSyncing,
  onLoginWithCode,
  onLoginExistingQuick,
  onLogoutQuick,
  onSignInGoogle,
  onSignOut,
  onTriggerSync,
  onOpenSuperadmin,
  onOpenOtherUsers,
  onOpenMateri,
}) => {
  const [accessCode, setAccessCode] = useState('');
  const [isSubmittingCode, setIsSubmittingCode] = useState(false);
  const [codeError, setCodeError] = useState<string | null>(null);
  const [codeSuccess, setCodeSuccess] = useState<string | null>(null);
  const [savedProfiles, setSavedProfiles] = useState<QuickRegistrationRecord[]>(() =>
    loadLocalQuickRegistrations()
  );

  const [isLoggingInGoogle, setIsLoggingInGoogle] = useState(false);

  const isSuperAdmin =
    !!currentUser && !!currentUser.emailVerified && studentState.role === 'superadmin';
  const isQuickActive = !currentUser && !!studentState.isQuickRegistered;

  useEffect(() => {
    setSavedProfiles(loadLocalQuickRegistrations());
  }, [studentState.uid, studentState.displayName]);

  const handleCodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCodeError(null);
    setCodeSuccess(null);

    const clean = normalizeAccessCode(accessCode);
    if (clean.length < 4) {
      setCodeError('Masukkan Kode Login dari Superadmin minimal 4 karakter.');
      return;
    }

    setIsSubmittingCode(true);
    try {
      await onLoginWithCode(clean);
      setSavedProfiles(loadLocalQuickRegistrations());
      setCodeSuccess(`Berhasil masuk menggunakan Kode Login ${clean}. Selamat belajar!`);
      setAccessCode('');
    } catch (err) {
      setCodeError(
        err instanceof Error
          ? err.message
          : 'Kode Login tidak valid atau gagal terhubung ke server.'
      );
    } finally {
      setIsSubmittingCode(false);
    }
  };

  const handleGoogleClick = async () => {
    setIsLoggingInGoogle(true);
    try {
      await onSignInGoogle();
    } finally {
      setIsLoggingInGoogle(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Hero Banner */}
      <section className="rounded-2xl bg-[#0B1936] text-white border border-[#1E3A6E] p-7 md:p-9 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2.5 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#93C5FD]">
              <KeyRound className="w-4 h-4 text-[#FBBF24]" />
              <span>Menu Login Peserta · Akun Dibuat oleh Superadmin</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-extrabold leading-tight text-balance">
              Masuk ke Akun Belajar FIMA Learning ID
            </h1>
            <p className="text-sm md:text-base text-[#CBD8F0] leading-relaxed">
              Peserta didik masuk menggunakan <strong>Kode Login</strong> yang telah dibuatkan oleh Superadmin (berisi Nama Lengkap, Kelas, dan Sekolah). Untuk Guru dan Superadmin, gunakan tombol masuk Google di samping.
            </p>
          </div>

          <div className="rounded-xl bg-[#071124]/85 border border-[#1E3A6E] p-4 space-y-1.5 lg:min-w-[260px] shrink-0">
            <div className="text-xs text-[#93C5FD]">Status Sesi Saat Ini</div>
            <div className="text-lg font-extrabold text-[#FBBF24] truncate">
              {currentUser || isQuickActive ? studentState.displayName : 'Belum Masuk'}
            </div>
            <div className="text-xs text-[#CBD8F0]">
              {currentUser
                ? `${ROLE_LABELS[studentState.role]} · ${currentUser.email || 'Google Terverifikasi'}`
                : isQuickActive
                ? `${studentState.classLevel || 'Peserta Didik'} · ${studentState.schoolOrInstitution || '-'}${
                    studentState.participantCode ? ` · Kode ${studentState.participantCode}` : ''
                  }`
                : 'Masukkan Kode Login dari Superadmin'}
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Split: Participant Code Login (Left) & Google Login / Active Session (Right) */}
      <section className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Login with Superadmin-issued Participant Code */}
        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 md:p-7 space-y-6">
          {isQuickActive && (
            <div className="rounded-xl bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Akun Peserta Aktif</span>
                </div>
                <span className="font-mono-num text-xs font-bold text-[#0B1730] dark:text-white">
                  Lv.{studentState.level} · {studentState.xp} XP
                </span>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                <div>
                  <div className="text-[#64748B] dark:text-[#9CB0D4]">Nama Lengkap</div>
                  <div className="font-bold text-[#0B1730] dark:text-white truncate">
                    {studentState.displayName}
                  </div>
                </div>
                <div>
                  <div className="text-[#64748B] dark:text-[#9CB0D4]">Kelas</div>
                  <div className="font-bold text-[#0B1730] dark:text-white">
                    {studentState.classLevel || '-'}
                  </div>
                </div>
                <div>
                  <div className="text-[#64748B] dark:text-[#9CB0D4]">Sekolah</div>
                  <div className="font-bold text-[#0B1730] dark:text-white truncate">
                    {studentState.schoolOrInstitution || '-'}
                  </div>
                </div>
                {studentState.participantCode && (
                  <div>
                    <div className="text-[#64748B] dark:text-[#9CB0D4]">Kode Login</div>
                    <div className="font-bold font-mono-num text-[#1D4ED8] dark:text-[#38BDF8]">
                      {studentState.participantCode}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onOpenMateri}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#071124] text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Mulai Belajar
                </button>
                <button
                  type="button"
                  onClick={onOpenOtherUsers}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B1936] dark:bg-[#2563EB] text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  Profil Pengguna Lainnya
                </button>
                <button
                  type="button"
                  onClick={onLogoutQuick}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Keluar / Ganti Akun
                </button>
              </div>
            </div>
          )}

          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
              <KeyRound className="w-4 h-4" />
              <span>Login Peserta Didik · Kode dari Superadmin</span>
            </div>
            <h2 className="text-xl font-bold text-[#0B1730] dark:text-white">
              {isQuickActive ? 'Masuk dengan Akun Peserta Lain' : 'Masuk Menggunakan Kode Login'}
            </h2>
            <p className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4] leading-relaxed">
              Pembuatan akun peserta (Nama Lengkap, Kelas, dan Sekolah) dikelola langsung oleh Superadmin. Masukkan Kode Login yang diberikan guru atau Superadmin untuk membuka profil belajarmu.
            </p>
          </div>

          <form onSubmit={handleCodeSubmit} className="space-y-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#354B73] dark:text-[#CBD8F0]">
                Kode Login Peserta <span className="text-rose-600">*</span>
              </span>
              <input
                type="text"
                value={accessCode}
                onChange={(e) => setAccessCode(e.target.value.toUpperCase())}
                minLength={4}
                maxLength={32}
                required
                placeholder="Contoh: FIMA-4821"
                className="w-full px-3.5 py-3 rounded-xl bg-[#F6F8FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-base font-bold font-mono-num tracking-wider text-[#0B1730] dark:text-white focus:outline-none focus:border-[#2563EB]"
              />
            </label>

            {isOffline && (
              <div className="text-xs font-medium text-amber-700 dark:text-amber-300">
                Mode offline aktif. Verifikasi Kode Login baru membutuhkan koneksi internet; akun yang pernah masuk di perangkat ini tetap bisa dipilih di daftar bawah.
              </div>
            )}

            {codeError && (
              <div className="text-xs font-semibold text-rose-700 dark:text-rose-300">
                {codeError}
              </div>
            )}

            {codeSuccess && (
              <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                {codeSuccess}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmittingCode || isOffline}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#071124] text-sm font-bold transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
            >
              <LogIn className="w-4 h-4" />
              {isSubmittingCode ? 'Memeriksa Kode Login...' : 'Masuk Belajar'}
            </button>
          </form>

          {/* Saved Participant Accounts on This Device */}
          {savedProfiles.length > 0 && (
            <div className="pt-4 border-t border-[#EBF0F7] dark:border-[#1A2D4F] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#0B1730] dark:text-white">
                  Akun Peserta di Perangkat Ini ({savedProfiles.length})
                </span>
                <span className="text-[11px] text-[#64748B] dark:text-[#9CB0D4]">
                  Klik Masuk untuk melanjutkan progres
                </span>
              </div>

              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {savedProfiles.map((prof) => {
                  const isCurrent = !currentUser && studentState.uid === prof.id;
                  const codeBadge = prof.id.startsWith('acc_') ? prof.id.slice(4) : null;
                  return (
                    <div
                      key={prof.id}
                      className={`rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-3 ${
                        isCurrent
                          ? 'bg-[#EEF2F9] dark:bg-[#132544] border-[#2563EB]'
                          : 'bg-[#F8FAFC] dark:bg-[#091428] border-[#DCE4F0] dark:border-[#1E335A]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#0B1730] dark:text-white truncate">
                          {prof.displayName}
                          {codeBadge && (
                            <span className="ml-2 font-mono-num text-[11px] text-[#1D4ED8] dark:text-[#38BDF8]">
                              ({codeBadge})
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-[#4A5B7C] dark:text-[#9CB0D4] truncate">
                          {prof.classLevel} · {prof.schoolOrInstitution}
                        </div>
                      </div>

                      {isCurrent ? (
                        <span className="text-[11px] font-bold text-[#1D4ED8] dark:text-[#38BDF8] shrink-0">
                          Sedang Aktif
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onLoginExistingQuick(prof.id)}
                          className="px-3 py-1.5 rounded-lg bg-[#0B1936] hover:bg-[#152E61] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Masuk
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Google Login Card or Active Google Session */}
        <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 md:p-7 flex flex-col justify-between space-y-6">
          {!currentUser ? (
            <>
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
                    Login Cloud Google
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 font-semibold ${
                      isOffline
                        ? 'text-amber-700 dark:text-amber-300'
                        : 'text-emerald-700 dark:text-emerald-300'
                    }`}
                  >
                    {isOffline ? (
                      <CloudOff className="w-3.5 h-3.5" />
                    ) : (
                      <Cloud className="w-3.5 h-3.5" />
                    )}
                    {isOffline ? 'Sedang Offline' : 'Server Siap'}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h2 className="text-xl font-bold text-[#0B1730] dark:text-white">
                    Masuk dengan Akun Google
                  </h2>
                  <p className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4] leading-relaxed">
                    Khusus Superadmin ({SUPERADMIN_EMAIL}) untuk membuat akun peserta, Guru penilai materi, serta pengguna yang menyinkronkan progres lintas perangkat.
                  </p>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-[#EBF0F7] dark:border-[#1A2D4F] text-xs text-[#334155] dark:text-[#CBD8F0]">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>Superadmin dapat membuat, menonaktifkan, &amp; membagikan Kode Login peserta.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>Skor kuis, XP, level, dan simulasi tersimpan lintas komputer.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>Verifikasi peran Guru penilai materi &amp; akses E-Survey Superadmin.</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => void handleGoogleClick()}
                  disabled={isOffline || isLoggingInGoogle}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-[#0B1936] hover:bg-[#152E61] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white text-sm font-bold transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50"
                >
                  <LogIn className="w-4 h-4" />
                  {isLoggingInGoogle
                    ? 'Membuka Jendela Masuk Google...'
                    : 'Masuk dengan Google'}
                </button>

                <button
                  type="button"
                  onClick={onOpenOtherUsers}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-xs font-semibold text-[#354B73] dark:text-[#CBD8F0] hover:border-[#1D4ED8] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Users className="w-3.5 h-3.5" />
                  Buka Halaman Pengguna Lainnya &amp; Guru
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-emerald-700 dark:text-emerald-300 inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Sesi Google Aktif
                  </span>
                  <span className="font-mono-num text-[#4A5B7C] dark:text-[#9CB0D4]">
                    Lv.{studentState.level} · {studentState.xp} XP
                  </span>
                </div>

                <div className="space-y-1">
                  <h2 className="text-xl font-bold text-[#0B1730] dark:text-white truncate">
                    {studentState.displayName}
                  </h2>
                  <div className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4] truncate">
                    {currentUser.email || studentState.uid}
                  </div>
                </div>

                <div className="rounded-xl bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] p-4 space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#4A5B7C] dark:text-[#9CB0D4]">Peran Aktif</span>
                    <span className="font-bold text-[#0B1730] dark:text-white">
                      {ROLE_LABELS[studentState.role]}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#4A5B7C] dark:text-[#9CB0D4]">Kelas</span>
                    <span className="font-semibold text-[#0B1730] dark:text-white">
                      {studentState.classLevel || 'Belum diisi'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#4A5B7C] dark:text-[#9CB0D4]">Sekolah</span>
                    <span className="font-semibold text-[#0B1730] dark:text-white truncate max-w-[160px]">
                      {studentState.schoolOrInstitution || 'Belum diisi'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#4A5B7C] dark:text-[#9CB0D4]">Sinkronisasi Cloud</span>
                    <span className="font-mono-num text-[#0B1730] dark:text-white">
                      {studentState.lastSyncedAtIso
                        ? new Date(studentState.lastSyncedAtIso).toLocaleTimeString('id-ID', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })
                        : 'Menunggu'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                {isSuperAdmin && (
                  <button
                    type="button"
                    onClick={onOpenSuperadmin}
                    className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#071124] text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Shield className="w-4 h-4" />
                      Buka Halaman Superadmin (Buat Akun Peserta)
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={onOpenOtherUsers}
                  className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#0B1936] hover:bg-[#152E61] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <UserCheck className="w-4 h-4" />
                    Buka Halaman Pengguna Lainnya &amp; Guru
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => void onTriggerSync()}
                    disabled={isOffline || isSyncing}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-xs font-semibold text-[#0B1730] dark:text-white whitespace-nowrap cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                    {isSyncing ? 'Menyinkron...' : 'Sinkron Cloud'}
                  </button>
                  <button
                    type="button"
                    onClick={() => void onSignOut()}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-rose-300 dark:border-rose-800 text-xs font-semibold text-rose-700 dark:text-rose-300 whitespace-nowrap cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Keluar Akun
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Bottom 3-Column Role Guide */}
      <section className="grid md:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-[#0B1730] dark:text-white">
            <GraduationCap className="w-4 h-4 text-[#1D4ED8] dark:text-[#38BDF8]" />
            <span>Peserta Didik</span>
          </div>
          <p className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4] leading-relaxed">
            Masuk menggunakan Kode Login yang dibuatkan oleh Superadmin untuk mengakses modul SD–SMP, Tryout TKA, simulasi, dan papan peringkat.
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-[#0B1730] dark:text-white">
            <Users className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Guru &amp; Pengguna Umum</span>
          </div>
          <p className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4] leading-relaxed">
            Orang tua atau masyarakat dapat meninjau materi &amp; donasi; Guru terverifikasi dapat memberi penilaian kesesuaian kurikulum per bab.
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-[#0B1730] dark:text-white">
            <Shield className="w-4 h-4 text-[#D97706] dark:text-[#FBBF24]" />
            <span>Superadmin</span>
          </div>
          <p className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4] leading-relaxed">
            Berwenang penuh membuat akun peserta (Nama Lengkap, Kelas, Sekolah &amp; Kode Login), mengatur peran pengguna, E-Survey santri, dan Donasi OVO.
          </p>
        </div>
      </section>
    </div>
  );
};
