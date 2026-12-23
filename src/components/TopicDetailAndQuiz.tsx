import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FlaskConical,
  Globe,
  History,
  Lightbulb,
  Play,
  PlayCircle,
  RotateCcw,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import { CHAPTER_LESSONS } from '../data/chapterLessons';
import { LOCAL_LAB_DEMOS } from '../data/localLabDemos';
import { TOPIC_ENRICHMENT } from '../data/topicEnrichment';
import { fetchAllMaterialReviews } from '../services/learningEngine';
import {
  DifficultyLevel,
  LearningTopic,
  MaterialReviewRecord,
  QuestionItem,
  QuizAttemptRecord,
  QuizMode,
  SimulationId,
  TopicMasteryRecord,
  UserRole,
} from '../types';
import { ConceptIllustration } from './ConceptIllustration';
import { LocalLabAnimation } from './LocalLabAnimation';
import { MathFormula, MathText } from './MathText';
import { StepByStepSolution } from './StepByStepSolution';
import { TieredLearningGuide } from './TieredLearningGuide';
import { TopicIcon } from './TopicIcon';
import { VideoPembahasanPlayer } from './VideoPembahasanPlayer';
import { VoiceNarrationBar } from './VoiceNarrationBar';

interface TopicDetailAndQuizProps {
  topic: LearningTopic | null;
  diagnosticQuestions?: QuestionItem[] | null;
  initialMode?: QuizMode | 'overview';
  mastery?: TopicMasteryRecord;
  isOffline: boolean;
  userRole?: UserRole;
  onBack: () => void;
  onSelectTopic: (topicId: string) => void;
  onOpenSimulation: (simId: SimulationId) => void;
  onOpenAccountReview?: () => void;
  onCompleteAttempt: (
    payload: Omit<QuizAttemptRecord, 'id' | 'createdAtIso' | 'synced'>
  ) => { newBadges: string[]; attempt: QuizAttemptRecord };
}

export const TopicDetailAndQuiz: React.FC<TopicDetailAndQuizProps> = ({
  topic,
  diagnosticQuestions,
  initialMode = 'overview',
  mastery,
  isOffline,
  userRole,
  onBack,
  onSelectTopic,
  onOpenSimulation,
  onOpenAccountReview,
  onCompleteAttempt,
}) => {
  const isDiagnostic = !topic && !!diagnosticQuestions && diagnosticQuestions.length > 0;

  const [viewMode, setViewMode] = useState<'overview' | 'quiz' | 'result'>(
    isDiagnostic || initialMode !== 'overview' ? 'quiz' : 'overview'
  );
  const [quizMode, setQuizMode] = useState<QuizMode>(
    isDiagnostic ? 'asesmen' : initialMode === 'overview' ? 'kuis' : initialMode
  );

  const [difficultyFilter, setDifficultyFilter] = useState<'all' | DifficultyLevel>('all');

  const topicTkaQuestions = topic ? topic.questions.filter((q) => q.isTka) : [];
  const tierFilteredQuestions =
    topic && quizMode === 'latihan' && difficultyFilter !== 'all'
      ? topic.questions.filter((q) => q.difficulty === difficultyFilter)
      : topic?.questions || [];
  const activeQuestions: QuestionItem[] = isDiagnostic
    ? diagnosticQuestions || []
    : quizMode === 'tka' && topicTkaQuestions.length > 0
    ? topicTkaQuestions
    : tierFilteredQuestions.length > 0
    ? tierFilteredQuestions
    : topic?.questions || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [revealedInPractice, setRevealedInPractice] = useState<Record<number, boolean>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [resultSummary, setResultSummary] = useState<{
    score: number;
    correctCount: number;
    xpEarned: number;
    newBadges: string[];
    weakSubtopics: string[];
  } | null>(null);
  const [videoModalState, setVideoModalState] = useState<{
    questions: QuestionItem[];
    index: number;
    title: string;
  } | null>(null);
  const [topicReviews, setTopicReviews] = useState<MaterialReviewRecord[]>([]);

  useEffect(() => {
    let cancelled = false;
    if (!topic?.id) {
      setTopicReviews([]);
      return;
    }
    void fetchAllMaterialReviews(!isOffline).then((list) => {
      if (!cancelled) {
        setTopicReviews(list.filter((r) => r.topicId === topic.id));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [topic?.id, isOffline]);

  useEffect(() => {
    if (isDiagnostic) {
      setViewMode('quiz');
      setQuizMode('asesmen');
    } else if (initialMode !== 'overview') {
      setViewMode('quiz');
      setQuizMode(initialMode);
    } else {
      setViewMode('overview');
    }
    setCurrentIndex(0);
    setAnswers({});
    setRevealedInPractice({});
    setElapsedSeconds(0);
    setResultSummary(null);
    setVideoModalState(null);
    setDifficultyFilter('all');
  }, [topic?.id, isDiagnostic, initialMode]);

  useEffect(() => {
    if (viewMode !== 'quiz') return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [viewMode]);

  const startSession = (mode: QuizMode, level: 'all' | DifficultyLevel = 'all') => {
    setDifficultyFilter(level);
    setQuizMode(mode);
    setCurrentIndex(0);
    setAnswers({});
    setRevealedInPractice({});
    setElapsedSeconds(0);
    setResultSummary(null);
    setViewMode('quiz');
  };

  const handleSelectOption = (optionIndex: number) => {
    if (quizMode === 'latihan' && revealedInPractice[currentIndex]) return;
    setAnswers((prev) => ({ ...prev, [currentIndex]: optionIndex }));
    if (quizMode === 'latihan') {
      setRevealedInPractice((prev) => ({ ...prev, [currentIndex]: true }));
    }
  };

  const handleFinishSession = () => {
    let correctCount = 0;
    const weakSet = new Set<string>();
    activeQuestions.forEach((q, idx) => {
      if (answers[idx] === q.correctIndex) {
        correctCount += 1;
      } else {
        weakSet.add(q.subtopic);
      }
    });

    const total = Math.max(1, activeQuestions.length);
    const score = Math.round((correctCount / total) * 100);
    const baseXp = quizMode === 'asesmen' || quizMode === 'tka' ? 80 : quizMode === 'kuis' ? 60 : 40;
    const xpEarned = baseXp + correctCount * 18 + (score >= 80 ? 30 : 0);
    const weakSubtopics = Array.from(weakSet);

    const { newBadges } = onCompleteAttempt({
      topicId: isDiagnostic ? 'diagnostik' : topic!.id,
      topicTitle: isDiagnostic
        ? 'Tryout TKA & Asesmen SMP'
        : quizMode === 'tka'
        ? `${topic!.title} (Soal TKA)`
        : topic!.title,
      subject: isDiagnostic
        ? activeQuestions[0]?.subject || 'matematika'
        : topic!.subject,
      mode: quizMode,
      score,
      correctCount,
      totalQuestions: total,
      xpEarned,
      durationSeconds: elapsedSeconds,
      weakSubtopics,
    });

    setResultSummary({
      score,
      correctCount,
      xpEarned,
      newBadges,
      weakSubtopics,
    });
    setViewMode('result');
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const videoOverlay = videoModalState ? (
    <VideoPembahasanPlayer
      questions={videoModalState.questions}
      initialIndex={videoModalState.index}
      chapterTitle={videoModalState.title}
      onClose={() => setVideoModalState(null)}
    />
  ) : null;

  // ==================== 1. TOPIC OVERVIEW MODE ====================
  if (viewMode === 'overview' && topic) {
    const lessonPlan = CHAPTER_LESSONS[topic.id];
    return (
      <div className="space-y-8">
        {videoOverlay}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#354B73] dark:text-[#9CB0D4] hover:text-[#0B1730] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Daftar Materi
          </button>

          <div className="flex items-center gap-3 text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
            <span>
              {topic.subject === 'matematika'
                ? topic.grade === 'Pengantar SD'
                  ? 'Matematika Dasar SD'
                  : 'Matematika SMP'
                : 'IPA Fisika SMP'}
            </span>
            <span aria-hidden="true">·</span>
            <span>{topic.gradeRange}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">{topic.estimatedMinutes} menit</span>
            {mastery && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#132D5E] dark:text-[#38BDF8] font-mono-num">
                  Penguasaan {mastery.masteryPercent}%
                </span>
              </>
            )}
          </div>
        </div>

        {/* Hero Concept Card */}
        <section className="rounded-2xl bg-[#0B1936] text-white p-6 md:p-10 border border-[#1E3A6E]">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-start gap-3.5">
                <TopicIcon
                  topicId={topic.id}
                  subject={topic.subject}
                  size="lg"
                  variant="hero"
                  className="mt-0.5"
                />
                <div className="space-y-1.5 min-w-0">
                  <p className="text-xs font-medium tracking-wide text-[#93C5FD]">
                    {topic.subject === 'matematika'
                      ? topic.grade === 'Pengantar SD'
                        ? 'Pengantar Konsep Dasar SD'
                        : 'Kurikulum Matematika SMP'
                      : 'Kurikulum IPA Fisika SMP'}{' '}
                    · {topic.gradeRange}
                  </p>
                  <h1 className="text-2xl md:text-4xl font-bold text-balance leading-tight">
                    {topic.title}
                  </h1>
                </div>
              </div>
              <p className="text-sm md:text-base text-[#CBD8F0] leading-relaxed max-w-2xl">
                <MathText text={topic.coreConcept} />
              </p>

              {/* Concise Easy-to-Understand Quick Points */}
              {topic.quickPoints && topic.quickPoints.length > 0 && (
                <div className="rounded-xl bg-[#071124]/65 border border-[#1E3A6E] p-4 space-y-2.5">
                  <div className="text-xs font-semibold text-[#93C5FD]">
                    Poin Inti Mudah Dipahami
                  </div>
                  <ul className="space-y-2">
                    {topic.quickPoints.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs md:text-sm text-[#E2E8F0] leading-relaxed">
                        <span className="font-mono-num font-bold text-[#FBBF24] shrink-0">
                          0{idx + 1}.
                        </span>
                        <span>
                          <MathText text={point} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  onClick={() => startSession('kuis')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#071124] font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-4 h-4" />
                  Mulai Kuis ({topic.questions.length} Soal)
                </button>
                {topicTkaQuestions.length > 0 && (
                  <button
                    onClick={() => startSession('tka')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Target className="w-4 h-4" />
                    Latihan Soal TKA ({topicTkaQuestions.length} Soal)
                  </button>
                )}
                <button
                  onClick={() => startSession('latihan')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#173263] hover:bg-[#1E4080] text-white border border-[#2D5194] font-medium text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  Mode Latihan
                </button>
                <button
                  onClick={() =>
                    setVideoModalState({
                      questions: topic.questions,
                      index: 0,
                      title: topic.title,
                    })
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0E2954] hover:bg-[#173B75] text-[#FDE68A] border border-[#2D5194] font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <PlayCircle className="w-4 h-4" />
                  Video Pembahasan ({topic.questions.length})
                </button>
                <button
                  onClick={() => onOpenSimulation(topic.simulationId)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-transparent hover:bg-white/10 text-[#93C5FD] border border-[#2D5194] font-medium text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FlaskConical className="w-4 h-4" />
                  Uji Simulasi
                </button>
              </div>
              <p className="text-[11px] sm:text-xs text-[#93C5FD]/95 leading-relaxed">
                Mulai pelan dari <strong>Level 1 (Sangat Mudah)</strong> — tidak perlu langsung hafal rumus!
              </p>
              {topic.id === 'mtk-sd-0-dasar' && (
                <div className="pt-2 border-t border-[#1E3A6E] flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-semibold text-[#93C5FD] mr-1">
                    Latihan Bertingkat SD → SMP:
                  </span>
                  {(
                    [
                      { id: 'dasar', label: 'Level 1 · Mudah', count: topic.questions.filter((q) => q.difficulty === 'dasar').length },
                      { id: 'menengah', label: 'Level 2 · Sedang', count: topic.questions.filter((q) => q.difficulty === 'menengah').length },
                      { id: 'lanjutan', label: 'Level 3 · Jembatan SMP', count: topic.questions.filter((q) => q.difficulty === 'lanjutan').length },
                    ] as const
                  ).map((tier) => (
                    <button
                      key={tier.id}
                      onClick={() => startSession('latihan', tier.id)}
                      className="px-3 py-1.5 rounded-lg bg-[#132D5E] hover:bg-[#1E4080] text-[#E2E8F0] border border-[#2D5194] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
                    >
                      {tier.label} ({tier.count})
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Key Formulas */}
            <div className="lg:col-span-5 rounded-xl bg-[#071124]/80 border border-[#1E3A6E] p-5 space-y-4">
              <h2 className="text-sm font-semibold text-[#FBBF24]">Rumus & Prinsip Kunci</h2>
              <div className="divide-y divide-[#1E3A6E]">
                {topic.keyFormulas.map((formula, i) => (
                  <div key={i} className="py-3 first:pt-0 last:pb-0 space-y-1.5">
                    <div className="text-xs text-[#9CB0D4]">{formula.label}</div>
                    <div className="text-base md:text-lg text-white">
                      <MathFormula latex={formula.expression} displayMode />
                    </div>
                    <p className="text-xs text-[#9CB0D4] leading-relaxed">
                      <MathText text={formula.note} />
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Panduan 3 Level Bertahap Ramah Santri (Sangat Mudah -> Sedang -> Tinggi) */}
        <TieredLearningGuide
          key={topic.id}
          topicId={topic.id}
          topicTitle={topic.title}
          questionCounts={{
            dasar: topic.questions.filter((q) => q.difficulty === 'dasar').length,
            menengah: topic.questions.filter((q) => q.difficulty === 'menengah').length,
            lanjutan: topic.questions.filter((q) => q.difficulty === 'lanjutan').length,
          }}
          onStartLevelPractice={(level) => startSession('latihan', level)}
        />

        {/* Cara Super Simpel, Alur Tanpa Loncat & Animasi Praktikum Berbasis Potensi Lokal */}
        {(() => {
          const localDemo = LOCAL_LAB_DEMOS[topic.id];
          if (!localDemo) return null;
          return (
            <section className="space-y-6">
              {/* 1. Penjelasan Simpel & Alur Konsep Tanpa Loncat */}
              <div className="rounded-2xl bg-[#FFFDF7] dark:bg-[#0E1B33] border border-[#F59E0B]/40 dark:border-[#1E3A6E] p-6 md:p-7 space-y-5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#B45309] dark:text-[#FBBF24]">
                      <Lightbulb className="w-4 h-4" />
                      <span>Pahami Tanpa Takut · Konsep Mengalir Tanpa Loncat</span>
                    </div>
                    <h2 className="text-lg md:text-xl font-bold text-[#0B1730] dark:text-white">
                      Cara Paling Sederhana Memahami Bab Ini
                    </h2>
                  </div>
                  <span className="text-xs text-[#64748B] dark:text-[#9CB0D4]">
                    Baca pelan 1→2→3 sebelum masuk ke rumus
                  </span>
                </div>

                <div className="rounded-xl bg-white dark:bg-[#071124]/70 border border-[#E2E8F0] dark:border-[#1E335A] p-4 space-y-1.5">
                  <div className="text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
                    Analogi Kehidupan Sehari-hari
                  </div>
                  <p className="text-sm md:text-base text-[#1E293B] dark:text-[#E2E8F0] leading-relaxed">
                    <MathText text={localDemo.simpleAnalogy} />
                  </p>
                </div>

                <VoiceNarrationBar
                  compact
                  title={`Dengarkan Penjelasan Bab: ${topic.title}`}
                  narrationText={`${topic.title}. ${localDemo.simpleAnalogy}. Tahap pertama: ${localDemo.noJumpSteps[0]}. Tahap kedua: ${localDemo.noJumpSteps[1]}. Tahap ketiga: ${localDemo.noJumpSteps[2]}. Tips belajar mudah: ${localDemo.joyTip}`}
                />

                <div className="grid md:grid-cols-3 gap-4">
                  {localDemo.noJumpSteps.map((step, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-white dark:bg-[#0B162C] border border-[#DCE4F0] dark:border-[#1E335A] p-4 space-y-2"
                    >
                      <div className="inline-flex items-center gap-2 text-xs font-bold text-[#1D4ED8] dark:text-[#38BDF8]">
                        <span className="font-mono-num px-2 py-0.5 rounded-md bg-[#DBEAFE] dark:bg-[#1E3A6E]">
                          Tahap {idx + 1}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#334155] dark:text-[#CBD8F0] leading-relaxed">
                        <MathText text={step} />
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 p-4 flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                      Tips Belajar Mudah &amp; Menyenangkan
                    </div>
                    <p className="text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 leading-relaxed">
                      <MathText text={localDemo.joyTip} />
                    </p>
                  </div>
                </div>
              </div>

              {/* 2. Animasi Praktikum & Visualisasi Berbasis Potensi Lokal */}
              <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 md:p-7 space-y-5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
                      <FlaskConical className="w-4 h-4" />
                      <span>Praktikum &amp; Visualisasi Berbasis Potensi Lokal</span>
                    </div>
                    <h2 className="text-lg md:text-xl font-bold text-[#0B1730] dark:text-white">
                      {localDemo.localLabTitle}
                    </h2>
                  </div>
                  <span className="text-xs text-[#64748B] dark:text-[#9CB0D4]">
                    Alat &amp; bahan mudah dijumpai di rumah
                  </span>
                </div>

                <div className="grid lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-7">
                    <LocalLabAnimation topicId={topic.id} subject={topic.subject} />
                  </div>

                  <div className="lg:col-span-5 space-y-4">
                    <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#0B162C] border border-[#DCE4F0] dark:border-[#1E335A] p-4 space-y-2.5">
                      <div className="text-xs font-bold text-[#0B1730] dark:text-white">
                        Alat &amp; Bahan Sehari-hari di Sekitar Kita
                      </div>
                      <ul className="space-y-1.5">
                        {localDemo.localMaterials.map((mat, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs sm:text-sm text-[#334155] dark:text-[#CBD8F0]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                            <span>{mat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#0B162C] border border-[#DCE4F0] dark:border-[#1E335A] p-4 space-y-2.5">
                      <div className="text-xs font-bold text-[#0B1730] dark:text-white">
                        Langkah Mencoba Sendiri
                      </div>
                      <ol className="space-y-2">
                        {localDemo.tryAtHomeSteps.map((step, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs sm:text-sm text-[#334155] dark:text-[#CBD8F0] leading-relaxed"
                          >
                            <span className="font-mono-num text-xs font-bold text-[#1D4ED8] dark:text-[#38BDF8] shrink-0 mt-0.5">
                              0{i + 1}.
                            </span>
                            <span>
                              <MathText text={step} />
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="rounded-xl bg-[#EFF6FF] dark:bg-[#13294E] border border-[#BFDBFE] dark:border-[#234886] p-4 space-y-1">
                      <div className="text-xs font-bold text-[#1E40AF] dark:text-[#93C5FD]">
                        Inti Pengamatan yang Wajib Diingat
                      </div>
                      <p className="text-xs sm:text-sm text-[#1E3A8A] dark:text-[#E2E8F0] leading-relaxed">
                        <MathText text={localDemo.observationTakeaway} />
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })()}

        {/* Visual Intuition Illustration + History, Inventor Trivia & Daily Benefits */}
        {(() => {
          const enrichment = TOPIC_ENRICHMENT[topic.id];
          if (!enrichment) return null;
          return (
            <section className="space-y-5">
              <div className="grid lg:grid-cols-12 gap-6 items-stretch">
                {/* Left: Guided Visual Diagram + Step-by-Step Intuition */}
                <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
                        Ilustrasi Pemandu Konsep Dasar
                      </span>
                      <span className="text-xs text-[#64748B] dark:text-[#9CB0D4]">
                        Pahami gambar sebelum menghafal rumus
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-[#0B1730] dark:text-white">
                      <MathText text={enrichment.illustrationTitle} />
                    </h2>
                    <ConceptIllustration visualId={enrichment.illustrationId} />
                  </div>

                  <div className="pt-2 border-t border-[#EBF0F7] dark:border-[#1A2D4F] space-y-2">
                    <div className="text-xs font-semibold text-[#0B1730] dark:text-white">
                      Langkah Membaca Ilustrasi Menuju Konsep Inti:
                    </div>
                    <ol className="space-y-1.5">
                      {enrichment.intuitionSteps.map((step, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm text-[#334155] dark:text-[#CBD8F0] leading-relaxed"
                        >
                          <span className="font-mono-num text-xs font-bold text-[#B45309] dark:text-[#FBBF24] mt-0.5 shrink-0">
                            0{i + 1}.
                          </span>
                          <span>
                            <MathText text={step} />
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                {/* Right: History, Inventor Fun Fact & Daily Benefits */}
                <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 flex flex-col justify-between space-y-5">
                  <div className="space-y-5">
                    {/* History */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
                          <History className="w-4 h-4" />
                          <span>Sejarah Singkat Materi</span>
                        </div>
                        <span className="text-[11px] font-medium text-[#64748B] dark:text-[#9CB0D4]">
                          {enrichment.historyEra}
                        </span>
                      </div>
                      <p className="text-sm text-[#334155] dark:text-[#CBD8F0] leading-relaxed">
                        <MathText text={enrichment.historyStory} />
                      </p>
                    </div>

                    {/* Scientist / Inventor Trivia */}
                    <div className="pt-4 border-t border-[#EBF0F7] dark:border-[#1A2D4F] space-y-2">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#B45309] dark:text-[#FBBF24]">
                        <Sparkles className="w-4 h-4" />
                        <span>Info Ringan Penemu: {enrichment.scientistName}</span>
                      </div>
                      <p className="text-sm text-[#334155] dark:text-[#CBD8F0] leading-relaxed">
                        <MathText text={enrichment.scientistTrivia} />
                      </p>
                    </div>

                    {/* Daily Life Applications */}
                    <div className="pt-4 border-t border-[#EBF0F7] dark:border-[#1A2D4F] space-y-2.5">
                      <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                        <Globe className="w-4 h-4" />
                        <span>Manfaat & Penerapan Sehari-hari</span>
                      </div>
                      <ul className="space-y-2">
                        {enrichment.dailyApplications.map((app, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-sm text-[#334155] dark:text-[#CBD8F0] leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                            <span>
                              <MathText text={app} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })()}

        {/* Complete Sequential Curriculum Module (Ahli Materi & Media) */}
        {lessonPlan && (
          <section className="space-y-6">
            {/* Learning Objectives & Prerequisites */}
            <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-medium text-[#1D4ED8] dark:text-[#38BDF8]">
                    Materi Lengkap & Runtut ·{' '}
                    {topic.grade === 'Pengantar SD' ? 'Fondasi SD Menuju SMP' : 'Kurikulum SMP'}
                  </p>
                  <h2 className="text-xl font-bold text-[#0B1730] dark:text-white">
                    Tujuan Pembelajaran & Bekal Awal
                  </h2>
                </div>
                <span className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
                  {lessonPlan.stages.length} Tahap Penjelasan · 1 Contoh Terbimbing · {topic.questions.length} Video Pembahasan
                </span>
              </div>

              <div className="grid md:grid-cols-12 gap-6 pt-2 border-t border-[#EBF0F7] dark:divide-[#1A2D4F] dark:border-[#1A2D4F]">
                <div className="md:col-span-7 space-y-2.5">
                  <div className="text-xs font-semibold text-[#0B1730] dark:text-white">
                    Setelah mempelajari bab ini, kamu mampu:
                  </div>
                  <ol className="space-y-2">
                    {lessonPlan.learningObjectives.map((obj, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#334155] dark:text-[#CBD8F0] leading-relaxed"
                      >
                        <span className="font-mono-num text-xs font-bold text-[#1D4ED8] dark:text-[#38BDF8] mt-0.5 shrink-0">
                          0{idx + 1}.
                        </span>
                        <span>
                          <MathText text={obj} />
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="md:col-span-5 space-y-2 md:border-l md:border-[#EBF0F7] dark:md:border-[#1A2D4F] md:pl-6">
                  <div className="text-xs font-semibold text-[#B45309] dark:text-[#FBBF24]">
                    Prasyarat Sebelum Mulai
                  </div>
                  <p className="text-sm text-[#334155] dark:text-[#CBD8F0] leading-relaxed">
                    <MathText text={lessonPlan.prerequisiteSummary} />
                  </p>
                </div>
              </div>
            </div>

            {/* Sequential 4-Stage Material Breakdown */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-[#0B1730] dark:text-white">
                Penjelasan Materi Berurutan (Tahap 1 – {lessonPlan.stages.length})
              </h2>
              <div className="grid md:grid-cols-2 gap-5">
                {lessonPlan.stages.map((stage) => (
                  <article
                    key={stage.stageNumber}
                    className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8] font-mono-num">
                        Tahap 0{stage.stageNumber}
                      </div>
                      <h3 className="text-lg font-bold text-[#0B1730] dark:text-white">
                        {stage.title}
                      </h3>
                      <p className="text-sm text-[#334155] dark:text-[#CBD8F0] leading-relaxed">
                        <MathText text={stage.explanation} />
                      </p>

                      {stage.keyEquation && (
                        <div className="rounded-xl bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] px-4 py-3 text-[#0B1936] dark:text-[#93C5FD]">
                          <MathFormula latex={stage.keyEquation} displayMode className="text-sm md:text-base" />
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-[#EBF0F7] dark:border-[#1A2D4F] text-xs text-[#4A5B7C] dark:text-[#9CB0D4] leading-relaxed">
                      <strong className="text-[#B45309] dark:text-[#FBBF24]">Catatan Ahli: </strong>
                      <MathText text={stage.highlightNote} />
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Worked Example + Video Playlist for All Questions */}
            <div className="grid lg:grid-cols-12 gap-6">
              {/* Worked Example */}
              <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-4">
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
                    Penerapan Langkah demi Langkah
                  </div>
                  <h3 className="text-lg font-bold text-[#0B1730] dark:text-white">
                    <MathText text={lessonPlan.workedExample.title} />
                  </h3>
                </div>

                <p className="text-sm font-medium text-[#0B1730] dark:text-white bg-[#F4F7FC] dark:bg-[#091428] rounded-xl p-4 leading-relaxed">
                  <MathText text={lessonPlan.workedExample.problem} />
                </p>

                <ol className="space-y-2.5">
                  {lessonPlan.workedExample.steps.map((step, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#334155] dark:text-[#CBD8F0] leading-relaxed"
                    >
                      <span className="font-mono-num text-xs font-bold text-[#132D5E] dark:text-[#38BDF8] mt-0.5 shrink-0">
                        {idx + 1}.
                      </span>
                      <span>
                        <MathText text={step} />
                      </span>
                    </li>
                  ))}
                </ol>

                <div className="pt-3 border-t border-[#EBF0F7] dark:border-[#1A2D4F] flex flex-wrap items-center justify-between gap-3 text-sm">
                  <div>
                    <span className="text-[#4A5B7C] dark:text-[#9CB0D4]">Hasil Akhir: </span>
                    <strong className="text-emerald-700 dark:text-emerald-300">
                      <MathText text={lessonPlan.workedExample.finalAnswer} />
                    </strong>
                  </div>
                </div>

                <p className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4] leading-relaxed">
                  <strong className="text-rose-700 dark:text-rose-300">Waspada Kesalahan Umum: </strong>
                  <MathText text={lessonPlan.commonPitfall} />
                </p>
              </div>

              {/* Video Pembahasan Playlist for all questions in this chapter */}
              <div className="lg:col-span-5 rounded-2xl bg-[#0B1936] text-white border border-[#1E3A6E] p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[#FBBF24]">
                    <PlayCircle className="w-5 h-5" />
                    <h3 className="text-lg font-bold">Video Pembahasan Semua Soal</h3>
                  </div>
                  <p className="text-xs text-[#CBD8F0] leading-relaxed">
                    <MathText text={lessonPlan.mediaGuide} />
                  </p>

                  <div className="divide-y divide-[#1E3A6E] pt-1">
                    {topic.questions.map((q, idx) => (
                      <div
                        key={q.id}
                        className="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-white truncate">
                            Video {idx + 1} · {q.subtopic}
                            {q.isTka ? ' (TKA)' : ''}
                          </div>
                          <div className="text-[11px] text-[#9CB0D4] capitalize">
                            Tingkat {q.difficulty} · Papan tulis interaktif + narasi
                          </div>
                        </div>
                        <button
                          onClick={() =>
                            setVideoModalState({
                              questions: topic.questions,
                              index: idx,
                              title: topic.title,
                            })
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#071124] text-xs font-bold shrink-0 cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5" />
                          Putar
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() =>
                    setVideoModalState({
                      questions: topic.questions,
                      index: 0,
                      title: topic.title,
                    })
                  }
                  className="w-full py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Putar Semua Video Pembahasan (Soal 1–{topic.questions.length})
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Study Tips & Related Concepts */}
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-4">
            <div className="flex items-center gap-2.5 text-[#0B1730] dark:text-white">
              <Lightbulb className="w-5 h-5 text-[#D97706] dark:text-[#FBBF24]" />
              <h2 className="text-lg font-bold">Tips Mempelajari Konsep Ini</h2>
            </div>
            <ol className="space-y-4 divide-y divide-[#EBF0F7] dark:divide-[#1A2D4F]">
              {topic.studyTips.map((tip, idx) => (
                <li key={idx} className="pt-4 first:pt-0 flex gap-3 text-sm leading-relaxed text-[#334155] dark:text-[#CBD8F0]">
                  <span className="font-mono-num font-semibold text-[#132D5E] dark:text-[#38BDF8] shrink-0">
                    0{idx + 1}.
                  </span>
                  <span><MathText text={tip} /></span>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-6">
            <div className="flex items-center gap-2.5 text-[#0B1730] dark:text-white">
              <Compass className="w-5 h-5 text-[#1D4ED8] dark:text-[#38BDF8]" />
              <h2 className="text-lg font-bold">Peta Konsep Terkait (Dasar & Lanjutan)</h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="text-xs font-semibold tracking-wide text-[#4A5B7C] dark:text-[#93C5FD]">
                  Prasyarat Konsep Dasar
                </h3>
                <div className="space-y-3 divide-y divide-[#EBF0F7] dark:divide-[#1A2D4F]">
                  {topic.basicConcepts.map((c, idx) => (
                    <div key={idx} className="pt-3 first:pt-0 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#0B1730] dark:text-white">
                          <MathText text={c.title} />
                        </span>
                        {c.linkedTopicId && (
                          <button
                            onClick={() => onSelectTopic(c.linkedTopicId!)}
                            className="text-xs font-medium text-[#1D4ED8] dark:text-[#38BDF8] hover:underline whitespace-nowrap cursor-pointer"
                          >
                            Pelajari →
                          </button>
                        )}
                      </div>
                      <p className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4] leading-relaxed">
                        <MathText text={c.summary} />
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-semibold tracking-wide text-[#B45309] dark:text-[#FBBF24]">
                  Pengembangan Konsep Lanjutan
                </h3>
                <div className="space-y-3 divide-y divide-[#EBF0F7] dark:divide-[#1A2D4F]">
                  {topic.advancedConcepts.map((c, idx) => (
                    <div key={idx} className="pt-3 first:pt-0 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#0B1730] dark:text-white">
                          <MathText text={c.title} />
                        </span>
                        {c.linkedTopicId && (
                          <button
                            onClick={() => onSelectTopic(c.linkedTopicId!)}
                            className="text-xs font-medium text-[#1D4ED8] dark:text-[#38BDF8] hover:underline whitespace-nowrap cursor-pointer"
                          >
                            Lanjutkan →
                          </button>
                        )}
                      </div>
                      <p className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4] leading-relaxed">
                        <MathText text={c.summary} />
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Penilaian Kesesuaian Materi oleh Guru */}
        <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-[#0B1730] dark:text-white">
              <ClipboardCheck className="w-5 h-5 text-[#1D4ED8] dark:text-[#38BDF8]" />
              <div>
                <h2 className="text-base md:text-lg font-bold">
                  Penilaian Kesesuaian Materi oleh Guru
                </h2>
                <p className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
                  Evaluasi guru pengampu terhadap kesesuaian Kurikulum Merdeka, kejelasan konsep dasar, dan keruntutan solusi soal.
                </p>
              </div>
            </div>

            {onOpenAccountReview && (
              <button
                type="button"
                onClick={onOpenAccountReview}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B1936] hover:bg-[#152E61] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white text-xs font-semibold whitespace-nowrap cursor-pointer"
              >
                <ClipboardCheck className="w-3.5 h-3.5" />
                {userRole === 'guru' || userRole === 'superadmin'
                  ? 'Beri Penilaian Bab Ini'
                  : 'Lihat & Kelola Penilaian Guru'}
              </button>
            )}
          </div>

          {topicReviews.length === 0 ? (
            <div className="rounded-xl bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] px-4 py-3 text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
              Belum ada catatan penilaian guru untuk bab ini. Akun Guru atau Superadmin dapat memberikan penilaian kesesuaian materi melalui menu Akun & Penilaian Guru.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {topicReviews.slice(0, 4).map((rev) => {
                const verdictText =
                  rev.verdict === 'sangat_sesuai'
                    ? 'Sangat Sesuai Kurikulum'
                    : rev.verdict === 'sesuai'
                    ? 'Sesuai (Layak Pakai)'
                    : 'Perlu Revisi / Pengayaan';
                return (
                  <div
                    key={rev.id}
                    className="rounded-xl bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] p-4 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#0B1730] dark:text-white">
                        {rev.authorName}
                      </span>
                      <span className="font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
                        {verdictText}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-3 text-[11px] font-mono-num text-[#4A5B7C] dark:text-[#9CB0D4]">
                      <span>Kurikulum: {rev.curriculumAlignmentScore}/5</span>
                      <span>Konsep: {rev.clarityScore}/5</span>
                      <span>Solusi Soal: {rev.solutionStepsScore}/5</span>
                    </div>
                    <p className="text-xs text-[#334155] dark:text-[#CBD8F0] leading-relaxed">
                      {rev.notes}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    );
  }

  // ==================== 2. INTERACTIVE QUIZ / PRACTICE / ASSESSMENT RUNNER ====================
  if (viewMode === 'quiz' && activeQuestions.length > 0) {
    const q = activeQuestions[currentIndex];
    const selectedOpt = answers[currentIndex];
    const isPracticeRevealed = quizMode === 'latihan' && revealedInPractice[currentIndex];
    const answeredCount = Object.keys(answers).length;
    const progressPct = Math.round(((currentIndex + 1) / activeQuestions.length) * 100);

    const modeTitle =
      quizMode === 'latihan'
        ? 'Mode Latihan Soal'
        : quizMode === 'tka'
        ? 'Latihan Soal TKA SMP'
        : isDiagnostic
        ? 'Tryout TKA & Asesmen SMP'
        : quizMode === 'asesmen'
        ? 'Asesmen Diagnostik'
        : 'Kuis Interaktif';

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        {videoOverlay}
        {/* Top Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => (isDiagnostic ? onBack() : setViewMode('overview'))}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#354B73] dark:text-[#9CB0D4] hover:text-[#0B1730] dark:hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            {isDiagnostic ? 'Keluar Tryout TKA' : 'Kembali ke Materi'}
          </button>

          <div className="flex items-center gap-4 text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
            <span className="font-semibold text-[#132D5E] dark:text-[#38BDF8]">{modeTitle}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">
              Soal {currentIndex + 1}/{activeQuestions.length}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">{formatTimer(elapsedSeconds)}</span>
          </div>
        </div>

        {/* Tiered Difficulty Filter in Practice Mode */}
        {quizMode === 'latihan' && topic && topic.questions.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-[#4A5B7C] dark:text-[#9CB0D4]">
              {topic.id === 'mtk-sd-0-dasar'
                ? 'Pilih Tingkat Latihan Matematika SD → SMP:'
                : 'Filter Tingkat Kesulitan:'}
            </span>
            <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#E8EEF7] dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A]">
              {(
                [
                  { id: 'all' as const, label: 'Semua Level', count: topic.questions.length },
                  { id: 'dasar' as const, label: 'Level 1 · Mudah', count: topic.questions.filter((item) => item.difficulty === 'dasar').length },
                  { id: 'menengah' as const, label: 'Level 2 · Sedang', count: topic.questions.filter((item) => item.difficulty === 'menengah').length },
                  {
                    id: 'lanjutan' as const,
                    label: topic.id === 'mtk-sd-0-dasar' ? 'Level 3 · Jembatan SMP' : 'Level 3 · Tinggi',
                    count: topic.questions.filter((item) => item.difficulty === 'lanjutan').length,
                  },
                ]
              )
                .filter((tier) => tier.count > 0)
                .map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => startSession('latihan', tier.id)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
                      difficultyFilter === tier.id
                        ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                        : 'text-[#354B73] dark:text-[#9CB0D4]'
                    }`}
                  >
                    {tier.label} ({tier.count})
                  </button>
                ))}
            </div>
          </div>
        )}

        {/* Progress Bar */}
        <div className="h-2 w-full rounded-full bg-[#E2E8F0] dark:bg-[#152544] overflow-hidden">
          <div
            className="h-full bg-[#132D5E] dark:bg-[#38BDF8] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Question Card */}
        <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 md:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
            <span>
              {q.subject === 'matematika' ? 'Matematika SMP' : 'IPA Fisika SMP'}
              {q.isTka ? (
                <>
                  {' '}
                  · <strong className="text-[#B45309] dark:text-[#FBBF24]">Soal TKA</strong>
                </>
              ) : null}{' '}
              · {q.subtopic}
            </span>
            <span className="capitalize">Tingkat {q.difficulty}</span>
          </div>

          <h2 className="text-lg md:text-xl font-semibold text-[#0B1730] dark:text-white leading-relaxed">
            <MathText text={q.question} />
          </h2>

          {q.formula && (
            <div className="rounded-xl bg-[#F1F5FB] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] px-5 py-3.5 text-[#132D5E] dark:text-[#93C5FD]">
              <div className="text-[11px] font-medium text-[#4A5B7C] dark:text-[#7E96BF] mb-1">
                Acuan Rumus Buku
              </div>
              <MathFormula latex={q.formula} displayMode className="text-base" />
            </div>
          )}

          {/* Options */}
          <div className="space-y-3">
            {q.options.map((opt, idx) => {
              const letter = ['A', 'B', 'C', 'D'][idx];
              const isSelected = selectedOpt === idx;
              const isCorrect = idx === q.correctIndex;

              let buttonStyle =
                'bg-[#F8FAFC] dark:bg-[#0A1529] border-[#DCE4F0] dark:border-[#1E335A] text-[#0B1730] dark:text-[#E8EFFB] hover:border-[#132D5E] dark:hover:border-[#38BDF8]';

              if (isPracticeRevealed) {
                if (isCorrect) {
                  buttonStyle =
                    'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-600 dark:border-emerald-400 text-emerald-950 dark:text-emerald-100';
                } else if (isSelected && !isCorrect) {
                  buttonStyle =
                    'bg-rose-50 dark:bg-rose-950/50 border-rose-600 dark:border-rose-400 text-rose-950 dark:text-rose-100';
                }
              } else if (isSelected) {
                buttonStyle =
                  'bg-[#0B1936] dark:bg-[#1D4ED8] border-[#0B1936] dark:border-[#38BDF8] text-white';
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full min-h-[52px] text-left rounded-xl border px-4 py-3.5 flex items-center justify-between gap-4 transition-colors cursor-pointer ${buttonStyle}`}
                >
                  <div className="flex items-center gap-3.5">
                    <span className="font-mono-num text-xs font-bold w-7 h-7 rounded-lg border border-current/25 flex items-center justify-center shrink-0">
                      {letter}
                    </span>
                    <span className="text-sm md:text-base font-medium">
                      <MathText text={opt} />
                    </span>
                  </div>
                  {isPracticeRevealed && isCorrect && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300 shrink-0">
                      <CheckCircle2 className="w-4 h-4" /> Benar
                    </span>
                  )}
                  {isPracticeRevealed && isSelected && !isCorrect && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 dark:text-rose-300 shrink-0">
                      <XCircle className="w-4 h-4" /> Kurang tepat
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Practice Feedback */}
          {isPracticeRevealed && (
            <div className="pt-4 border-t border-[#E2E8F0] dark:border-[#1E335A] space-y-4">
              <StepByStepSolution key={q.id} question={q} defaultRevealAll />
              <div className="grid sm:grid-cols-2 gap-4 text-xs">
                <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#091428] border border-[#E2E8F0] dark:border-[#1E335A] p-4 space-y-1">
                  <div className="font-semibold text-[#B45309] dark:text-[#FBBF24]">
                    Petunjuk Bahasa Mudah
                  </div>
                  <p className="text-[#475569] dark:text-[#9CB0D4] leading-relaxed">
                    <MathText text={q.conceptTip} />
                  </p>
                </div>
                <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#091428] border border-[#E2E8F0] dark:border-[#1E335A] p-4 space-y-1">
                  <div className="font-semibold text-[#132D5E] dark:text-[#38BDF8]">
                    Konsep Terkait (Dasar → Lanjutan)
                  </div>
                  <p className="text-[#475569] dark:text-[#9CB0D4] leading-relaxed">
                    Dasar: <MathText text={q.relatedBasic} /> · Lanjutan:{' '}
                    <MathText text={q.relatedAdvanced} />
                  </p>
                </div>
              </div>

              <div>
                <button
                  onClick={() =>
                    setVideoModalState({
                      questions: activeQuestions,
                      index: currentIndex,
                      title: isDiagnostic ? 'Tryout TKA & Asesmen SMP' : topic?.title || 'Pembahasan',
                    })
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B1936] hover:bg-[#132D5E] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer"
                >
                  <PlayCircle className="w-4 h-4 text-[#FBBF24]" />
                  Tonton Video Pembahasan Soal Ini
                </button>
              </div>
            </div>
          )}

          {/* Navigation Footer */}
          <div className="pt-4 border-t border-[#E2E8F0] dark:border-[#1E335A] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-1.5 flex-wrap">
              {activeQuestions.map((_, idx) => {
                const isCurr = idx === currentIndex;
                const isDone = answers[idx] !== undefined;
                return (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-8 h-8 rounded-lg font-mono-num text-xs font-semibold transition-colors cursor-pointer ${
                      isCurr
                        ? 'bg-[#132D5E] dark:bg-[#38BDF8] text-white dark:text-[#070F1E]'
                        : isDone
                        ? 'bg-[#E2E8F0] dark:bg-[#1E335A] text-[#0B1730] dark:text-white'
                        : 'bg-[#F8FAFC] dark:bg-[#091428] text-[#64748B] border border-[#DCE4F0] dark:border-[#1E335A]'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                disabled={currentIndex === 0}
                className="px-4 py-2 rounded-xl border border-[#DCE4F0] dark:border-[#1E335A] text-sm font-medium text-[#354B73] dark:text-[#CBD8F0] disabled:opacity-40 cursor-pointer"
              >
                Sebelumnya
              </button>

              {currentIndex < activeQuestions.length - 1 ? (
                <button
                  onClick={() => setCurrentIndex((i) => Math.min(activeQuestions.length - 1, i + 1))}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#132D5E] hover:bg-[#1A3B7A] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Berikutnya
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleFinishSession}
                  disabled={answeredCount === 0}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#071124] text-sm font-bold transition-colors disabled:opacity-50 cursor-pointer"
                >
                  Selesai & Lihat Skor ({answeredCount}/{activeQuestions.length})
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== 3. INSTANT RESULTS, SCORE & FULL EXPLANATIONS ====================
  if (viewMode === 'result' && resultSummary) {
    const masteryTone =
      resultSummary.score >= 80
        ? { label: 'Pemahaman Mahir', text: 'text-emerald-700 dark:text-emerald-300' }
        : resultSummary.score >= 55
        ? { label: 'Pemahaman Berkembang', text: 'text-amber-700 dark:text-amber-300' }
        : { label: 'Perlu Penguatan Konsep Dasar', text: 'text-rose-700 dark:text-rose-300' };

    return (
      <div className="max-w-4xl mx-auto space-y-8">
        {videoOverlay}
        {/* Summary Banner */}
        <section className="rounded-2xl bg-[#0B1936] text-white p-6 md:p-10 border border-[#1E3A6E]">
          <div className="grid md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-3">
              <div className="text-xs text-[#93C5FD]">
                {isDiagnostic
                  ? 'Hasil Tryout TKA & Asesmen SMP'
                  : quizMode === 'tka'
                  ? `Hasil Latihan TKA · ${topic?.title}`
                  : `Hasil ${topic?.title}`}{' '}
                ·{' '}
                {isOffline
                  ? 'Tersimpan Offline (Menunggu Sinkronisasi)'
                  : 'Tersimpan & Siap Disinkronkan'}
              </div>
              <h1 className="text-2xl md:text-3xl font-bold">
                Skor Akhir Kamu: <span className="font-mono-num text-[#FBBF24]">{resultSummary.score}%</span>
              </h1>
              <p className="text-sm text-[#CBD8F0] leading-relaxed">
                Menjawab benar{' '}
                <strong className="font-mono-num text-white">
                  {resultSummary.correctCount} dari {activeQuestions.length}
                </strong>{' '}
                soal dalam waktu{' '}
                <strong className="font-mono-num text-white">{formatTimer(elapsedSeconds)}</strong> ·
                Mendapatkan <strong className="font-mono-num text-[#FBBF24]">+{resultSummary.xpEarned} XP</strong>.
              </p>
              <div className="text-sm font-semibold text-[#93C5FD]">
                Status Evaluasi: <span className="text-white">{masteryTone.label}</span>
              </div>
            </div>

            <div className="md:col-span-4 flex flex-col gap-3">
              <button
                onClick={() =>
                  setVideoModalState({
                    questions: activeQuestions,
                    index: 0,
                    title: isDiagnostic ? 'Tryout TKA & Asesmen SMP' : topic?.title || 'Pembahasan',
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                <PlayCircle className="w-4 h-4" />
                Video Pembahasan ({activeQuestions.length} Soal)
              </button>
              <button
                onClick={() => startSession(quizMode)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#071124] font-semibold text-sm transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Ulangi Sesi Ini
              </button>
              <button
                onClick={onBack}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#173263] hover:bg-[#1E4080] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                Kembali ke Daftar Materi
              </button>
            </div>
          </div>

          {resultSummary.newBadges.length > 0 && (
            <div className="mt-6 pt-5 border-t border-[#1E3A6E] text-sm text-[#FDE68A]">
              Lencana baru terbuka:{' '}
              <span className="font-semibold text-white">
                {resultSummary.newBadges.join(', ')}
              </span>
            </div>
          )}
        </section>

        {/* Personalized Advice Box */}
        <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-3">
          <div className="flex items-center gap-2 text-[#0B1730] dark:text-white">
            <Target className="w-5 h-5 text-[#1D4ED8] dark:text-[#38BDF8]" />
            <h2 className="text-lg font-bold">Rekomendasi Belajar Terpersonalisasi</h2>
          </div>
          {resultSummary.weakSubtopics.length > 0 ? (
            <p className="text-sm text-[#334155] dark:text-[#CBD8F0] leading-relaxed">
              Berdasarkan jawabanmu, fokus utama yang paling efektif untuk ditingkatkan sekarang adalah{' '}
              <strong className="text-[#0B1730] dark:text-white">
                {resultSummary.weakSubtopics.join(', ')}
              </strong>
              . Pelajari pembahasan soal di bawah ini, lalu coba Mode Latihan atau Simulasi Interaktif untuk memperkuat intuisi konsepnya.
            </p>
          ) : (
            <p className="text-sm text-[#334155] dark:text-[#CBD8F0] leading-relaxed">
              Luar biasa! Seluruh subtopik sudah dikuasai dengan sangat baik. Kamu sudah siap mengeksplorasi konsep lanjutan yang terhubung di bawah ini.
            </p>
          )}
          {topic && (
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={() => onOpenSimulation(topic.simulationId)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#EFF6FF] dark:bg-[#152544] text-[#132D5E] dark:text-[#93C5FD] text-xs font-semibold hover:opacity-90 cursor-pointer"
              >
                <FlaskConical className="w-4 h-4" />
                Eksplorasi Simulasi Terkait
              </button>
              {topic.advancedConcepts.find((c) => c.linkedTopicId) && (
                <button
                  onClick={() =>
                    onSelectTopic(topic.advancedConcepts.find((c) => c.linkedTopicId)!.linkedTopicId!)
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FEF3C7] dark:bg-[#2B2110] text-[#92400E] dark:text-[#FBBF24] text-xs font-semibold hover:opacity-90 cursor-pointer"
                >
                  Lanjut ke Konsep Lanjutan →
                </button>
              )}
            </div>
          )}
        </section>

        {/* Full Question-by-Question Review */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[#0B1730] dark:text-white">
            Pembahasan Lengkap, Tips Konsep & Keterkaitan Materi
          </h2>

          <div className="space-y-4">
            {activeQuestions.map((q, idx) => {
              const userChoice = answers[idx];
              const isCorrect = userChoice === q.correctIndex;
              const letters = ['A', 'B', 'C', 'D'];

              return (
                <article
                  key={q.id}
                  className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
                      <span className="font-mono-num font-semibold">Soal {idx + 1}</span>
                      {q.isTka && (
                        <>
                          <span className="mx-2" aria-hidden="true">·</span>
                          <strong className="text-[#B45309] dark:text-[#FBBF24]">Soal TKA</strong>
                        </>
                      )}
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{q.subtopic}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span className="capitalize">{q.difficulty}</span>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                        isCorrect
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : 'text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" /> Jawaban Benar
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" /> Perlu Koreksi
                        </>
                      )}
                    </span>
                  </div>

                  <p className="text-base font-semibold text-[#0B1730] dark:text-white leading-relaxed">
                    <MathText text={q.question} />
                  </p>

                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                    <div>
                      <span className="text-[#4A5B7C] dark:text-[#9CB0D4]">Jawaban kamu: </span>
                      <span className="font-semibold text-[#0B1730] dark:text-white">
                        {userChoice !== undefined ? (
                          <>
                            {letters[userChoice]}. <MathText text={q.options[userChoice]} />
                          </>
                        ) : (
                          'Tidak dijawab'
                        )}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#4A5B7C] dark:text-[#9CB0D4]">Kunci jawaban: </span>
                      <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                        {letters[q.correctIndex]}. <MathText text={q.options[q.correctIndex]} />
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#EBF0F7] dark:border-[#1A2D4F] space-y-3 text-sm">
                    <StepByStepSolution question={q} defaultRevealAll />
                    <div>
                      <span className="font-semibold text-[#B45309] dark:text-[#FBBF24]">
                        Petunjuk Bahasa Mudah:{' '}
                      </span>
                      <span className="text-[#334155] dark:text-[#CBD8F0] leading-relaxed">
                        <MathText text={q.conceptTip} />
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
                        <strong className="text-[#132D5E] dark:text-[#93C5FD]">Konsep Dasar:</strong>{' '}
                        <MathText text={q.relatedBasic} />{' '}
                        <span className="mx-1.5" aria-hidden="true">·</span>{' '}
                        <strong className="text-[#132D5E] dark:text-[#93C5FD]">Konsep Lanjutan:</strong>{' '}
                        <MathText text={q.relatedAdvanced} />
                      </div>
                      <button
                        onClick={() =>
                          setVideoModalState({
                            questions: activeQuestions,
                            index: idx,
                            title: isDiagnostic ? 'Tryout TKA & Asesmen SMP' : topic?.title || 'Pembahasan',
                          })
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#0B1936] hover:bg-[#132D5E] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white text-xs font-semibold shrink-0 cursor-pointer"
                      >
                        <PlayCircle className="w-3.5 h-3.5 text-[#FBBF24]" />
                        Tonton Video Pembahasan
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  return null;
};
