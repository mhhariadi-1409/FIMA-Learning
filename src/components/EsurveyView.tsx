import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { User } from 'firebase/auth';
import {
  AlertCircle,
  Award,
  BarChart3,
  BookOpenCheck,
  CheckCircle2,
  ClipboardList,
  Download,
  FileCheck2,
  Filter,
  Lock,
  LogIn,
  RefreshCw,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  ESURVEY_CLASSES,
  ESURVEY_DIMENSIONS,
  ESURVEY_GENDERS,
  ESURVEY_HOLIDAY_FREQUENCIES,
  ESURVEY_ITEMS,
  ESURVEY_STUDY_CASE,
  EsurveyClassOption,
  EsurveyGender,
  EsurveyHolidayFreq,
  EsurveyItemKey,
  LIKERT_OPTIONS,
} from '../data/esurveyInstrument';
import { StudentState } from '../types';
import {
  analyzeEsurveyDataset,
  buildEsurveyCsv,
  deleteEsurveyResponseForSuperAdmin,
  EsurveyResponseRecord,
  extractLearningStatsFromStudent,
  fetchAllEsurveyResponsesForSuperAdmin,
  getPendingEsurveyCount,
  hasSubmittedEsurveyOnDevice,
  submitEsurveyResponse,
  syncPendingEsurveySubmissions,
} from '../utils/surveyAnalytics';

interface EsurveyViewProps {
  currentUser: User | null;
  studentState: StudentState;
  isOffline: boolean;
  onSignInGoogle: () => void;
}

export const EsurveyView: React.FC<EsurveyViewProps> = ({
  currentUser,
  studentState,
  isOffline,
  onSignInGoogle,
}) => {
  const isSuperAdmin =
    !!currentUser && !!currentUser.emailVerified && studentState.role === 'superadmin';

  const [subTab, setSubTab] = useState<'form' | 'analysis'>('form');

  // Form state (strictly anonymous: only class, gender, holiday frequency + 15 validated items)
  const [respondentClass, setRespondentClass] = useState<EsurveyClassOption | ''>('');
  const [gender, setGender] = useState<EsurveyGender | ''>('');
  const [holidayFreq, setHolidayFreq] = useState<EsurveyHolidayFreq>('3-5 hari');
  const [itemScores, setItemScores] = useState<Partial<Record<EsurveyItemKey, number>>>({});
  const [holidayFeedback, setHolidayFeedback] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<{
    id: string;
    synced: boolean;
  } | null>(null);
  const [alreadySubmittedBefore, setAlreadySubmittedBefore] = useState<boolean>(() =>
    hasSubmittedEsurveyOnDevice()
  );
  const [pendingCount, setPendingCount] = useState<number>(() => getPendingEsurveyCount());
  const [showValidatorDetails, setShowValidatorDetails] = useState(false);

  // Superadmin analytics state
  const [responses, setResponses] = useState<EsurveyResponseRecord[]>([]);
  const [loadingResponses, setLoadingResponses] = useState(false);
  const [analyticsError, setAnalyticsError] = useState<string | null>(null);
  const [filterClass, setFilterClass] = useState<'Semua' | EsurveyClassOption>('Semua');
  const [filterGender, setFilterGender] = useState<'Semua' | EsurveyGender>('Semua');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const studentLearningStats = useMemo(
    () => extractLearningStatsFromStudent(studentState),
    [studentState]
  );

  // Auto-sync queued anonymous survey submissions when back online
  useEffect(() => {
    if (isOffline) return;
    if (getPendingEsurveyCount() === 0) return;
    void syncPendingEsurveySubmissions().then(() => {
      setPendingCount(getPendingEsurveyCount());
    });
  }, [isOffline]);

  const loadSurveyAnalytics = useCallback(async () => {
    if (!isSuperAdmin || isOffline) return;
    setLoadingResponses(true);
    setAnalyticsError(null);
    try {
      const data = await fetchAllEsurveyResponsesForSuperAdmin();
      setResponses(data);
    } catch (err) {
      setAnalyticsError(
        err instanceof Error
          ? err.message
          : 'Gagal memuat hasil e-survey. Pastikan masuk dengan akun Superadmin terverifikasi.'
      );
    } finally {
      setLoadingResponses(false);
    }
  }, [isSuperAdmin, isOffline]);

  useEffect(() => {
    if (subTab === 'analysis' && isSuperAdmin && !isOffline) {
      void loadSurveyAnalytics();
    }
  }, [subTab, isSuperAdmin, isOffline, loadSurveyAnalytics]);

  const answeredCount = useMemo(
    () => ESURVEY_ITEMS.filter((it) => typeof itemScores[it.key] === 'number').length,
    [itemScores]
  );

  const filteredResponses = useMemo(() => {
    return responses.filter((r) => {
      const okClass = filterClass === 'Semua' || r.respondentClass === filterClass;
      const okGender = filterGender === 'Semua' || r.gender === filterGender;
      return okClass && okGender;
    });
  }, [responses, filterClass, filterGender]);

  const analysis = useMemo(
    () => analyzeEsurveyDataset(filteredResponses),
    [filteredResponses]
  );

  const handleSelectItemScore = (key: EsurveyItemKey, val: number) => {
    setItemScores((prev) => ({ ...prev, [key]: val }));
    if (submitError) setSubmitError(null);
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!respondentClass) {
      setSubmitError('Silakan pilih kelasmu terlebih dahulu.');
      return;
    }
    if (!gender) {
      setSubmitError('Silakan pilih jenis kelamin terlebih dahulu.');
      return;
    }
    const missingItem = ESURVEY_ITEMS.find((it) => typeof itemScores[it.key] !== 'number');
    if (missingItem) {
      setSubmitError(
        `Masih ada butir pernyataan yang belum diisi (${missingItem.code}). Pastikan seluruh 15 butir terisi.`
      );
      return;
    }

    setSubmitting(true);
    try {
      const completeScores = itemScores as Record<EsurveyItemKey, number>;
      const result = await submitEsurveyResponse({
        respondentClass,
        gender,
        holidayStudyFrequency: holidayFreq,
        itemScores: completeScores,
        learningStats: studentLearningStats,
        holidayFeedback,
        isOffline,
      });
      setSubmitSuccess(result);
      setAlreadySubmittedBefore(true);
      setPendingCount(getPendingEsurveyCount());
      if (isSuperAdmin && !isOffline) {
        void loadSurveyAnalytics();
      }
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Terjadi kendala saat mengirim e-survey. Silakan coba lagi.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetForNewEntry = () => {
    setRespondentClass('');
    setGender('');
    setHolidayFreq('3-5 hari');
    setItemScores({});
    setHolidayFeedback('');
    setSubmitSuccess(null);
    setSubmitError(null);
  };

  const handleExportCsv = () => {
    if (!isSuperAdmin || filteredResponses.length === 0) return;
    const csv = buildEsurveyCsv(filteredResponses);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analisis-esurvey-fima-arrobbani-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDeleteResponse = async (id: string) => {
    if (!isSuperAdmin || isOffline) return;
    setDeletingId(id);
    try {
      await deleteEsurveyResponseForSuperAdmin(id);
      setResponses((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      setAnalyticsError(
        err instanceof Error ? err.message : 'Gagal menghapus data responden.'
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-8">
      {/* ==================== HERO & CASE STUDY HEADER ==================== */}
      <section className="rounded-2xl bg-[#0B1936] text-white border border-[#1E3A6E] p-6 md:p-8 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
          <div className="space-y-2.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#93C5FD]">
              <ClipboardList className="w-4 h-4 text-[#FBBF24]" />
              <span>Instrumen Penelitian &amp; Evaluasi Pembelajaran Tervalidasi Ahli</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-balance leading-tight">
              {ESURVEY_STUDY_CASE.title}
            </h1>
            <p className="text-sm md:text-base text-[#FDE68A] font-medium">
              {ESURVEY_STUDY_CASE.subtitle}
            </p>
            <p className="text-xs sm:text-sm text-[#CBD8F0] leading-relaxed">
              {ESURVEY_STUDY_CASE.instrumentSummary}
            </p>
          </div>

          <div className="rounded-xl bg-[#071124]/85 border border-[#24447E] p-4 text-xs text-[#CBD8F0] space-y-2 shrink-0 lg:w-72">
            <div className="font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Jaminan Anonimitas &amp; Privasi</span>
            </div>
            <ul className="space-y-1 text-[11px] leading-relaxed text-[#9CB0D4]">
              <li>• Responden tidak perlu mengisi nama, email, atau login akun.</li>
              <li>• Cukup mengisi Kelas, Jenis Kelamin, dan 15 butir skala 1–5.</li>
              <li>• Hasil rekap &amp; analisis statistik hanya dapat dilihat oleh Superadmin.</li>
            </ul>
          </div>
        </div>

        {/* Validator Details Toggle */}
        <div className="pt-1 flex flex-wrap items-center justify-between gap-3 border-t border-[#1E3A6E]">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSubTab('form')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                subTab === 'form'
                  ? 'bg-[#F59E0B] text-[#071124]'
                  : 'bg-[#12264D] text-[#CBD8F0] hover:bg-[#1A3568]'
              }`}
            >
              <ClipboardList className="w-3.5 h-3.5" />
              Isi E-Survey (Anonim)
            </button>

            <button
              type="button"
              onClick={() => setSubTab('analysis')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                subTab === 'analysis'
                  ? 'bg-[#2563EB] text-white'
                  : 'bg-[#12264D] text-[#CBD8F0] hover:bg-[#1A3568]'
              }`}
            >
              {isSuperAdmin ? <BarChart3 className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
              Hasil &amp; Analisis Data (Khusus Superadmin)
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowValidatorDetails((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#93C5FD] hover:text-white cursor-pointer"
          >
            <FileCheck2 className="w-3.5 h-3.5" />
            {showValidatorDetails ? 'Sembunyikan Info Validasi Ahli' : 'Lihat Panel Validasi Ahli'}
          </button>
        </div>

        {showValidatorDetails && (
          <div className="rounded-xl bg-[#071124]/80 border border-[#24447E] p-4 grid md:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1.5">
              <div className="font-bold text-[#FBBF24]">Panel Ahli Validator Instrumen</div>
              <ul className="space-y-1 text-[#CBD8F0]">
                {ESURVEY_STUDY_CASE.validators.map((v, i) => (
                  <li key={i}>• {v}</li>
                ))}
              </ul>
            </div>
            <div className="space-y-1.5">
              <div className="font-bold text-[#38BDF8]">5 Konstruk Kemampuan yang Diukur</div>
              <ul className="space-y-1 text-[#CBD8F0]">
                {ESURVEY_DIMENSIONS.map((d) => (
                  <li key={d.key}>
                    • <strong>{d.title} ({d.code})</strong>: {d.expertFocus}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>

      {/* ==================== TAB 1: ANONYMOUS E-SURVEY FORM ==================== */}
      {subTab === 'form' ? (
        submitSuccess ? (
          <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-emerald-300 dark:border-emerald-700/70 p-8 text-center space-y-5">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-2 max-w-xl mx-auto">
              <h2 className="text-xl md:text-2xl font-bold text-[#0B1730] dark:text-white">
                Jazakumullahu Khairan · Jawaban E-Survey Anonim Tersimpan!
              </h2>
              <p className="text-sm text-[#4A5B7C] dark:text-[#CBD8F0] leading-relaxed">
                {submitSuccess.synced
                  ? 'Terima kasih santri/peserta didik Pondok Pesantren Ar-Robbani Wanasaba. Jawaban beserta ringkasan statistik belajar FIMA Learning ID kamu telah dikirim secara anonim ke server dan hanya dapat dianalisis oleh Superadmin.'
                  : 'Kamu sedang dalam mode offline. Jawaban e-survey anonim sudah tersimpan aman di perangkat ini dan akan dikirim otomatis ke server begitu internet tersambung.'}
              </p>
              <div className="text-xs font-mono-num text-[#64748B] dark:text-[#9CB0D4]">
                Kode Referensi Anonim: {submitSuccess.id}
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleResetForNewEntry}
                className="px-4 py-2.5 rounded-xl bg-[#0B1936] dark:bg-[#2563EB] text-white text-xs font-bold cursor-pointer"
              >
                Isi E-Survey untuk Responden Lain
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmitForm} className="space-y-6">
            {alreadySubmittedBefore && (
              <div className="rounded-xl bg-[#EEF4FF] dark:bg-[#102447] border border-[#BFDBFE] dark:border-[#244073] px-4 py-3 text-xs text-[#1E3A8A] dark:text-[#BAE6FD] flex flex-wrap items-center justify-between gap-2">
                <span>
                  Perangkat ini tercatat pernah mengirimkan e-survey sebelumnya. Jika digunakan bergantian oleh santri lain saat liburan, silakan isi sesuai kelas dan jenis kelamin masing-masing.
                </span>
                {pendingCount > 0 && (
                  <span className="font-semibold text-amber-700 dark:text-amber-300">
                    {pendingCount} respon menunggu jaringan online
                  </span>
                )}
              </div>
            )}

            {/* Step 1: Anonymous Profile + Website Study Stats */}
            <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-5">
              <div className="space-y-1">
                <div className="text-xs font-bold text-[#1D4ED8] dark:text-[#38BDF8]">
                  Bagian 1 · Profil Anonim Responden (Tanpa Nama &amp; Email)
                </div>
                <h2 className="text-lg font-bold text-[#0B1730] dark:text-white">
                  Data Dasar &amp; Statistik Belajar Website FIMA Learning ID
                </h2>
              </div>

              <div className="grid md:grid-cols-3 gap-5">
                {/* Kelas */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-[#0B1730] dark:text-white">
                    1. Kelas Saat Ini <span className="text-rose-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {ESURVEY_CLASSES.map((cls) => (
                      <button
                        key={cls}
                        type="button"
                        onClick={() => setRespondentClass(cls)}
                        className={`px-3 py-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                          respondentClass === cls
                            ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white border-[#0B1936] dark:border-[#2563EB]'
                            : 'bg-[#F8FAFC] dark:bg-[#0B162C] text-[#334155] dark:text-[#CBD8F0] border-[#DCE4F0] dark:border-[#1E335A] hover:border-[#2563EB]'
                        }`}
                      >
                        {cls}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Jenis Kelamin */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-[#0B1730] dark:text-white">
                    2. Jenis Kelamin <span className="text-rose-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {ESURVEY_GENDERS.map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGender(g)}
                        className={`px-3 py-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                          gender === g
                            ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white border-[#0B1936] dark:border-[#2563EB]'
                            : 'bg-[#F8FAFC] dark:bg-[#0B162C] text-[#334155] dark:text-[#CBD8F0] border-[#DCE4F0] dark:border-[#1E335A] hover:border-[#2563EB]'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Frekuensi Belajar Liburan */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-[#0B1730] dark:text-white">
                    3. Lama Belajar di FIMA Saat Liburan
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {ESURVEY_HOLIDAY_FREQUENCIES.map((freq) => (
                      <button
                        key={freq}
                        type="button"
                        onClick={() => setHolidayFreq(freq)}
                        className={`px-3 py-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                          holidayFreq === freq
                            ? 'bg-[#F59E0B] text-[#071124] border-[#D97706] font-bold'
                            : 'bg-[#F8FAFC] dark:bg-[#0B162C] text-[#334155] dark:text-[#CBD8F0] border-[#DCE4F0] dark:border-[#1E335A] hover:border-[#F59E0B]'
                        }`}
                      >
                        {freq}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Automatic Website Learning Statistics Snapshot */}
              <div className="rounded-xl bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] p-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-bold text-[#0B1730] dark:text-white flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-[#1D4ED8] dark:text-[#38BDF8]" />
                    <span>
                      Statistik Belajarmu di Website FIMA Learning ID (Terlampir Anonim untuk Analisis)
                    </span>
                  </div>
                  <span className="text-[11px] text-[#64748B] dark:text-[#9CB0D4]">
                    Tanpa nama maupun email
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
                  <div className="rounded-lg bg-white dark:bg-[#0E1B33] border border-[#E2E8F0] dark:border-[#1E335A] px-3 py-2">
                    <div className="text-[10px] text-[#64748B] dark:text-[#9CB0D4]">Rata-rata Kuis</div>
                    <div className="font-mono-num font-bold text-[#0B1730] dark:text-white">
                      {studentLearningStats.avgScore}%
                    </div>
                  </div>
                  <div className="rounded-lg bg-white dark:bg-[#0E1B33] border border-[#E2E8F0] dark:border-[#1E335A] px-3 py-2">
                    <div className="text-[10px] text-[#64748B] dark:text-[#9CB0D4]">Kuis Selesai</div>
                    <div className="font-mono-num font-bold text-[#0B1730] dark:text-white">
                      {studentLearningStats.quizzesCompleted} sesi
                    </div>
                  </div>
                  <div className="rounded-lg bg-white dark:bg-[#0E1B33] border border-[#E2E8F0] dark:border-[#1E335A] px-3 py-2">
                    <div className="text-[10px] text-[#64748B] dark:text-[#9CB0D4]">Simulasi Dicoba</div>
                    <div className="font-mono-num font-bold text-[#0B1730] dark:text-white">
                      {studentLearningStats.simulationsExploredCount} modul
                    </div>
                  </div>
                  <div className="rounded-lg bg-white dark:bg-[#0E1B33] border border-[#E2E8F0] dark:border-[#1E335A] px-3 py-2">
                    <div className="text-[10px] text-[#64748B] dark:text-[#9CB0D4]">Level &amp; XP</div>
                    <div className="font-mono-num font-bold text-[#1D4ED8] dark:text-[#38BDF8]">
                      Lv.{studentLearningStats.level} · {studentLearningStats.xp} XP
                    </div>
                  </div>
                  <div className="rounded-lg bg-white dark:bg-[#0E1B33] border border-[#E2E8F0] dark:border-[#1E335A] px-3 py-2">
                    <div className="text-[10px] text-[#64748B] dark:text-[#9CB0D4]">Bab Mahir / Durasi</div>
                    <div className="font-mono-num font-bold text-[#0B1730] dark:text-white">
                      {studentLearningStats.masteredTopicsCount} bab · {studentLearningStats.totalStudyMinutes} mnt
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: 5 Expert-Validated Dimensions (15 Items) */}
            <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EBF0F7] dark:border-[#1E335A] pb-4">
                <div className="space-y-1">
                  <div className="text-xs font-bold text-[#1D4ED8] dark:text-[#38BDF8]">
                    Bagian 2 · 15 Butir Pernyataan Tervalidasi Ahli
                  </div>
                  <h2 className="text-lg font-bold text-[#0B1730] dark:text-white">
                    Penilaian Pengalaman Belajar Selama Liburan di FIMA Learning ID
                  </h2>
                  <p className="text-xs text-[#64748B] dark:text-[#9CB0D4]">
                    Pilih angka 1 sampai 5 sesuai kenyataan yang kamu rasakan: 1 (Sangat Tidak Setuju), 2 (Tidak Setuju), 3 (Cukup Setuju), 4 (Setuju), 5 (Sangat Setuju).
                  </p>
                </div>

                <div className="rounded-xl bg-[#F4F7FC] dark:bg-[#0B162C] border border-[#DCE4F0] dark:border-[#1E335A] px-3.5 py-2 text-xs font-mono-num font-bold text-[#0B1730] dark:text-white">
                  Terjawab: {answeredCount} / {ESURVEY_ITEMS.length}
                </div>
              </div>

              <div className="space-y-7">
                {ESURVEY_DIMENSIONS.map((dim, dimIdx) => {
                  const dimItems = ESURVEY_ITEMS.filter((it) => it.dimension === dim.key);
                  return (
                    <div key={dim.key} className="space-y-3.5">
                      <div className="rounded-xl bg-[#F4F7FC] dark:bg-[#0B162C] border border-[#DCE4F0] dark:border-[#1E335A] px-4 py-3 space-y-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-sm md:text-base font-bold text-[#0B1730] dark:text-white">
                            {String.fromCharCode(65 + dimIdx)}. {dim.title}{' '}
                            <span className="font-normal text-xs text-[#64748B] dark:text-[#9CB0D4]">
                              ({dim.englishTitle})
                            </span>
                          </h3>
                          <span className="font-mono-num text-[11px] font-bold text-[#1D4ED8] dark:text-[#38BDF8]">
                            Dimensi {dim.code}
                          </span>
                        </div>
                        <p className="text-xs text-[#4A5B7C] dark:text-[#CBD8F0]">
                          {dim.description}
                        </p>
                      </div>

                      <div className="space-y-3">
                        {dimItems.map((item) => {
                          const selected = itemScores[item.key];
                          return (
                            <div
                              key={item.key}
                              className={`rounded-xl border p-4 space-y-3 transition-colors ${
                                typeof selected === 'number'
                                  ? 'bg-[#FAFCFF] dark:bg-[#0B1830] border-[#93C5FD] dark:border-[#2563EB]/60'
                                  : 'bg-white dark:bg-[#0E1B33] border-[#E2E8F0] dark:border-[#1E335A]'
                              }`}
                            >
                              <div className="flex flex-wrap items-start justify-between gap-2">
                                <p className="text-xs sm:text-sm font-medium text-[#0B1730] dark:text-[#E2E8F0] leading-relaxed flex-1">
                                  <strong className="font-mono-num text-[#1D4ED8] dark:text-[#38BDF8] mr-1.5">
                                    {item.code}.
                                  </strong>
                                  {item.statement}
                                </p>
                                <span className="text-[10px] font-mono-num font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/60 px-2 py-0.5 rounded-md shrink-0">
                                  Aiken V = {item.aikenV.toFixed(2)} · Valid
                                </span>
                              </div>

                              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                                {LIKERT_OPTIONS.map((opt) => {
                                  const isPicked = selected === opt.value;
                                  return (
                                    <button
                                      key={opt.value}
                                      type="button"
                                      onClick={() => handleSelectItemScore(item.key, opt.value)}
                                      className={`px-2.5 py-2 rounded-lg border text-left transition-colors cursor-pointer ${
                                        isPicked
                                          ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white border-[#0B1936] dark:border-[#2563EB]'
                                          : 'bg-[#F8FAFC] dark:bg-[#071124]/60 text-[#334155] dark:text-[#CBD8F0] border-[#DCE4F0] dark:border-[#1E335A] hover:border-[#2563EB]'
                                      }`}
                                    >
                                      <div className="font-mono-num text-xs font-bold">
                                        {opt.shortLabel}
                                      </div>
                                      <div
                                        className={`text-[10px] leading-tight ${
                                          isPicked
                                            ? 'text-[#DBEAFE]'
                                            : 'text-[#64748B] dark:text-[#9CB0D4]'
                                        }`}
                                      >
                                        {opt.label}
                                      </div>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Optional Qualitative Feedback & Submit */}
            <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-4">
              <div className="space-y-1">
                <label
                  htmlFor="holiday-feedback-input"
                  className="block text-sm font-bold text-[#0B1730] dark:text-white"
                >
                  Bagian 3 · Kesan &amp; Usulan Belajar Liburan di Pondok Pesantren (Opsional)
                </label>
                <p className="text-xs text-[#64748B] dark:text-[#9CB0D4]">
                  Tuliskan materi apa yang paling membantu atau fitur yang kamu harapkan untuk belajar di Pondok Pesantren Ar-Robbani Wanasaba (maksimal 500 karakter).
                </p>
              </div>
              <textarea
                id="holiday-feedback-input"
                rows={3}
                maxLength={500}
                value={holidayFeedback}
                onChange={(e) => setHolidayFeedback(e.target.value)}
                placeholder="Contoh: Penjelasan alur 1-2-3 dan praktikum sederhana sangat membantu belajar mandiri saat liburan pondok..."
                className="w-full rounded-xl bg-[#F8FAFC] dark:bg-[#0B162C] border border-[#DCE4F0] dark:border-[#1E335A] px-4 py-3 text-xs sm:text-sm text-[#0B1730] dark:text-white focus:outline-none focus:border-[#2563EB]"
              />

              {submitError && (
                <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 px-4 py-3 text-xs text-rose-700 dark:text-rose-200 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="text-xs text-[#64748B] dark:text-[#9CB0D4]">
                  {answeredCount} dari {ESURVEY_ITEMS.length} butir terisi · Pengiriman dijamin anonim
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] disabled:opacity-60 text-[#071124] font-bold text-sm transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? 'Mengirim E-Survey...' : 'Kirim E-Survey Anonim'}
                </button>
              </div>
            </div>
          </form>
        )
      ) : !isSuperAdmin ? (
        /* ==================== ACCESS LOCKED FOR NON-SUPERADMIN ==================== */
        <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-8 md:p-10 text-center space-y-5">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#EEF2F9] dark:bg-[#132544] flex items-center justify-center text-[#0B1936] dark:text-[#FBBF24]">
            <Lock className="w-7 h-7" />
          </div>
          <div className="space-y-2 max-w-xl mx-auto">
            <h2 className="text-xl font-bold text-[#0B1730] dark:text-white">
              Akses Hasil &amp; Analisis E-Survey Dibatasi Khusus Superadmin
            </h2>
            <p className="text-sm text-[#4A5B7C] dark:text-[#CBD8F0] leading-relaxed">
              Demi menjaga kerahasiaan data penelitian Pondok Pesantren Ar-Robbani Wanasaba, rekap jawaban dan analisis statistik hanya dapat diakses setelah masuk menggunakan akun Google dengan peran <strong>Superadmin</strong> terverifikasi.
            </p>
            {currentUser && (
              <p className="text-xs text-[#64748B] dark:text-[#9CB0D4]">
                Akun saat ini: <strong>{currentUser.email}</strong> (Peran:{' '}
                <strong className="uppercase">{studentState.role}</strong>)
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {!currentUser && (
              <button
                type="button"
                onClick={onSignInGoogle}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B1936] dark:bg-[#2563EB] text-white text-xs font-bold cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                Masuk dengan Akun Superadmin
              </button>
            )}
            <button
              type="button"
              onClick={() => setSubTab('form')}
              className="px-5 py-2.5 rounded-xl bg-[#F4F7FC] dark:bg-[#132544] border border-[#DCE4F0] dark:border-[#244073] text-[#0B1730] dark:text-white text-xs font-semibold cursor-pointer"
            >
              Kembali ke Pengisian E-Survey
            </button>
          </div>
        </section>
      ) : (
        /* ==================== TAB 2: SUPERADMIN COMPLETE DATA ANALYSIS ==================== */
        <div className="space-y-6">
          {/* Superadmin Control & Filter Toolbar */}
          <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-0.5">
              <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>Sesi Superadmin Terverifikasi · Analisis Data Lengkap</span>
              </div>
              <div className="text-sm font-bold text-[#0B1730] dark:text-white">
                Studi Kasus Pondok Pesantren Ar-Robbani Wanasaba ({filteredResponses.length} dari{' '}
                {responses.length} Responden)
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-1.5 text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
                <Filter className="w-3.5 h-3.5" />
                <select
                  aria-label="Filter Kelas"
                  value={filterClass}
                  onChange={(e) => setFilterClass(e.target.value as 'Semua' | EsurveyClassOption)}
                  className="px-2.5 py-1.5 rounded-lg bg-[#F8FAFC] dark:bg-[#0B162C] border border-[#CBD5E1] dark:border-[#244073] text-xs font-semibold text-[#0B1730] dark:text-white"
                >
                  <option value="Semua">Semua Kelas</option>
                  {ESURVEY_CLASSES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Filter Jenis Kelamin"
                  value={filterGender}
                  onChange={(e) => setFilterGender(e.target.value as 'Semua' | EsurveyGender)}
                  className="px-2.5 py-1.5 rounded-lg bg-[#F8FAFC] dark:bg-[#0B162C] border border-[#CBD5E1] dark:border-[#244073] text-xs font-semibold text-[#0B1730] dark:text-white"
                >
                  <option value="Semua">Semua Jenis Kelamin</option>
                  {ESURVEY_GENDERS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={() => void loadSurveyAnalytics()}
                disabled={loadingResponses || isOffline}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EEF2F9] dark:bg-[#132544] text-[#0B1730] dark:text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loadingResponses ? 'animate-spin' : ''}`} />
                Segarkan Data
              </button>

              <button
                type="button"
                onClick={handleExportCsv}
                disabled={filteredResponses.length === 0}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0B1936] dark:bg-[#2563EB] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5" />
                Ekspor CSV Lengkap
              </button>
            </div>
          </div>

          {analyticsError && (
            <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 p-4 text-xs text-rose-700 dark:text-rose-200">
              {analyticsError}
            </div>
          )}

          {loadingResponses ? (
            <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-10 text-center text-sm text-[#4A5B7C] dark:text-[#9CB0D4]">
              Memuat data responden e-survey dan statistik belajar dari Firestore...
            </div>
          ) : analysis.totalResponses === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-10 text-center space-y-3">
              <Users className="w-10 h-10 mx-auto text-[#9CB0D4]" />
              <div className="text-base font-bold text-[#0B1730] dark:text-white">
                Belum Ada Responden yang Cocok / Tersimpan di Cloud
              </div>
              <p className="text-xs sm:text-sm text-[#4A5B7C] dark:text-[#CBD8F0] max-w-lg mx-auto">
                Saat santri Pondok Pesantren Ar-Robbani Wanasaba mengisi form E-Survey, seluruh hasil lengkap beserta analisis korelasi statistik belajar FIMA Learning ID akan muncul otomatis di dasbor ini.
              </p>
            </div>
          ) : (
            <>
              {/* 1. KPI Summary Strip */}
              <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-1">
                  <div className="text-xs text-[#64748B] dark:text-[#9CB0D4]">Total Responden (N)</div>
                  <div className="text-2xl font-bold font-mono-num text-[#0B1730] dark:text-white">
                    {analysis.totalResponses} Santri
                  </div>
                  <div className="text-xs text-[#4A5B7C] dark:text-[#CBD8F0]">
                    {analysis.websiteStatsSummary.activeQuizTakersCount} aktif mengerjakan kuis web
                  </div>
                </div>

                <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-1">
                  <div className="text-xs text-[#64748B] dark:text-[#9CB0D4]">
                    Skor Rerata E-Survey (1–5)
                  </div>
                  <div className="text-2xl font-bold font-mono-num text-[#1D4ED8] dark:text-[#38BDF8]">
                    {analysis.overallSurveyStats.mean} / 5,00
                  </div>
                  <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    {analysis.overallSurveyStats.percentAchievement}% · Kategori{' '}
                    {analysis.overallSurveyStats.categoryLabel} (SD {analysis.overallSurveyStats.sd})
                  </div>
                </div>

                <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-1">
                  <div className="text-xs text-[#64748B] dark:text-[#9CB0D4]">
                    Rerata Nilai Kuis FIMA Website
                  </div>
                  <div className="text-2xl font-bold font-mono-num text-[#B45309] dark:text-[#FBBF24]">
                    {analysis.websiteStatsSummary.meanAvgScore}%
                  </div>
                  <div className="text-xs text-[#4A5B7C] dark:text-[#CBD8F0]">
                    Mtk {analysis.websiteStatsSummary.meanMathAvgScore}% · Fis{' '}
                    {analysis.websiteStatsSummary.meanPhysicsAvgScore}%
                  </div>
                </div>

                <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-1">
                  <div className="text-xs text-[#64748B] dark:text-[#9CB0D4]">
                    Rerata Aktivitas Belajar Liburan
                  </div>
                  <div className="text-2xl font-bold font-mono-num text-[#0B1730] dark:text-white">
                    {analysis.websiteStatsSummary.meanQuizzesCompleted} Kuis
                  </div>
                  <div className="text-xs text-[#4A5B7C] dark:text-[#CBD8F0]">
                    {analysis.websiteStatsSummary.meanSimulationsExplored} simulasi ·{' '}
                    {analysis.websiteStatsSummary.meanStudyMinutes} mnt ·{' '}
                    {analysis.websiteStatsSummary.meanXp} XP
                  </div>
                </div>
              </section>

              {/* 2. Automated Data-Driven Conclusions */}
              <section className="rounded-2xl bg-[#FFFDF7] dark:bg-[#0E1B33] border border-[#F59E0B]/40 dark:border-[#1E3A6E] p-6 space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-[#B45309] dark:text-[#FBBF24]">
                  <Sparkles className="w-4 h-4" />
                  <span>Temuan Utama &amp; Interpretasi Statistik Otomatis</span>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-[#1E293B] dark:text-[#E2E8F0] leading-relaxed">
                  {analysis.keyConclusions.map((c, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono-num font-bold text-[#1D4ED8] dark:text-[#38BDF8]">
                        0{idx + 1}.
                      </span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 3. Descriptive Statistics per 5 Dimensions */}
              <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-4">
                <div className="space-y-1">
                  <h3 className="text-base md:text-lg font-bold text-[#0B1730] dark:text-white">
                    Analisis Statistik Deskriptif 5 Dimensi Kemampuan
                  </h3>
                  <p className="text-xs text-[#64748B] dark:text-[#9CB0D4]">
                    Menampilkan rerata (Mean), simpangan baku (SD), median, rentang skor, persentase ketercapaian, dan proporsi respon Setuju/Sangat Setuju (skor 4–5).
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {analysis.dimensions.map((dim) => {
                    const totalVotes =
                      dim.likertDistribution[1] +
                      dim.likertDistribution[2] +
                      dim.likertDistribution[3] +
                      dim.likertDistribution[4] +
                      dim.likertDistribution[5];
                    return (
                      <div
                        key={dim.key}
                        className="rounded-xl bg-[#F8FAFC] dark:bg-[#0B162C] border border-[#DCE4F0] dark:border-[#1E335A] p-4 space-y-3"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-[11px] font-mono-num font-bold text-[#1D4ED8] dark:text-[#38BDF8]">
                              Aspek {dim.code}
                            </div>
                            <div className="text-sm font-bold text-[#0B1730] dark:text-white">
                              {dim.title}
                            </div>
                          </div>
                          <span className="font-mono-num text-base font-bold text-[#0B1730] dark:text-[#FBBF24]">
                            {dim.mean}
                          </span>
                        </div>

                        {/* Progress Bar */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-[11px] text-[#4A5B7C] dark:text-[#9CB0D4]">
                            <span>Ketercapaian: {dim.percentAchievement}%</span>
                            <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                              {dim.categoryLabel}
                            </span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-[#E2E8F0] dark:bg-[#1E335A] overflow-hidden">
                            <div
                              className="h-full bg-[#2563EB] dark:bg-[#38BDF8] rounded-full"
                              style={{ width: `${Math.min(100, dim.percentAchievement)}%` }}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-4 gap-1.5 text-[11px] font-mono-num text-[#334155] dark:text-[#CBD8F0]">
                          <div>
                            <span className="text-[#64748B] block text-[10px]">SD</span>
                            {dim.sd}
                          </div>
                          <div>
                            <span className="text-[#64748B] block text-[10px]">Med</span>
                            {dim.median}
                          </div>
                          <div>
                            <span className="text-[#64748B] block text-[10px]">Min–Max</span>
                            {dim.min}–{dim.max}
                          </div>
                          <div>
                            <span className="text-[#64748B] block text-[10px]">Setuju+SS</span>
                            {dim.agreePercent}%
                          </div>
                        </div>

                        {/* Likert 1..5 mini distribution */}
                        <div className="pt-1 border-t border-[#E2E8F0] dark:border-[#1E335A] flex items-center justify-between text-[10px] font-mono-num text-[#64748B] dark:text-[#9CB0D4]">
                          {([1, 2, 3, 4, 5] as const).map((lv) => (
                            <span key={lv}>
                              S{lv}:{dim.likertDistribution[lv]} (
                              {totalVotes > 0
                                ? Math.round((dim.likertDistribution[lv] / totalVotes) * 100)
                                : 0}
                              %)
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* 4. Demographic Comparison Tables (Class & Gender & Holiday Frequency) */}
              <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-6">
                <div className="space-y-1">
                  <h3 className="text-base md:text-lg font-bold text-[#0B1730] dark:text-white">
                    Perbandingan Berdasarkan Kelas, Jenis Kelamin &amp; Intensitas Belajar Liburan
                  </h3>
                  <p className="text-xs text-[#64748B] dark:text-[#9CB0D4]">
                    Menghubungkan rerata skor 5 aspek E-Survey dengan rerata nilai kuis aktual di website FIMA Learning ID per kelompok responden.
                  </p>
                </div>

                {[
                  { title: 'A. Distribusi & Capaian per Kelas', rows: analysis.byClass },
                  { title: 'B. Distribusi & Capaian per Jenis Kelamin', rows: analysis.byGender },
                  {
                    title: 'C. Distribusi Berdasarkan Lama Belajar Waktu Liburan',
                    rows: analysis.byHolidayFrequency,
                  },
                ].map((block) => (
                  <div key={block.title} className="space-y-2">
                    <div className="text-xs font-bold text-[#1D4ED8] dark:text-[#38BDF8]">
                      {block.title}
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="border-b border-[#DCE4F0] dark:border-[#1E335A] text-[#64748B] dark:text-[#9CB0D4]">
                            <th className="py-2 pr-3 font-semibold">Kelompok</th>
                            <th className="py-2 px-2 font-semibold">N (%)</th>
                            <th className="py-2 px-2 font-semibold">PK</th>
                            <th className="py-2 px-2 font-semibold">BK</th>
                            <th className="py-2 px-2 font-semibold">KR</th>
                            <th className="py-2 px-2 font-semibold">LN</th>
                            <th className="py-2 px-2 font-semibold">LS</th>
                            <th className="py-2 px-2 font-semibold">Rerata Survey</th>
                            <th className="py-2 pl-2 font-semibold">Nilai Kuis Web (Kuis)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#EBF0F7] dark:divide-[#182B4E]">
                          {block.rows.map((row) => (
                            <tr key={row.groupLabel} className="text-[#0B1730] dark:text-[#E2E8F0]">
                              <td className="py-2.5 pr-3 font-semibold">{row.groupLabel}</td>
                              <td className="py-2.5 px-2 font-mono-num">
                                {row.count} ({row.percentOfTotal}%)
                              </td>
                              <td className="py-2.5 px-2 font-mono-num">{row.dimensionMeans.pemahamanKonsep || '-'}</td>
                              <td className="py-2.5 px-2 font-mono-num">{row.dimensionMeans.berpikirKritis || '-'}</td>
                              <td className="py-2.5 px-2 font-mono-num">{row.dimensionMeans.berpikirKreatif || '-'}</td>
                              <td className="py-2.5 px-2 font-mono-num">{row.dimensionMeans.literasiNumerasi || '-'}</td>
                              <td className="py-2.5 px-2 font-mono-num">{row.dimensionMeans.literasiSains || '-'}</td>
                              <td className="py-2.5 px-2 font-mono-num font-bold text-[#1D4ED8] dark:text-[#38BDF8]">
                                {row.overallSurveyMean || '-'}
                              </td>
                              <td className="py-2.5 pl-2 font-mono-num">
                                {row.count > 0
                                  ? `${row.meanWebsiteAvgScore}% (${row.meanQuizzesCompleted} kuis)`
                                  : '-'}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </section>

              {/* 5. Correlation & Cohort Impact (Website Learning Stats vs Survey Dimensions) */}
              <section className="grid lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-4">
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-[#0B1730] dark:text-white flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-[#1D4ED8] dark:text-[#38BDF8]" />
                      <span>Korelasi Statistik Belajar Website FIMA vs Persepsi E-Survey (Pearson r)</span>
                    </h3>
                    <p className="text-xs text-[#64748B] dark:text-[#9CB0D4]">
                      Mengukur sejauh mana aktivitas belajar dan capaian nilai peserta didik pada website berkaitan dengan peningkatan 5 aspek kemampuan.
                    </p>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-[#DCE4F0] dark:border-[#1E335A] text-[#64748B] dark:text-[#9CB0D4]">
                          <th className="py-2 pr-3 font-semibold">Statistik Belajar Website</th>
                          <th className="py-2 px-2 font-semibold">Aspek E-Survey</th>
                          <th className="py-2 px-2 font-semibold">Koefisien r</th>
                          <th className="py-2 pl-2 font-semibold">Interpretasi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EBF0F7] dark:divide-[#182B4E]">
                        {analysis.correlations.map((c) => (
                          <tr key={c.id} className="text-[#0B1730] dark:text-[#E2E8F0]">
                            <td className="py-2.5 pr-3 font-medium">{c.metricLabel}</td>
                            <td className="py-2.5 px-2">{c.targetLabel}</td>
                            <td className="py-2.5 px-2 font-mono-num font-bold text-[#1D4ED8] dark:text-[#38BDF8]">
                              {c.r !== null ? c.r.toFixed(2) : '-'}
                            </td>
                            <td className="py-2.5 pl-2">
                              {c.strengthLabel}
                              {c.directionLabel !== '-' ? ` · ${c.directionLabel}` : ''}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Cohort Comparison: Active Learners vs Early Starters */}
                <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-4">
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-[#0B1730] dark:text-white flex items-center gap-2">
                      <Award className="w-4 h-4 text-[#D97706] dark:text-[#FBBF24]" />
                      <span>Dampak Keaktifan Belajar Website</span>
                    </h3>
                    <p className="text-xs text-[#64748B] dark:text-[#9CB0D4]">
                      Pemelajar Aktif (≥3 kuis atau ≥1 simulasi: <strong>{analysis.cohortImpact.activeLearnersCount}</strong> santri) vs Pemula (<strong>{analysis.cohortImpact.earlyStartersCount}</strong> santri).
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="rounded-xl bg-[#EEF4FF] dark:bg-[#102447] p-3">
                      <div className="text-[11px] text-[#1D4ED8] dark:text-[#93C5FD]">Kelompok Aktif</div>
                      <div className="font-mono-num font-bold text-base text-[#0B1730] dark:text-white">
                        {analysis.cohortImpact.activeSurveyMean}/5,00
                      </div>
                      <div className="text-[11px] text-[#4A5B7C] dark:text-[#CBD8F0]">
                        Nilai kuis web: {analysis.cohortImpact.activeQuizMean}%
                      </div>
                    </div>
                    <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#0B162C] border border-[#E2E8F0] dark:border-[#1E335A] p-3">
                      <div className="text-[11px] text-[#64748B] dark:text-[#9CB0D4]">Kelompok Pemula</div>
                      <div className="font-mono-num font-bold text-base text-[#0B1730] dark:text-white">
                        {analysis.cohortImpact.earlySurveyMean}/5,00
                      </div>
                      <div className="text-[11px] text-[#4A5B7C] dark:text-[#CBD8F0]">
                        Nilai kuis web: {analysis.cohortImpact.earlyQuizMean}%
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 pt-1">
                    {analysis.cohortImpact.dimensionComparison.map((row) => (
                      <div
                        key={row.key}
                        className="flex items-center justify-between text-xs border-b border-[#EBF0F7] dark:border-[#182B4E] pb-1.5"
                      >
                        <span className="font-medium text-[#0B1730] dark:text-[#E2E8F0]">
                          {row.title}
                        </span>
                        <span className="font-mono-num text-[#4A5B7C] dark:text-[#CBD8F0]">
                          Aktif {row.activeMean} vs {row.earlyMean}{' '}
                          {row.delta !== 0 && (
                            <strong
                              className={
                                row.delta > 0
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : 'text-amber-600 dark:text-amber-400'
                              }
                            >
                              ({row.delta > 0 ? `+${row.delta}` : row.delta})
                            </strong>
                          )}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* 6. Item-by-Item Expert-Validated Analysis Table */}
              <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-4">
                <div className="space-y-1">
                  <h3 className="text-base md:text-lg font-bold text-[#0B1730] dark:text-white flex items-center gap-2">
                    <BookOpenCheck className="w-4 h-4 text-[#1D4ED8] dark:text-[#38BDF8]" />
                    <span>Analisis Per Butir E-Survey Tervalidasi Ahli (PK-1 s.d. LS-3)</span>
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-[#DCE4F0] dark:border-[#1E335A] text-[#64748B] dark:text-[#9CB0D4]">
                        <th className="py-2 pr-2 font-semibold">Kode</th>
                        <th className="py-2 px-2 font-semibold">Pernyataan Butir</th>
                        <th className="py-2 px-2 font-semibold">Aiken V</th>
                        <th className="py-2 px-2 font-semibold">Mean</th>
                        <th className="py-2 px-2 font-semibold">SD</th>
                        <th className="py-2 pl-2 font-semibold">% Setuju (4–5)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EBF0F7] dark:divide-[#182B4E]">
                      {analysis.items.map((it) => (
                        <tr key={it.key} className="text-[#0B1730] dark:text-[#E2E8F0]">
                          <td className="py-2.5 pr-2 font-mono-num font-bold text-[#1D4ED8] dark:text-[#38BDF8]">
                            {it.code}
                          </td>
                          <td className="py-2.5 px-2 max-w-md">{it.statement}</td>
                          <td className="py-2.5 px-2 font-mono-num">{it.aikenV.toFixed(2)}</td>
                          <td className="py-2.5 px-2 font-mono-num font-bold">{it.mean}</td>
                          <td className="py-2.5 px-2 font-mono-num">{it.sd}</td>
                          <td className="py-2.5 pl-2 font-mono-num font-semibold text-emerald-700 dark:text-emerald-300">
                            {it.agreePercent}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 7. Qualitative Feedback & Individual Anonymous Respondent Log */}
              <section className="grid lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-3">
                  <h3 className="text-base font-bold text-[#0B1730] dark:text-white">
                    Kesan &amp; Saran Santri Waktu Liburan ({analysis.qualitativeFeedbacks.length})
                  </h3>
                  {analysis.qualitativeFeedbacks.length === 0 ? (
                    <p className="text-xs text-[#64748B] dark:text-[#9CB0D4]">
                      Belum ada catatan teks tambahan dari responden.
                    </p>
                  ) : (
                    <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                      {analysis.qualitativeFeedbacks.map((fb) => (
                        <div
                          key={fb.id}
                          className="rounded-xl bg-[#F8FAFC] dark:bg-[#0B162C] border border-[#E2E8F0] dark:border-[#1E335A] p-3 space-y-1 text-xs"
                        >
                          <div className="flex items-center justify-between text-[11px] font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
                            <span>
                              {fb.respondentClass} · {fb.gender}
                            </span>
                            <span className="font-mono-num">
                              Survey {fb.overallScore}/5 · Web {fb.avgScore}%
                            </span>
                          </div>
                          <p className="text-[#334155] dark:text-[#CBD8F0] leading-relaxed">
                            “{fb.feedback}”
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-3">
                  <h3 className="text-base font-bold text-[#0B1730] dark:text-white">
                    Log Responden Anonim &amp; Statistik Belajar Website
                  </h3>
                  <div className="overflow-x-auto max-h-80 overflow-y-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-[#DCE4F0] dark:border-[#1E335A] text-[#64748B] dark:text-[#9CB0D4]">
                          <th className="py-2 pr-2 font-semibold">Kelas / Gender</th>
                          <th className="py-2 px-2 font-semibold">Lama Liburan</th>
                          <th className="py-2 px-2 font-semibold">Survey</th>
                          <th className="py-2 px-2 font-semibold">Nilai Web</th>
                          <th className="py-2 px-2 font-semibold">Kuis / Sim</th>
                          <th className="py-2 pl-2 font-semibold">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EBF0F7] dark:divide-[#182B4E]">
                        {filteredResponses.map((r) => (
                          <tr key={r.id} className="text-[#0B1730] dark:text-[#E2E8F0]">
                            <td className="py-2 pr-2">
                              <div className="font-semibold">{r.respondentClass}</div>
                              <div className="text-[11px] text-[#64748B] dark:text-[#9CB0D4]">
                                {r.gender}
                              </div>
                            </td>
                            <td className="py-2 px-2">{r.holidayStudyFrequency}</td>
                            <td className="py-2 px-2 font-mono-num font-bold text-[#1D4ED8] dark:text-[#38BDF8]">
                              {r.overallScore}/5
                            </td>
                            <td className="py-2 px-2 font-mono-num">{r.learningStats.avgScore}%</td>
                            <td className="py-2 px-2 font-mono-num">
                              {r.learningStats.quizzesCompleted} kuis ·{' '}
                              {r.learningStats.simulationsExploredCount} sim
                            </td>
                            <td className="py-2 pl-2">
                              <button
                                type="button"
                                onClick={() => void handleDeleteResponse(r.id)}
                                disabled={deletingId === r.id}
                                aria-label="Hapus entri e-survey"
                                className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer disabled:opacity-50"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            </>
          )}
        </div>
      )}
    </div>
  );
};
