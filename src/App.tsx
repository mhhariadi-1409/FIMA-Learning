import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Clock,
  Cloud,
  CloudOff,
  Download,
  FlaskConical,
  HeartHandshake,
  LogIn,
  LogOut,
  Moon,
  RefreshCw,
  Search,
  Shield,
  Sun,
  Target,
  UserCheck,
  WifiOff,
} from 'lucide-react';
import { AccountAndReviewView } from './components/AccountAndReviewView';
import { AnalyticsReport } from './components/AnalyticsReport';
import { ComputerOfficeView } from './components/ComputerOfficeView';
import { DailyLifeRelationsView } from './components/DailyLifeRelationsView';
import { DonationZiswafView } from './components/DonationZiswafView';
import { EsurveyView } from './components/EsurveyView';
import { FimaLogo, SupportingLogosBar } from './components/FimaLogo';
import { GamificationView } from './components/GamificationView';
import {
  GlossaryDropdownView,
  GlossaryHeaderDropdown,
} from './components/GlossaryDropdownMenu';
import { GreetingCarouselBanner } from './components/GreetingCarouselBanner';
import { HomeAutoSlider } from './components/HomeAutoSlider';
import { LeftSidebarPanel } from './components/LeftSidebarPanel';
import { LoginPageView } from './components/LoginPageView';
import { LombokHeaderBackdrop } from './components/LombokHeaderBackdrop';
import { MathPhysicsSymbolsStrip } from './components/MathPhysicsSymbolsStrip';
import { MathText } from './components/MathText';
import { SantriMediaForumView } from './components/SantriMediaForumView';
import { ScientistCompassCard } from './components/ScientistCompassCard';
import { SimulationLab } from './components/SimulationLab';
import { StudyJoySection } from './components/StudyJoySection';
import { SuperadminPortalView } from './components/SuperadminPortalView';
import { TopicDetailAndQuiz } from './components/TopicDetailAndQuiz';
import { HeaderMathPhysicsBackdrop, TopicIcon } from './components/TopicIcon';
import { TopVisitorsCard } from './components/TopVisitorsCard';
import { VisitorNameModal } from './components/VisitorNameModal';
import { buildDiagnosticQuestions, LEARNING_TOPICS } from './data/curriculum';
import { GlossaryCategory } from './data/glossaryData';
import { TIERED_GUIDES } from './data/tieredGuides';
import { auth, googleProvider, testConnection } from './firebase';
import { useOnlineStatus, usePWAInstall } from './hooks/usePWAInstall';
import {
  clearLocalStudentState,
  DEFAULT_GREETING_BANNERS,
  ensureAndSyncStudentToCloud,
  fetchLeaderboardEntries,
  fetchVisitorCountryStats,
  fetchVisitorProfiles,
  generatePersonalizedRecommendations,
  getActiveQuickUid,
  getSavedVisitorName,
  loadLocalQuickRegistrations,
  loadLocalStudentState,
  loadLocalVisitorProfiles,
  loadLocalVisitorStats,
  loginExistingQuickAccount,
  loginWithParticipantCode,
  logoutQuickAccount,
  recordNamedVisitorVisit,
  recordQuizAttemptLocal,
  recordSimulationExploredLocal,
  recordVisitorPageStat,
  setActiveQuickUid,
  subscribeActiveGreetingBanners,
  updateDisplayNameEverywhere,
} from './services/learningEngine';
import {
  GreetingBannerItem,
  LeaderboardEntry,
  QuestionItem,
  QuizAttemptRecord,
  QuizMode,
  SimulationId,
  SmpGrade,
  StudentState,
  SubjectId,
  VisitorCountryStatRecord,
  VisitorPageKey,
  VisitorProfileRecord,
} from './types';

type ActiveTab =
  | 'beranda'
  | 'materi'
  | 'relasi'
  | 'simulasi'
  | 'analitik'
  | 'peringkat'
  | 'esurvey'
  | 'glosarium'
  | 'donasi'
  | 'komputer'
  | 'forum'
  | 'login'
  | 'pengguna'
  | 'superadmin';

const ROLE_SHORT_LABELS: Record<StudentState['role'], string> = {
  superadmin: 'Superadmin',
  guru: 'Guru',
  peserta_didik: 'Peserta Didik',
  pengguna: 'Pengguna',
};

const TOTAL_MODULES_COUNT = LEARNING_TOPICS.length;
const TOTAL_QUESTIONS_COUNT = LEARNING_TOPICS.reduce((sum, t) => sum + t.questions.length, 0);
const MATH_TOPICS = LEARNING_TOPICS.filter((t) => t.subject === 'matematika');
const MATH_MODULES_COUNT = MATH_TOPICS.length;
const MATH_QUESTIONS_COUNT = MATH_TOPICS.reduce((sum, t) => sum + t.questions.length, 0);
const PHYSICS_TOPICS = LEARNING_TOPICS.filter((t) => t.subject === 'fisika');
const PHYSICS_MODULES_COUNT = PHYSICS_TOPICS.length;
const PHYSICS_QUESTIONS_COUNT = PHYSICS_TOPICS.reduce((sum, t) => sum + t.questions.length, 0);

export default function App() {
  // Theme state (Dark / Light mode for night study comfort)
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('fima_theme_mode');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('fima_theme_mode', darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  // Connectivity & Offline Simulation state
  const browserOnline = useOnlineStatus();
  const [simulatedOffline, setSimulatedOffline] = useState(false);
  const isOffline = !browserOnline || simulatedOffline;

  // PWA Install hook
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  // Auth & Student State
  const [authReady, setAuthReady] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [studentState, setStudentState] = useState<StudentState>(() =>
    loadLocalStudentState('guest-local', 'Siswa FIMA')
  );
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncNotice, setSyncNotice] = useState<string | null>(null);
  const [isEditingName, setIsEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(studentState.displayName);

const VALID_INITIAL_TABS: readonly ActiveTab[] = [
  'beranda',
  'materi',
  'relasi',
  'simulasi',
  'analitik',
  'peringkat',
  'esurvey',
  'glosarium',
  'donasi',
  'komputer',
  'forum',
  'login',
  'pengguna',
  'superadmin',
];

const TAB_SEO_TITLES: Record<ActiveTab, string> = {
  beranda: 'FIMA Learning ID — Belajar Matematika SD–SMP & IPA Fisika Mandiri, Simulasi & Tryout TKA',
  materi: 'Materi Lengkap Matematika SD–SMP & IPA Fisika + Soal TKA — FIMA Learning ID',
  relasi: 'Relasi Matematika & Fisika dalam Kehidupan Nyata — FIMA Learning ID',
  simulasi: 'Simulasi Interaktif Fisika & Matematika SMP Offline — FIMA Learning ID',
  analitik: 'Laporan Analitik Kemajuan Belajar — FIMA Learning ID',
  peringkat: 'Papan Peringkat & Lencana Belajar — FIMA Learning ID',
  esurvey: 'E-Survey Pembelajaran FIMA Learning ID — Ponpes Ar-Robbani Wanasaba',
  glosarium: 'Glosarium Istilah Matematika & Fisika A–Z — FIMA Learning ID',
  donasi: 'Donasi Pendidikan Sukarela OVO / QRIS — FIMA Learning ID',
  komputer: 'Komputer Dasar, Office Word, Excel, PowerPoint & Mengetik 10 Jari — FIMA Learning ID',
  forum: 'Forum Foto & Video Terpisah Santriwan & Santriwati — FIMA Learning ID',
  login: 'Menu Login Peserta & Guru — FIMA Learning ID',
  pengguna: 'Profil Pengguna & Evaluasi Materi Guru — FIMA Learning ID',
  superadmin: 'Dasbor Kendali Superadmin — FIMA Learning ID',
};

function getInitialTabFromUrl(): ActiveTab {
  try {
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get('tab') as ActiveTab | null;
    if (tabParam && VALID_INITIAL_TABS.includes(tabParam)) {
      return tabParam;
    }
  } catch {
    // ignore URL errors
  }
  return 'beranda';
}

  // Navigation & Active Topic / Quiz / Simulation State
  const [activeTab, setActiveTab] = useState<ActiveTab>(() => getInitialTabFromUrl());
  const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectId>('all');
  const [gradeFilter, setGradeFilter] = useState<'all' | SmpGrade>('all');
  const [trackFilter, setTrackFilter] = useState<'all' | 'inti' | 'pengayaan'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [selectedQuizMode, setSelectedQuizMode] = useState<QuizMode | 'overview'>('overview');
  const [diagnosticQuestions, setDiagnosticQuestions] = useState<QuestionItem[] | null>(null);
  const [activeSimulation, setActiveSimulation] = useState<SimulationId>('parabola');
  const [glossaryCategory, setGlossaryCategory] = useState<GlossaryCategory | 'semua'>('semua');

  // Greeting Banners (Ucapan Selamat) & Left Sidebar (Visitor Stats + Named Visitor Top 5)
  const [greetingBanners, setGreetingBanners] = useState<GreetingBannerItem[]>(
    DEFAULT_GREETING_BANNERS
  );
  const [visitorStats, setVisitorStats] = useState<VisitorCountryStatRecord[]>(() =>
    loadLocalVisitorStats()
  );
  const [visitorProfiles, setVisitorProfiles] = useState<VisitorProfileRecord[]>(() =>
    loadLocalVisitorProfiles()
  );
  const [activeVisitorName, setActiveVisitorName] = useState<string>(() =>
    getSavedVisitorName()
  );
  const [showVisitorNameModal, setShowVisitorNameModal] = useState<boolean>(
    () => !getSavedVisitorName()
  );
  const [isSavingVisitorName, setIsSavingVisitorName] = useState(false);
  const [isLoadingVisitorStats, setIsLoadingVisitorStats] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Leaderboard state
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [isRefreshingBoard, setIsRefreshingBoard] = useState(false);

  const sessionSyncedUidRef = useRef<string | null>(null);
  const pendingProfileSyncRef = useRef(false);

  // Startup Firestore connectivity probe
  useEffect(() => {
    testConnection();
  }, []);

  // Firebase Auth + Quick-Registration session listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      setAuthReady(true);
      if (user) {
        const activeQuickUid = getActiveQuickUid();
        const quickLocal = activeQuickUid
          ? loadLocalStudentState(activeQuickUid, user.displayName || 'Siswa FIMA')
          : null;
        const guestLocal = loadLocalStudentState('guest-local', user.displayName || 'Siswa FIMA');
        const userLocal = loadLocalStudentState(user.uid, user.displayName || 'Siswa FIMA');

        const sourceLocal =
          quickLocal && quickLocal.attempts.length > 0
            ? quickLocal
            : guestLocal.attempts.length > 0
            ? guestLocal
            : null;

        if (sourceLocal && userLocal.attempts.length === 0) {
          const mergedLocal: StudentState = {
            ...sourceLocal,
            uid: user.uid,
            displayName: user.displayName || sourceLocal.displayName,
            email: user.email || '',
            isQuickRegistered: false,
          };
          clearLocalStudentState('guest-local');
          setStudentState(mergedLocal);
          setNameDraft(mergedLocal.displayName);
        } else {
          setStudentState(userLocal);
          setNameDraft(userLocal.displayName);
        }
      } else {
        sessionSyncedUidRef.current = null;
        const activeQuickUid = getActiveQuickUid();
        if (activeQuickUid) {
          const quickReg = loadLocalQuickRegistrations().find((r) => r.id === activeQuickUid);
          if (quickReg) {
            const loaded = loadLocalStudentState(activeQuickUid, quickReg.displayName);
            const hydrated: StudentState = {
              ...loaded,
              uid: quickReg.id,
              displayName: loaded.displayName || quickReg.displayName,
              role: quickReg.role,
              classLevel: loaded.classLevel || quickReg.classLevel,
              schoolOrInstitution: loaded.schoolOrInstitution || quickReg.schoolOrInstitution,
              isQuickRegistered: true,
            };
            setStudentState(hydrated);
            setNameDraft(hydrated.displayName);
            return;
          }
        }
        const guest = loadLocalStudentState('guest-local', 'Siswa FIMA');
        setStudentState(guest);
        setNameDraft(guest.displayName);
      }
    });
    return unsub;
  }, []);

  // Subscribe to Active Greeting Banners (Ucapan Selamat) for Home carousel
  useEffect(() => {
    const unsub = subscribeActiveGreetingBanners(!isOffline, setGreetingBanners);
    return () => unsub();
  }, [isOffline]);

  // Visitor Country, Page & Named Visitor (Top 5) Analytics
  const refreshVisitorStats = useCallback(async () => {
    setIsLoadingVisitorStats(true);
    try {
      const [countryList, profileList] = await Promise.all([
        fetchVisitorCountryStats(!isOffline),
        fetchVisitorProfiles(!isOffline),
      ]);
      setVisitorStats(countryList);
      setVisitorProfiles(profileList);
    } finally {
      setIsLoadingVisitorStats(false);
    }
  }, [isOffline]);

  useEffect(() => {
    let active = true;
    const track = async () => {
      if (activeTab === 'komputer') return;
    await recordVisitorPageStat(activeTab as VisitorPageKey, !isOffline);
      if (activeVisitorName) {
        await recordNamedVisitorVisit(
          activeVisitorName,
          activeTab as VisitorPageKey,
          !isOffline,
          false
        );
      }
      if (active) {
        await refreshVisitorStats();
      }
    };
    void track();
    return () => {
      active = false;
    };
  }, [activeTab, isOffline, activeVisitorName, refreshVisitorStats]);

  const handleSaveVisitorName = async (submittedName: string) => {
    setIsSavingVisitorName(true);
    try {
      setActiveVisitorName(submittedName);
      await recordNamedVisitorVisit(
        submittedName,
        activeTab as VisitorPageKey,
        !isOffline,
        true
      );
      await refreshVisitorStats();
      setShowVisitorNameModal(false);
      setSyncNotice(`Selamat datang, ${submittedName}! Kunjunganmu sudah tercatat di Statistik Pengunjung.`);
    } finally {
      setIsSavingVisitorName(false);
    }
  };

  // Load leaderboard (public non-PII collection so all devices & accounts see identical rankings)
  const refreshLeaderboard = useCallback(async () => {
    setIsRefreshingBoard(true);
    try {
      const entries = await fetchLeaderboardEntries(studentState, !isOffline);
      setLeaderboard(entries);
    } finally {
      setIsRefreshingBoard(false);
    }
  }, [studentState, isOffline]);

  // Cloud Auto-Sync Engine (always runs once per authenticated session + whenever new pending data arrives)
  const triggerSync = useCallback(
    async (showMessage = true) => {
      if (!currentUser || isOffline || isSyncing) return;
      if (studentState.uid !== currentUser.uid) return;
      setIsSyncing(true);
      try {
        const synced = await ensureAndSyncStudentToCloud(currentUser, studentState);
        sessionSyncedUidRef.current = currentUser.uid;
        pendingProfileSyncRef.current = false;
        setStudentState(synced);
        setNameDraft(synced.displayName);
        if (showMessage) {
          setSyncNotice('Data belajar & skor berhasil disinkronkan ke cloud.');
        }
      } catch (err) {
        console.error('Sinkronisasi gagal:', err);
        if (showMessage) {
          setSyncNotice('Sinkronisasi tertunda — data tetap aman di penyimpanan offline.');
        }
      } finally {
        setIsSyncing(false);
      }
    },
    [currentUser, isOffline, isSyncing, studentState]
  );

  useEffect(() => {
    if (!authReady || !currentUser || isOffline) return;
    if (studentState.uid !== currentUser.uid) return;
    const needsInitialSessionSync = sessionSyncedUidRef.current !== currentUser.uid;
    const hasPendingWrites =
      studentState.pendingSyncIds.length > 0 ||
      !studentState.lastSyncedAtIso ||
      pendingProfileSyncRef.current;
    if (needsInitialSessionSync || hasPendingWrites) {
      void triggerSync(studentState.pendingSyncIds.length > 0);
    }
  }, [
    authReady,
    currentUser,
    isOffline,
    studentState.uid,
    studentState.pendingSyncIds.length,
    studentState.lastSyncedAtIso,
    studentState.simulationsExplored.length,
    triggerSync,
  ]);

  // Clear sync toast automatically
  useEffect(() => {
    if (!syncNotice) return;
    const t = window.setTimeout(() => setSyncNotice(null), 4500);
    return () => window.clearTimeout(t);
  }, [syncNotice]);

  useEffect(() => {
    refreshLeaderboard();
  }, [refreshLeaderboard]);

  const handleSignInGoogle = async () => {
    if (isOffline) {
      setSyncNotice('Kamu sedang dalam mode offline. Hubungkan internet untuk masuk dengan Google.');
      return;
    }
    try {
      await signInWithPopup(auth, googleProvider);
      setSyncNotice('Berhasil masuk! Memulai sinkronisasi otomatis...');
    } catch (err: unknown) {
      console.error('Login dibatalkan atau gagal:', err);
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: string }).code)
          : '';
      if (code === 'auth/popup-blocked') {
        setSyncNotice('Jendela popup login diblokir browser. Izinkan popup lalu coba masuk kembali.');
      } else if (code === 'auth/unauthorized-domain') {
        setSyncNotice('Domain pratinjau belum terdaftar di Firebase Auth Authorized Domains.');
      } else {
        setSyncNotice('Login Google belum selesai. Kamu tetap bisa belajar penuh dalam mode lokal.');
      }
    }
  };

  const handleSignOut = async () => {
    sessionSyncedUidRef.current = null;
    setActiveQuickUid(null);
    await signOut(auth);
    setSyncNotice('Keluar dari akun cloud. Beralih ke penyimpanan lokal perangkat.');
  };

  const handleLoginWithCode = async (accessCode: string) => {
    if (isOffline) {
      throw new Error('Mode offline aktif. Hubungkan internet untuk masuk dengan Kode Login.');
    }
    const next = await loginWithParticipantCode(accessCode, studentState);
    setStudentState(next);
    setNameDraft(next.displayName);
    setSyncNotice(
      `Selamat datang, ${next.displayName} (${next.classLevel || 'Peserta Didik'} · ${
        next.schoolOrInstitution || '-'
      }).`
    );
  };

  const handleLoginExistingQuick = (regId: string) => {
    const next = loginExistingQuickAccount(regId);
    if (!next) return;
    setStudentState(next);
    setNameDraft(next.displayName);
    setSyncNotice(`Masuk kembali sebagai ${next.displayName} (${next.classLevel || 'Peserta Didik'}).`);
  };

  const handleLogoutQuick = () => {
    const guest = logoutQuickAccount();
    setStudentState(guest);
    setNameDraft(guest.displayName);
    setSyncNotice('Keluar dari sesi akun.');
  };

  const handleSaveStudentName = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = nameDraft.trim().slice(0, 80);
    if (!cleaned) return;
    setIsEditingName(false);
    try {
      const updated = await updateDisplayNameEverywhere(
        !isOffline ? currentUser : null,
        studentState,
        cleaned
      );
      setStudentState(updated);
      if (currentUser && !isOffline) {
        setSyncNotice('Nama tampilan berhasil diperbarui ke cloud.');
      }
    } catch (err) {
      console.error('Gagal menyimpan nama ke cloud:', err);
      setSyncNotice('Nama disimpan lokal; sinkronisasi cloud tertunda.');
    }
  };

  const handleStartTopicMode = (topicId: string, mode: QuizMode | 'overview') => {
    setDiagnosticQuestions(null);
    setSelectedTopicId(topicId);
    setSelectedQuizMode(mode);
    setActiveTab('materi');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartDiagnostic = () => {
    const diag = buildDiagnosticQuestions('all');
    setSelectedTopicId(null);
    setDiagnosticQuestions(diag);
    setSelectedQuizMode('asesmen');
    setActiveTab('materi');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSimulation = (simId: SimulationId) => {
    setSelectedTopicId(null);
    setDiagnosticQuestions(null);
    setActiveSimulation(simId);
    setActiveTab('simulasi');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExploreSimulation = useCallback((simId: SimulationId) => {
    setStudentState((prev) => {
      const { nextState } = recordSimulationExploredLocal(prev, simId);
      if (nextState !== prev) {
        pendingProfileSyncRef.current = true;
      }
      return nextState;
    });
  }, []);

  const handleCompleteAttempt = (
    payload: Omit<QuizAttemptRecord, 'id' | 'createdAtIso' | 'synced'>
  ) => {
    const result = recordQuizAttemptLocal(studentState, payload);
    setStudentState(result.nextState);
    if (isOffline || !currentUser) {
      setSyncNotice('Hasil disimpan di mode offline dan akan tersinkron otomatis saat online.');
    }
    return { newBadges: result.newBadges, attempt: result.attempt };
  };

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LEARNING_TOPICS.filter((topic) => {
      const matchSubject = subjectFilter === 'all' || topic.subject === subjectFilter;
      const matchGrade = gradeFilter === 'all' || topic.grade === gradeFilter;
      const isPengayaan = topic.curriculumTrack === 'pengayaan';
      const matchTrack =
        trackFilter === 'all' ||
        (trackFilter === 'inti' ? !isPengayaan : isPengayaan);
      const matchQuery =
        !q ||
        topic.title.toLowerCase().includes(q) ||
        topic.summary.toLowerCase().includes(q) ||
        topic.coreConcept.toLowerCase().includes(q) ||
        topic.grade.toLowerCase().includes(q) ||
        topic.gradeRange.toLowerCase().includes(q);
      return matchSubject && matchGrade && matchTrack && matchQuery;
    }).sort((a, b) => {
      if (a.subject !== b.subject) return a.subject === 'matematika' ? -1 : 1;
      return a.order - b.order;
    });
  }, [subjectFilter, gradeFilter, trackFilter, searchQuery]);

  const topRecommendations = useMemo(
    () => generatePersonalizedRecommendations(studentState).slice(0, 2),
    [studentState]
  );

  const selectedTopic = useMemo(
    () => LEARNING_TOPICS.find((t) => t.id === selectedTopicId) || null,
    [selectedTopicId]
  );

  // Sync browser tab <title> for SEO & clear page context
  useEffect(() => {
    if (selectedTopic) {
      document.title = `${selectedTopic.title} (${selectedTopic.gradeRange}) — FIMA Learning ID`;
    } else if (diagnosticQuestions) {
      document.title = 'Tryout Soal TKA SMP Matematika & Fisika — FIMA Learning ID';
    } else {
      document.title = TAB_SEO_TITLES[activeTab];
    }
  }, [activeTab, selectedTopic, diagnosticQuestions]);

  const masteredCount = useMemo(
    () =>
      Object.values(studentState.topicMastery).filter((m) => m.masteryPercent >= 80).length,
    [studentState.topicMastery]
  );

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'materi', label: 'Materi' },
    { id: 'relasi', label: 'Relasi Nyata' },
    { id: 'simulasi', label: 'Simulasi' },
    { id: 'komputer', label: 'Komputer' },
    { id: 'forum', label: 'Forum' },
    { id: 'analitik', label: 'Analitik' },
    { id: 'peringkat', label: 'Peringkat' },
    { id: 'esurvey', label: 'E-Survey' },
  ];

  const handleNavClick = (tab: ActiveTab) => {
    setActiveTab(tab);
    setSelectedTopicId(null);
    setDiagnosticQuestions(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDonation = () => {
    handleNavClick('donasi');
  };

  const handleOpenGlossary = (category: GlossaryCategory | 'semua' = 'semua') => {
    setGlossaryCategory(category);
    handleNavClick('glosarium');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FC] dark:bg-[#070F1E] text-[#0B1730] dark:text-[#E8EFFB] transition-colors duration-200">
      {/* ==================== TOP BAR WITH SCIENTIFIC HEADER BACKGROUND & ANIMATED ICONS ==================== */}
      <header className="sticky top-0 z-40 relative bg-[#060F24] border-b border-[#24447E] shadow-md">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {/* Animated Lombok Beach & Gunung Rinjani Panorama */}
          <LombokHeaderBackdrop />
          {/* Soft blend of scientific prism & parabola illustration */}
          <img
            src="/assets/aistudio/image_49027962.png"
            alt=""
            className="select-none absolute inset-0 w-full h-full object-cover object-center opacity-20 mix-blend-screen"
          />
          {/* Animated recognizable Matematika & Fisika icons */}
          <HeaderMathPhysicsBackdrop />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 min-h-[76px] py-2 flex items-center justify-between gap-2.5 xl:gap-5">
          {/* Left: Brand Emblem + Spaced Animated FIMA Learning ID & Tagline */}
          <button
            onClick={() => handleNavClick('beranda')}
            className="whitespace-nowrap shrink-0 cursor-pointer"
            aria-label="FIMA Learning ID Beranda"
          >
            <FimaLogo size="md" tone="light" animated />
          </button>

          {/* Middle: Nav Links + Glosarium Dropdown + Tryout TKA SMP */}
          <div className="flex items-center gap-2 xl:gap-3.5">
            <nav className="hidden md:flex items-center gap-2.5 xl:gap-3.5 text-xs xl:text-sm font-semibold text-[#DBEAFE]">
              {navItems.map((item) => {
                const isActive = activeTab === item.id && !selectedTopic && !diagnosticQuestions;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'border-[#38BDF8] text-white font-bold'
                        : 'border-transparent text-[#CBD8F0] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              <GlossaryHeaderDropdown
                isActive={activeTab === 'glosarium' && !selectedTopic && !diagnosticQuestions}
                activeCategory={glossaryCategory}
                onSelectCategory={handleOpenGlossary}
              />
            </nav>

            <button
              onClick={handleStartDiagnostic}
              className="px-3 xl:px-3.5 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#071124] text-xs font-bold transition-colors whitespace-nowrap shrink-0 shadow-sm cursor-pointer"
            >
              Tryout TKA SMP
            </button>
          </div>

          {/* Far Right: Supporting Logos */}
          <SupportingLogosBar variant="header" className="hidden lg:inline-flex" />
        </div>
      </header>

      {/* ==================== WORKSPACE UTILITY TOOLBAR (Below Header) ==================== */}
      <div className="bg-[#EEF2F9] dark:bg-[#091428] border-b border-[#DCE4F0] dark:border-[#182B4E]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Left: Connectivity & Auto-Sync status + Offline Mode Toggle */}
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex items-center gap-1.5 font-semibold ${
                isOffline
                  ? 'text-amber-700 dark:text-amber-300'
                  : 'text-emerald-700 dark:text-emerald-300'
              }`}
            >
              {isOffline ? <CloudOff className="w-3.5 h-3.5" /> : <Cloud className="w-3.5 h-3.5" />}
              {isOffline
                ? 'Mode Offline Aktif (Data Disimpan Lokal)'
                : isSyncing
                ? 'Menyinkronkan Data...'
                : studentState.pendingSyncIds.length > 0
                ? `${studentState.pendingSyncIds.length} Sesi Siap Sinkron`
                : 'Terhubung & Tersinkron Otomatis'}
            </span>

            <button
              onClick={() => setSimulatedOffline((v) => !v)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-[#0E1B33] border border-[#CBD5E1] dark:border-[#1E335A] text-[#354B73] dark:text-[#CBD8F0] hover:border-[#132D5E] transition-colors whitespace-nowrap cursor-pointer"
            >
              <WifiOff className="w-3 h-3" />
              {simulatedOffline ? 'Matikan Simulasi Offline' : 'Uji Mode Offline'}
            </button>

            {currentUser && !isOffline && studentState.pendingSyncIds.length > 0 && (
              <button
                onClick={() => triggerSync(true)}
                disabled={isSyncing}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0B1936] dark:bg-[#2563EB] text-white font-medium cursor-pointer"
              >
                <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin' : ''}`} />
                Sinkronkan Sekarang
              </button>
            )}
          </div>

          {/* Right: Student Name / Auth, PWA Install, Dark Mode Toggle */}
          <div className="flex flex-wrap items-center gap-2.5">
            {isEditingName ? (
              <form onSubmit={handleSaveStudentName} className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={nameDraft}
                  onChange={(e) => setNameDraft(e.target.value)}
                  maxLength={40}
                  aria-label="Nama siswa"
                  className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#0E1B33] border border-[#CBD5E1] dark:border-[#1E335A] text-xs text-[#0B1730] dark:text-white w-36"
                />
                <button
                  type="submit"
                  className="px-2.5 py-1 rounded-lg bg-[#0B1936] text-white font-semibold cursor-pointer"
                >
                  Simpan
                </button>
              </form>
            ) : (
              <button
                onClick={() => {
                  setNameDraft(studentState.displayName);
                  setIsEditingName(true);
                }}
                className="text-[#354B73] dark:text-[#CBD8F0] hover:underline font-medium cursor-pointer"
                title="Klik untuk ubah nama tampilan"
              >
                {ROLE_SHORT_LABELS[studentState.role]}:{' '}
                <strong className="text-[#0B1730] dark:text-white">{studentState.displayName}</strong>
                {studentState.classLevel ? ` (${studentState.classLevel})` : ''}
              </button>
            )}

            <button
              onClick={() => handleNavClick('pengguna')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                activeTab === 'pengguna' && !selectedTopic && !diagnosticQuestions
                  ? 'bg-[#0B1936] dark:bg-[#2563EB] border-[#0B1936] dark:border-[#2563EB] text-white'
                  : 'bg-white dark:bg-[#132544] border-[#CBD5E1] dark:border-[#244073] text-[#0B1730] dark:text-[#93C5FD] hover:border-[#1D4ED8]'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              Pengguna Lainnya
            </button>

            <button
              onClick={() => handleNavClick('superadmin')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                activeTab === 'superadmin' && !selectedTopic && !diagnosticQuestions
                  ? 'bg-[#0B1936] dark:bg-[#2563EB] border-[#0B1936] dark:border-[#2563EB] text-white'
                  : 'bg-white dark:bg-[#132544] border-[#CBD5E1] dark:border-[#244073] text-[#0B1730] dark:text-[#FBBF24] hover:border-[#F59E0B]'
              }`}
            >
              <Shield className="w-3.5 h-3.5 text-[#B45309] dark:text-[#FBBF24]" />
              Superadmin
            </button>

            <span aria-hidden="true" className="text-[#CBD5E1] dark:text-[#1E335A]">|</span>

            <button
              onClick={() => handleNavClick('login')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                activeTab === 'login' && !selectedTopic && !diagnosticQuestions
                  ? 'bg-[#0B1936] dark:bg-[#2563EB] border-[#0B1936] dark:border-[#2563EB] text-white'
                  : 'bg-white dark:bg-[#132544] border-[#CBD5E1] dark:border-[#244073] text-[#1D4ED8] dark:text-[#38BDF8] hover:border-[#1D4ED8]'
              }`}
            >
              <LogIn className="w-3.5 h-3.5" />
              {currentUser || studentState.isQuickRegistered ? 'Menu Login' : 'Masuk Akun'}
            </button>

            {(currentUser || studentState.isQuickRegistered) && (
              <button
                onClick={currentUser ? handleSignOut : handleLogoutQuick}
                className="inline-flex items-center gap-1 text-[#354B73] dark:text-[#9CB0D4] hover:text-[#0B1730] dark:hover:text-white font-medium whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Keluar
              </button>
            )}

            {!isInstalled && isInstallable && (
              <button
                onClick={install}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#132D5E] text-white font-medium whitespace-nowrap cursor-pointer"
              >
                <Download className="w-3 h-3" />
                Pasang Aplikasi
              </button>
            )}

            {!isInstalled && isIOS && !isInstallable && (
              <button
                onClick={() => setShowIOSGuide(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#CBD5E1] dark:border-[#1E335A] font-medium whitespace-nowrap cursor-pointer"
              >
                <Download className="w-3 h-3" />
                Pasang di iOS
              </button>
            )}

            <button
              onClick={() => handleNavClick('esurvey')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                activeTab === 'esurvey' && !selectedTopic && !diagnosticQuestions
                  ? 'bg-[#0B1936] dark:bg-[#2563EB] border-[#0B1936] dark:border-[#2563EB] text-white'
                  : 'bg-white dark:bg-[#132544] border-[#CBD5E1] dark:border-[#244073] text-[#0B1730] dark:text-[#93C5FD] hover:border-[#1D4ED8]'
              }`}
            >
              <ClipboardList className="w-3.5 h-3.5" />
              E-Survey Santri
            </button>

            <button
              onClick={() => handleNavClick('donasi')}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                activeTab === 'donasi' && !selectedTopic && !diagnosticQuestions
                  ? 'bg-[#F59E0B] border-[#D97706] text-[#071124]'
                  : 'bg-white dark:bg-[#132544] border-[#CBD5E1] dark:border-[#244073] text-[#0B1730] dark:text-[#FDE68A] hover:border-[#F59E0B]'
              }`}
            >
              <HeartHandshake className="w-3.5 h-3.5 text-[#D97706] dark:text-[#FBBF24]" />
              Donasi
            </button>

            <button
              onClick={() => setDarkMode((d) => !d)}
              aria-label={darkMode ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white dark:bg-[#132544] border border-[#CBD5E1] dark:border-[#244073] text-[#0B1730] dark:text-[#FBBF24] font-semibold whitespace-nowrap cursor-pointer"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              {darkMode ? 'Mode Terang' : 'Mode Gelap'}
            </button>
          </div>
        </div>

        {/* Mobile Bottom-Compact Nav Row */}
        <div className="md:hidden px-4 py-2 border-t border-[#DCE4F0] dark:border-[#182B4E] flex items-center justify-between gap-2 overflow-x-auto">
          {navItems.map((item) => {
            const isActive = activeTab === item.id && !selectedTopic && !diagnosticQuestions;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                    : 'text-[#354B73] dark:text-[#9CB0D4]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            onClick={() => handleOpenGlossary('semua')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'glosarium' && !selectedTopic && !diagnosticQuestions
                ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                : 'text-[#354B73] dark:text-[#9CB0D4]'
            }`}
          >
            Glosarium
          </button>
          <button
            onClick={() => handleNavClick('login')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'login' && !selectedTopic && !diagnosticQuestions
                ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                : 'text-[#1D4ED8] dark:text-[#38BDF8]'
            }`}
          >
            Login
          </button>
          <button
            onClick={() => handleNavClick('pengguna')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'pengguna' && !selectedTopic && !diagnosticQuestions
                ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                : 'text-[#354B73] dark:text-[#9CB0D4]'
            }`}
          >
            Pengguna Lainnya
          </button>
          <button
            onClick={() => handleNavClick('superadmin')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'superadmin' && !selectedTopic && !diagnosticQuestions
                ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                : 'text-[#B45309] dark:text-[#FBBF24]'
            }`}
          >
            Superadmin
          </button>
          <button
            onClick={() => handleNavClick('donasi')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'donasi' && !selectedTopic && !diagnosticQuestions
                ? 'bg-[#F59E0B] text-[#071124]'
                : 'text-[#B45309] dark:text-[#FBBF24]'
            }`}
          >
            Donasi
          </button>
        </div>
      </div>

      {/* Sync Toast Notice */}
      {syncNotice && (
        <div className="fixed bottom-4 right-4 z-50 max-w-sm rounded-xl bg-[#0B1936] dark:bg-[#132D5E] text-white border border-[#2D5194] px-4 py-3 text-xs font-medium shadow-lg flex items-center gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
          <span>{syncNotice}</span>
        </div>
      )}

      {/* iOS Install Modal */}
      {showIOSGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-4">
            <h3 className="text-lg font-bold text-[#0B1730] dark:text-white">
              Pasang FIMA Learning ID di iPhone / iPad
            </h3>
            <p className="text-sm text-[#4A5B7C] dark:text-[#CBD8F0] leading-relaxed">
              1. Ketuk tombol <strong>Bagikan (Share)</strong> di bilah Safari.<br />
              2. Gulir ke bawah lalu pilih <strong>Tambah ke Layar Utama (Add to Home Screen)</strong> agar bisa dibuka offline kapan saja.
            </p>
            <button
              onClick={() => setShowIOSGuide(false)}
              className="w-full py-2.5 rounded-xl bg-[#0B1936] text-white text-sm font-semibold cursor-pointer"
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      {/* Welcome Visitor Name Modal (Auto-opens once when no visitor name is saved) */}
      <VisitorNameModal
        isOpen={showVisitorNameModal}
        initialName={
          activeVisitorName ||
          (studentState.displayName && studentState.displayName !== 'Siswa FIMA'
            ? studentState.displayName
            : '')
        }
        canDismiss={Boolean(activeVisitorName)}
        isSaving={isSavingVisitorName}
        onSubmitName={handleSaveVisitorName}
        onClose={() => setShowVisitorNameModal(false)}
      />

      {/* ==================== MAIN CONTENT WITH LEFT SIDEBAR MENU ==================== */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 md:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[276px_minmax(0,1fr)] gap-5 items-start">
          {/* Left Sidebar Menu: Jadwal Shalat Indonesia & Statistik Pengunjung Negara */}
          <aside className="space-y-3 lg:sticky lg:top-24">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen((o) => !o)}
              className="lg:hidden w-full flex items-center justify-between gap-2 px-4 py-3 rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] text-xs font-bold text-[#0B1730] dark:text-white cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#1D4ED8] dark:text-[#38BDF8]" />
                Menu Sisi Kiri · Jadwal Shalat &amp; Statistik Negara
              </span>
              {mobileSidebarOpen ? (
                <ChevronUp className="w-4 h-4 text-[#64748B]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#64748B]" />
              )}
            </button>

            <div className={mobileSidebarOpen ? 'block' : 'hidden lg:block'}>
              <LeftSidebarPanel
                isOffline={isOffline}
                visitorStats={visitorStats}
                visitorProfiles={visitorProfiles}
                activeVisitorName={activeVisitorName}
                isLoadingStats={isLoadingVisitorStats}
                onRefreshStats={() => void refreshVisitorStats()}
                onEditVisitorName={() => setShowVisitorNameModal(true)}
              />
            </div>
          </aside>

          {/* Primary Content Column */}
          <div className="min-w-0">
            {/* Topic Detail / Quiz / Diagnostic View takes priority when active */}
            {(selectedTopic || diagnosticQuestions) ? (
              <TopicDetailAndQuiz
                topic={selectedTopic}
                diagnosticQuestions={diagnosticQuestions}
                initialMode={selectedQuizMode}
                mastery={selectedTopic ? studentState.topicMastery[selectedTopic.id] : undefined}
                isOffline={isOffline}
                userRole={studentState.role}
                onBack={() => {
                  setSelectedTopicId(null);
                  setDiagnosticQuestions(null);
                }}
                onSelectTopic={(id) => handleStartTopicMode(id, 'overview')}
                onOpenSimulation={handleOpenSimulation}
                onOpenAccountReview={() => handleNavClick('pengguna')}
                onCompleteAttempt={handleCompleteAttempt}
              />
            ) : activeTab === 'beranda' ? (
              <div className="space-y-10">
                {/* Sliding Greeting Image Banner (Ucapan Selamat dikelola Superadmin) */}
                <GreetingCarouselBanner
                  banners={greetingBanners}
                  onStartLearning={() => handleNavClick('materi')}
                />

                {/* Compact Hero Strip + Full-Width Scientist Showcase */}
                <section className="space-y-5">
                  <div className="rounded-2xl bg-[#0B1936] text-white border border-[#1E3A6E] px-5 py-4 sm:px-6 sm:py-5 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
                    <div className="space-y-1.5 min-w-0">
                      <div className="text-[11px] font-medium text-[#93C5FD]">
                        Buku Kurikulum Merdeka · Kemendikdasmen · Panduan Belajar Mandiri Liburan Santri
                      </div>
                      <h1 className="text-lg sm:text-xl md:text-2xl font-extrabold leading-snug text-balance">
                        Belajar Mandiri Matematika &amp; IPA Fisika SMP yang Runtut &amp; Menyenangkan.
                      </h1>
                      <p className="text-xs sm:text-[13px] text-[#CBD8F0] leading-relaxed max-w-3xl">
                        Disusun urut sesuai buku resmi Kemendikdasmen dalam 3 Level Bertahap (Sangat Mudah → Sedang → Tinggi) dengan bahasa sehari-hari ramah santri di desa — mulai dari jembatan Matematika SD (15 soal bertingkat) hingga Kelas 7, 8, dan 9.
                      </p>
                    </div>

                    <div className="flex flex-col items-start xl:items-end gap-2 shrink-0">
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => handleNavClick('materi')}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#071124] font-bold text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          Pelajari Bab Berurutan
                        </button>
                        <button
                          onClick={handleStartDiagnostic}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Target className="w-3.5 h-3.5" />
                          Tryout Soal TKA
                        </button>
                        <button
                          onClick={() => handleOpenSimulation('projectile')}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#173263] hover:bg-[#1E4080] text-white border border-[#2D5194] font-semibold text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <FlaskConical className="w-3.5 h-3.5" />
                          Simulasi Konsep
                        </button>
                      </div>

                      <div className="text-[11px] text-[#9CB0D4]">
                        {TOTAL_MODULES_COUNT} Modul Lengkap <span className="mx-1.5" aria-hidden="true">·</span> {TOTAL_QUESTIONS_COUNT} Video Pembahasan Soal <span className="mx-1.5" aria-hidden="true">·</span> Paket TKA &amp; Offline
                      </div>
                    </div>
                  </div>

                  {/* Full-Width Profil & Inspirasi Ilmuwan */}
                  <ScientistCompassCard
                    onOpenTopic={(topicId) => handleStartTopicMode(topicId, 'overview')}
                  />
                </section>

            {/* Huruf & Simbol Matematika dan Fisika (menggantikan area logo bergerak pada Beranda) */}
            <MathPhysicsSymbolsStrip
              onOpenGlossary={() => handleOpenGlossary('semua')}
              onOpenTopic={(topicId) => handleStartTopicMode(topicId, 'overview')}
            />

            {/* Auto-Sliding Showcase: Motivasi Belajar & Donasi OVO */}
            <HomeAutoSlider
              onOpenDonation={handleOpenDonation}
              onStartLearning={() => handleNavClick('materi')}
            />

            {/* Tips Belajar Matematika & Fisika agar Mudah & Menyenangkan */}
            <StudyJoySection onStartLearning={() => handleNavClick('materi')} />

            {/* Full-Width 4-Column KPI Strip */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-1">
                <div className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">Level & Poin Belajar</div>
                <div className="text-2xl font-bold font-mono-num text-[#0B1730] dark:text-white">
                  Lv.{studentState.level} · {studentState.xp} XP
                </div>
                <div className="text-xs text-[#64748B] dark:text-[#7E96BF]">
                  Streak {studentState.streakDays} hari aktif
                </div>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-1">
                <div className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">Rata-rata Nilai Kuis</div>
                <div className="text-2xl font-bold font-mono-num text-[#132D5E] dark:text-[#38BDF8]">
                  {studentState.avgScore}%
                </div>
                <div className="text-xs text-[#64748B] dark:text-[#7E96BF]">
                  {studentState.quizzesCompleted} sesi diselesaikan
                </div>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-1">
                <div className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">Topik Mahir (≥ 80%)</div>
                <div className="text-2xl font-bold font-mono-num text-[#0B1730] dark:text-white">
                  {masteredCount} / {LEARNING_TOPICS.length}
                </div>
                <div className="text-xs text-[#64748B] dark:text-[#7E96BF]">
                  Matematika & Fisika
                </div>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-1">
                <div className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">Lencana Pencapaian</div>
                <div className="text-2xl font-bold font-mono-num text-[#B45309] dark:text-[#FBBF24]">
                  {studentState.earnedBadges.length} / 8
                </div>
                <button
                  onClick={() => handleNavClick('peringkat')}
                  className="text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8] hover:underline cursor-pointer"
                >
                  Lihat Papan Peringkat →
                </button>
              </div>
            </section>

            {/* 5 Besar Pengunjung (Harian, Mingguan, Bulanan, Sepanjang Masa) */}
            <TopVisitorsCard
              visitorProfiles={visitorProfiles}
              activeVisitorName={activeVisitorName}
              onEditVisitorName={() => setShowVisitorNameModal(true)}
            />

            {/* Two Subject Pillars (Matematika & Fisika) */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="text-xl md:text-2xl font-bold text-[#0B1730] dark:text-white">
                    Pilih Mata Pelajaran
                  </h2>
                  <p className="text-sm text-[#4A5B7C] dark:text-[#9CB0D4]">
                    Setiap modul mencakup konsep dasar, rumus inti, tips pengerjaan, soal latihan, kuis, dan keterkaitan materi lanjutan.
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Matematika Card */}
                <div className="rounded-2xl overflow-hidden bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] flex flex-col">
                  <div className="relative h-52 bg-gradient-to-br from-[#0F2347] to-[#071124]">
                    <img
                      src="/src/assets/images/subject_matematika_1797209649156.jpg"
                      alt="Ilustrasi bidang Matematika geometri dan aljabar"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071124]/90 via-[#071124]/30 to-transparent flex items-end p-6">
                      <div className="text-white">
                        <div className="text-xs text-[#93C5FD]">
                          {MATH_MODULES_COUNT} Modul (Pengantar SD + Kelas VII–IX) · {MATH_QUESTIONS_COUNT} Soal & Latihan TKA
                        </div>
                        <h3 className="text-2xl font-bold">Matematika (Prasyarat SD & SMP)</h3>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <p className="text-sm text-[#354B73] dark:text-[#CBD8F0] leading-relaxed">
                      <strong>Pengantar SD (15 Soal Bertingkat)</strong> lalu urut sesuai Buku Kemendikdasmen: <strong>Kelas 7</strong> (Bilangan Bulat, Rasional, Rasio, Bentuk Aljabar, Kesebangunan, Data dan Diagram) · <strong>Kelas 8</strong> (Bilangan Berpangkat, Teorema Pythagoras, PLSV &amp; PtLSV, Relasi dan Fungsi, Persamaan Garis Lurus, Statistika) · <strong>Kelas 9</strong> (SPLDV, Bangun Ruang, Transformasi Geometri dan Kekongruenan, Peluang dan Pemilihan Sampel).
                    </p>
                    <button
                      onClick={() => {
                        setSubjectFilter('matematika');
                        setGradeFilter('all');
                        setTrackFilter('inti');
                        handleNavClick('materi');
                      }}
                      className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#0B1936] hover:bg-[#132D5E] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <span>Buka Modul Matematika</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Fisika Card */}
                <div className="rounded-2xl overflow-hidden bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] flex flex-col">
                  <div className="relative h-52 bg-gradient-to-br from-[#0F2347] to-[#071124]">
                    <img
                      src="/src/assets/images/subject_fisika_1797209649359.jpg"
                      alt="Ilustrasi bidang Fisika gerak parabola gelombang dan mekanika"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071124]/90 via-[#071124]/30 to-transparent flex items-end p-6">
                      <div className="text-white">
                        <div className="text-xs text-[#FDE68A]">
                          10 Bab Bermuatan Fisika + 4 Pengayaan · {PHYSICS_QUESTIONS_COUNT} Soal &amp; Latihan TKA
                        </div>
                        <h3 className="text-2xl font-bold">IPA Sub Fisika SMP</h3>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <p className="text-sm text-[#354B73] dark:text-[#CBD8F0] leading-relaxed">
                      Urut sesuai Buku IPA Kemendikdasmen: <strong>Kelas 7</strong> (Bab 1 Sains &amp; Pengukuran, Bab 2 Zat &amp; Massa Jenis, Bab 3 Suhu, Kalor &amp; Pemuaian, Bab 4 Gerak &amp; Gaya, Bab 7 Bumi &amp; Tata Surya) · <strong>Kelas 8</strong> (Bab 3 Usaha, Energi &amp; Pesawat Sederhana, Bab 4 Getaran, Gelombang &amp; Cahaya, Bab 6 Struktur Bumi, Lempeng Tektonik &amp; Gempa) · <strong>Kelas 9</strong> (Bab 3 Tekanan, Bab 4 Listrik, Magnet &amp; Sumber Energi Alternatif).
                    </p>
                    <button
                      onClick={() => {
                        setSubjectFilter('fisika');
                        setGradeFilter('all');
                        setTrackFilter('inti');
                        handleNavClick('materi');
                      }}
                      className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#0B1936] hover:bg-[#132D5E] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <span>Buka Bab IPA Fisika SMP</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Peta Urutan Belajar Mandiri Liburan Santri — Kurikulum Merdeka Kemendikdasmen */}
            <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#EBF0F7] dark:border-[#1A2D4F] pb-4">
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
                    Kurikulum Merdeka · Kementerian Pendidikan Dasar dan Menengah
                  </div>
                  <h2 className="text-xl font-bold text-[#0B1730] dark:text-white">
                    Peta Urutan Bab Belajar Mandiri Liburan Santri
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4A5B7C] dark:text-[#9CB0D4]">
                    Klik langsung bab yang ingin dipelajari secara runut dari Pengantar SD hingga Kelas 9.
                  </p>
                </div>
                <button
                  onClick={() => handleStartTopicMode('mtk-sd-0-dasar', 'latihan')}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#071124] text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Mulai Latihan SD → SMP (15 Soal)
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                {(
                  [
                    { subject: 'matematika' as const, heading: '1. Daftar Bab Matematika SMP', accent: 'text-[#1D4ED8] dark:text-[#38BDF8]' },
                    { subject: 'fisika' as const, heading: '2. Daftar Bab IPA Bermuatan Fisika', accent: 'text-[#B45309] dark:text-[#FBBF24]' },
                  ]
                ).map((col) => (
                  <div key={col.subject} className="space-y-3">
                    <h3 className={`text-sm font-bold ${col.accent}`}>{col.heading}</h3>
                    {(['Kelas VII', 'Kelas VIII', 'Kelas IX'] as const).map((grade) => {
                      const items = LEARNING_TOPICS.filter(
                        (t) =>
                          t.subject === col.subject &&
                          t.grade === grade &&
                          t.curriculumTrack === 'kurikulum_merdeka'
                      ).sort((a, b) => a.order - b.order);
                      return (
                        <div
                          key={grade}
                          className="rounded-xl bg-[#F7F9FD] dark:bg-[#091428] border border-[#E2E8F2] dark:border-[#1B3057] p-3.5 space-y-2"
                        >
                          <div className="text-xs font-bold text-[#0B1730] dark:text-white">
                            {grade === 'Kelas VII' ? 'Kelas 7' : grade === 'Kelas VIII' ? 'Kelas 8' : 'Kelas 9'}
                          </div>
                          <ol className="space-y-1.5">
                            {items.map((item) => {
                              const masteryPct = studentState.topicMastery[item.id]?.masteryPercent;
                              return (
                                <li key={item.id}>
                                  <button
                                    onClick={() => handleStartTopicMode(item.id, 'overview')}
                                    className="w-full text-left flex items-center justify-between gap-2 text-xs text-[#2E4266] dark:text-[#CBD8F0] hover:text-[#1D4ED8] dark:hover:text-[#38BDF8] transition-colors cursor-pointer"
                                  >
                                    <span className="truncate">{item.title}</span>
                                    <span className="text-[11px] font-mono-num text-[#64748B] dark:text-[#7E96BF] shrink-0">
                                      {masteryPct != null ? `${masteryPct}%` : 'Buka →'}
                                    </span>
                                  </button>
                                </li>
                              );
                            })}
                          </ol>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </section>

            {/* Personalized Recommendations Preview */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-[#1D4ED8] dark:text-[#38BDF8]" />
                  <h2 className="text-xl font-bold text-[#0B1730] dark:text-white">
                    Rekomendasi Belajar Personal untukmu
                  </h2>
                </div>
                <button
                  onClick={() => handleNavClick('analitik')}
                  className="text-sm font-semibold text-[#1D4ED8] dark:text-[#38BDF8] hover:underline cursor-pointer"
                >
                  Lihat Analitik Lengkap →
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {topRecommendations.map((rec) => (
                  <div
                    key={rec.topicId}
                    className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start gap-3">
                        <TopicIcon topicId={rec.topicId} subject={rec.subject} size="sm" />
                        <div className="min-w-0">
                          <div className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
                            {rec.subject === 'matematika' ? 'Matematika' : 'Fisika'} · Fokus:{' '}
                            <MathText text={rec.focusConcept} />
                          </div>
                          <h3 className="text-lg font-bold text-[#0B1730] dark:text-white">
                            {rec.title}
                          </h3>
                        </div>
                      </div>
                      <p className="text-sm text-[#4A5B7C] dark:text-[#CBD8F0] leading-relaxed">
                        <MathText text={rec.reason} />
                      </p>
                    </div>
                    <div>
                      <button
                        onClick={() => handleStartTopicMode(rec.topicId, rec.recommendedMode)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#071124] text-xs font-bold transition-colors cursor-pointer"
                      >
                        Lanjutkan Belajar ({rec.recommendedMode})
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Voluntary Donation (OVO) Banner */}
            <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="space-y-1.5 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#B45309] dark:text-[#FBBF24]">
                  <HeartHandshake className="w-4 h-4" />
                  <span>Dukungan Sukarela FIMA Learning ID · Akun OVO &amp; QRIS</span>
                </div>
                <h2 className="text-lg font-bold text-[#0B1730] dark:text-white">
                  Donasi Pendidikan Sukarela untuk Belajar Gratis
                </h2>
                <p className="text-sm text-[#4A5B7C] dark:text-[#CBD8F0] leading-relaxed">
                  Kontribusi bersifat 100% sukarela untuk menjaga materi, video pembahasan, dan simulasi tetap gratis bagi seluruh pelajar. Mendukung scan maupun upload QR Code OVO / QRIS.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  onClick={handleOpenDonation}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B1936] hover:bg-[#152E61] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white text-sm font-semibold whitespace-nowrap cursor-pointer"
                >
                  <HeartHandshake className="w-4 h-4 text-[#FBBF24]" />
                  Buka Menu Donasi OVO
                </button>
              </div>
            </section>
          </div>
        ) : activeTab === 'materi' ? (
          <div className="space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#1D4ED8] dark:text-[#38BDF8]">
                  Buku Kurikulum Merdeka · Kemendikdasmen · 3 Level Bertahap Ramah Santri di Desa (Sangat Mudah → Sedang → Tinggi)
                </p>
                <h1 className="text-2xl md:text-3xl font-bold text-[#0B1730] dark:text-white">
                  Materi Runut, Latihan Bertingkat &amp; Soal TKA
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari bab atau rumus..."
                    aria-label="Cari materi"
                    className="pl-9 pr-4 py-2 rounded-xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] text-sm text-[#0B1730] dark:text-white w-52 focus:outline-none focus:border-[#132D5E] dark:focus:border-[#38BDF8]"
                  />
                </div>

                <div className="flex items-center gap-1 p-1 rounded-xl bg-[#E8EEF7] dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A]">
                  {(['all', 'matematika', 'fisika'] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setSubjectFilter(tab)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors whitespace-nowrap cursor-pointer ${
                        subjectFilter === tab
                          ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                          : 'text-[#354B73] dark:text-[#9CB0D4]'
                      }`}
                    >
                      {tab === 'all' ? 'Semua Mapel' : tab === 'fisika' ? 'IPA Fisika' : 'Matematika'}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#E8EEF7] dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A]">
                  {(['all', 'Pengantar SD', 'Kelas VII', 'Kelas VIII', 'Kelas IX'] as const).map((gr) => (
                    <button
                      key={gr}
                      onClick={() => setGradeFilter(gr)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        gradeFilter === gr
                          ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                          : 'text-[#354B73] dark:text-[#9CB0D4]'
                      }`}
                    >
                      {gr === 'all' ? 'Semua Jenjang' : gr}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1 p-1 rounded-xl bg-[#E8EEF7] dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A]">
                  {(
                    [
                      { id: 'all', label: 'Semua Jalur' },
                      { id: 'inti', label: 'Kurikulum Merdeka' },
                      { id: 'pengayaan', label: 'Pengayaan' },
                    ] as const
                  ).map((tr) => (
                    <button
                      key={tr.id}
                      onClick={() => setTrackFilter(tr.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        trackFilter === tr.id
                          ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                          : 'text-[#354B73] dark:text-[#9CB0D4]'
                      }`}
                    >
                      {tr.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {filteredTopics.length === 0 ? (
              <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-8 text-center space-y-2">
                <p className="text-sm font-semibold text-[#0B1730] dark:text-white">
                  Tidak ada bab yang cocok dengan filter pencarianmu.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSubjectFilter('all');
                    setGradeFilter('all');
                    setTrackFilter('all');
                  }}
                  className="text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8] hover:underline cursor-pointer"
                >
                  Tampilkan semua {TOTAL_MODULES_COUNT} modul materi
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {filteredTopics.map((topic) => {
                  const mastery = studentState.topicMastery[topic.id];
                  const pct = mastery?.masteryPercent || 0;
                  const tkaCount = topic.questions.filter((q) => q.isTka).length;

                  return (
                    <article
                      key={topic.id}
                      className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 flex flex-col justify-between space-y-5"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start gap-3.5">
                          <TopicIcon topicId={topic.id} subject={topic.subject} size="md" />
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
                              <span className="font-medium">
                                {topic.subject === 'matematika' ? 'Matematika' : 'IPA Fisika'} ·{' '}
                                <strong className="text-[#0B1730] dark:text-white">
                                  {topic.gradeRange}
                                </strong>{' '}
                                ·{' '}
                                {topic.curriculumTrack === 'sd_prasyarat'
                                  ? 'Prasyarat SD (15 Soal)'
                                  : topic.curriculumTrack === 'pengayaan'
                                  ? 'Pengayaan'
                                  : 'Kemendikdasmen'}{' '}
                                · {topic.estimatedMinutes} mnt
                              </span>
                              <span className="font-mono-num font-semibold text-[#132D5E] dark:text-[#38BDF8]">
                                {mastery ? `Penguasaan ${pct}%` : 'Belum diuji'}
                              </span>
                            </div>

                            <h2 className="text-xl font-bold text-[#0B1730] dark:text-white leading-snug">
                              {topic.title}
                            </h2>
                          </div>
                        </div>

                        <p className="text-sm text-[#4A5B7C] dark:text-[#CBD8F0] leading-relaxed">
                          <MathText text={topic.summary} />
                        </p>

                        {TIERED_GUIDES[topic.id]?.analogiDesa ? (
                          <p className="text-xs text-[#78350F] dark:text-[#FDE68A]/90 bg-[#FFFBEB] dark:bg-[#171A12] border border-[#F59E0B]/30 dark:border-[#78350F]/60 rounded-xl px-3.5 py-2.5 leading-relaxed">
                            <strong className="text-[#B45309] dark:text-[#FBBF24]">Analogi Mudah: </strong>
                            <MathText text={TIERED_GUIDES[topic.id].analogiDesa} />
                          </p>
                        ) : (
                          topic.quickPoints[0] && (
                            <p className="text-xs text-[#354B73] dark:text-[#93C5FD] bg-[#F4F7FC] dark:bg-[#091428] rounded-xl px-3.5 py-2.5 leading-relaxed">
                              <strong className="text-[#0B1730] dark:text-white">Inti Cepat: </strong>
                              <MathText text={topic.quickPoints[0]} />
                            </p>
                          )
                        )}

                        <div className="text-xs text-[#64748B] dark:text-[#9CB0D4]">
                          Dasar: <MathText text={topic.basicConcepts[0]?.title || ''} />{' '}
                          <span aria-hidden="true">·</span> Lanjutan:{' '}
                          <MathText text={topic.advancedConcepts[0]?.title || ''} />
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#EBF0F7] dark:border-[#1A2D4F] flex flex-wrap items-center justify-between gap-3">
                        <button
                          onClick={() => handleStartTopicMode(topic.id, 'overview')}
                          className="text-sm font-semibold text-[#132D5E] dark:text-[#38BDF8] hover:underline cursor-pointer"
                        >
                          Pelajari Materi →
                        </button>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            onClick={() => handleStartTopicMode(topic.id, 'latihan')}
                            className="px-3 py-2 rounded-xl bg-[#EEF2F9] dark:bg-[#152544] text-[#0B1730] dark:text-[#CBD8F0] text-xs font-semibold hover:opacity-90 cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
                          >
                            {topic.id === 'mtk-sd-0-dasar'
                              ? `Latihan SD → SMP (${topic.questions.length})`
                              : `Latihan (${topic.questions.length})`}
                          </button>
                          <button
                            onClick={() => handleStartTopicMode(topic.id, 'kuis')}
                            className="px-3 py-2 rounded-xl bg-[#0B1936] dark:bg-[#173263] text-white text-xs font-semibold hover:opacity-90 cursor-pointer"
                          >
                            Kuis
                          </button>
                          {tkaCount > 0 && (
                            <button
                              onClick={() => handleStartTopicMode(topic.id, 'tka')}
                              className="px-3 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#071124] text-xs font-bold transition-colors cursor-pointer"
                            >
                              Soal TKA ({tkaCount})
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        ) : activeTab === 'relasi' ? (
          <DailyLifeRelationsView
            onOpenTopic={(topicId) => handleStartTopicMode(topicId, 'overview')}
          />
        ) : activeTab === 'simulasi' ? (
          <SimulationLab
            activeSimulation={activeSimulation}
            onSelectSimulation={setActiveSimulation}
            onExploreSimulation={handleExploreSimulation}
            onOpenTopic={(topicId) => handleStartTopicMode(topicId, 'overview')}
          />
        ) : activeTab === 'analitik' ? (
          <AnalyticsReport
            studentState={studentState}
            onStartTopicMode={handleStartTopicMode}
            onStartDiagnostic={handleStartDiagnostic}
          />
        ) : activeTab === 'peringkat' ? (
          <GamificationView
            studentState={studentState}
            leaderboard={leaderboard}
            isSignedIn={!!currentUser}
            isOffline={isOffline}
            isRefreshingBoard={isRefreshingBoard}
            onRefreshLeaderboard={refreshLeaderboard}
            onSignInGoogle={handleSignInGoogle}
          />
        ) : activeTab === 'esurvey' ? (
          <EsurveyView
            currentUser={currentUser}
            studentState={studentState}
            isOffline={isOffline}
            onSignInGoogle={handleSignInGoogle}
          />
        ) : activeTab === 'glosarium' ? (
          <GlossaryDropdownView
            selectedCategory={glossaryCategory}
            onChangeCategory={setGlossaryCategory}
            onSelectTopic={(topicId) => handleStartTopicMode(topicId, 'overview')}
          />
        ) : activeTab === 'donasi' ? (
          <DonationZiswafView
            currentUser={currentUser}
            isSuperAdmin={
              !!currentUser && !!currentUser.emailVerified && studentState.role === 'superadmin'
            }
            isOffline={isOffline}
          />
        ) : activeTab === 'komputer' ? (
          <ComputerOfficeView />
        ) : activeTab === 'forum' ? (
          <SantriMediaForumView
            currentUser={currentUser}
            studentState={studentState}
            activeVisitorName={activeVisitorName}
            isOffline={isOffline}
          />
        ) : activeTab === 'login' ? (
          <LoginPageView
            currentUser={currentUser}
            studentState={studentState}
            isOffline={isOffline}
            isSyncing={isSyncing}
            onLoginWithCode={handleLoginWithCode}
            onLoginExistingQuick={handleLoginExistingQuick}
            onLogoutQuick={handleLogoutQuick}
            onSignInGoogle={handleSignInGoogle}
            onSignOut={handleSignOut}
            onTriggerSync={() => triggerSync(true)}
            onOpenSuperadmin={() => handleNavClick('superadmin')}
            onOpenOtherUsers={() => handleNavClick('pengguna')}
            onOpenMateri={() => handleNavClick('materi')}
          />
        ) : activeTab === 'superadmin' ? (
          <SuperadminPortalView
            currentUser={currentUser}
            studentState={studentState}
            isOffline={isOffline}
            onSignInGoogle={handleSignInGoogle}
            onUpdateStudentState={setStudentState}
            onOpenEsurvey={() => handleNavClick('esurvey')}
            onOpenDonation={() => handleNavClick('donasi')}
            onOpenOtherUsers={() => handleNavClick('pengguna')}
          />
        ) : (
          <AccountAndReviewView
            currentUser={currentUser}
            studentState={studentState}
            isOffline={isOffline}
            onSignInGoogle={handleSignInGoogle}
            onUpdateStudentState={setStudentState}
            onOpenTopic={(topicId) => handleStartTopicMode(topicId, 'overview')}
            onOpenLogin={() => handleNavClick('login')}
            onOpenSuperadmin={() => handleNavClick('superadmin')}
          />
        )}
          </div>
        </div>
      </main>

      {/* ==================== CLEAN FOOTER ==================== */}
      <footer className="border-t border-[#DCE4F0] dark:border-[#182B4E] bg-white dark:bg-[#0B162C] mt-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 space-y-5 text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <FimaLogo size="sm" />
              <span aria-hidden="true">·</span>
              <span>Platform Belajar Matematika & Fisika Mandiri</span>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button onClick={() => handleNavClick('materi')} className="hover:underline cursor-pointer">
                Materi & Kuis
              </button>
              <button onClick={() => handleNavClick('relasi')} className="hover:underline cursor-pointer">
                Relasi Nyata
              </button>
              <button onClick={() => handleOpenGlossary('semua')} className="hover:underline cursor-pointer">
                Glosarium (A–Z)
              </button>
              <button onClick={() => handleNavClick('simulasi')} className="hover:underline cursor-pointer">
                Simulasi
              </button>
              <button onClick={() => handleNavClick('analitik')} className="hover:underline cursor-pointer">
                Laporan Kemajuan
              </button>
              <button onClick={() => handleNavClick('esurvey')} className="hover:underline cursor-pointer">
                E-Survey Santri
              </button>
              <button onClick={() => handleNavClick('login')} className="hover:underline cursor-pointer">
                Halaman Login
              </button>
              <button onClick={() => handleNavClick('pengguna')} className="hover:underline cursor-pointer">
                Pengguna Lainnya
              </button>
              <button onClick={() => handleNavClick('superadmin')} className="hover:underline cursor-pointer">
                Superadmin
              </button>
              <button
                onClick={() => handleNavClick('donasi')}
                className="font-semibold text-[#B45309] dark:text-[#FBBF24] hover:underline cursor-pointer"
              >
                Donasi OVO
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-[#EBF0F7] dark:border-[#182B4E] flex items-center justify-center sm:justify-between">
            <SupportingLogosBar variant="footer" />
          </div>
        </div>
      </footer>
    </div>
  );
}
