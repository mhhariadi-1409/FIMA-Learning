import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileSpreadsheet,
  FileText,
  FolderKanban,
  Keyboard,
  Lightbulb,
  ListChecks,
  Monitor,
  Presentation,
  Sparkles,
} from 'lucide-react';
import {
  COMPUTER_TRACKS,
  ComputerTrackId,
} from '../data/computerOfficeData';
import { TenFingerTypingLab } from './TenFingerTypingLab';
import { ComputerPracticeMissions } from './ComputerPracticeMissions';
import { OfficeProjectsView } from './OfficeProjectsView';

const PROGRESS_STORAGE_KEY = 'fima_komputer_progress_v1';

const TRACK_ICONS: Record<ComputerTrackId, React.ComponentType<{ className?: string }>> = {
  dasar: Monitor,
  word: FileText,
  excel: FileSpreadsheet,
  powerpoint: Presentation,
  mengetik: Keyboard,
};

function loadCompletedLessons(): Set<string> {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? new Set(arr.map(String)) : new Set();
  } catch {
    return new Set();
  }
}

function saveCompletedLessons(set: Set<string>): void {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(Array.from(set)));
  } catch {
    // ignore storage errors
  }
}

/** Lightweight inline formatter for **bold** and `code` snippets in lesson copy. */
function RichInline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={idx} className="font-bold text-[#0B1730] dark:text-white">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <code
              key={idx}
              className="px-1.5 py-0.5 rounded bg-[#E8EEF7] dark:bg-[#152544] font-mono text-[0.9em] font-semibold text-[#132D5E] dark:text-[#7DD3FC]"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}

export const ComputerOfficeView: React.FC = () => {
  const [viewMode, setViewMode] = useState<'latihan' | 'proyek' | 'materi'>('proyek');
  const [activeTrackId, setActiveTrackId] = useState<ComputerTrackId>('dasar');
  const [completedIds, setCompletedIds] = useState<Set<string>>(() => loadCompletedLessons());
  const [openLessonId, setOpenLessonId] = useState<string>('kd-0');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const activeTrack = useMemo(
    () => COMPUTER_TRACKS.find((t) => t.id === activeTrackId) || COMPUTER_TRACKS[0],
    [activeTrackId]
  );

  const totalLessons = useMemo(
    () => COMPUTER_TRACKS.reduce((sum, t) => sum + t.lessons.length, 0),
    []
  );

  const totalDone = useMemo(() => {
    let count = 0;
    COMPUTER_TRACKS.forEach((t) =>
      t.lessons.forEach((l) => {
        if (completedIds.has(l.id)) count += 1;
      })
    );
    return count;
  }, [completedIds]);

  const trackDone = useMemo(
    () => activeTrack.lessons.filter((l) => completedIds.has(l.id)).length,
    [activeTrack, completedIds]
  );

  const overallPct = totalLessons > 0 ? Math.round((totalDone / totalLessons) * 100) : 0;

  const handleSelectTrack = (id: ComputerTrackId) => {
    setActiveTrackId(id);
    const nextTrack = COMPUTER_TRACKS.find((t) => t.id === id);
    if (nextTrack?.lessons[0]) {
      setOpenLessonId(nextTrack.lessons[0].id);
    }
  };

  const handleToggleDone = (lessonId: string) => {
    setCompletedIds((prev) => {
      const next = new Set(prev);
      if (next.has(lessonId)) {
        next.delete(lessonId);
      } else {
        next.add(lessonId);
      }
      saveCompletedLessons(next);
      return next;
    });
  };

  const trackQuizScore = useMemo(() => {
    const answered = activeTrack.quickQuiz.filter((q) => quizAnswers[q.id] !== undefined);
    if (answered.length === 0) return null;
    const correct = answered.filter((q) => quizAnswers[q.id] === q.correctIndex).length;
    return { answered: answered.length, total: activeTrack.quickQuiz.length, correct };
  }, [activeTrack, quizAnswers]);

  return (
    <div className="space-y-6">
      {/* Top Page Title + Overall Progress */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
            Keterampilan Digital Anak SD &amp; SMP · Dari Nol Hingga Siap Tugas Sekolah
          </p>
          <h1 className="text-2xl md:text-3xl font-extrabold text-[#0B1730] dark:text-white leading-snug">
            Komputer Dasar, Microsoft Office &amp; Mengetik 10 Jari
          </h1>
          <p className="text-xs sm:text-sm text-[#4A5B7C] dark:text-[#CBD8F0] max-w-3xl leading-relaxed">
            Latihan praktik berurutan dari membuat folder, membuka &amp; menghapus file, mengoperasikan
            Word/Excel/PowerPoint, panduan bergambar, tips mengetik 10 jari, hingga kuis kilat.
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] px-4 py-3 min-w-[210px] space-y-1.5 shrink-0">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#4A5B7C] dark:text-[#9CB0D4]">
              Progres Materi
            </span>
            <span className="font-mono-num font-bold text-[#132D5E] dark:text-[#38BDF8]">
              {totalDone}/{totalLessons} ({overallPct}%)
            </span>
          </div>
          <div className="h-2 rounded-full bg-[#E8EEF7] dark:bg-[#152544] overflow-hidden">
            <div
              className="h-full bg-emerald-600 dark:bg-emerald-400 transition-all duration-300"
              style={{ width: `${overallPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Mode Switcher: Sequential Hands-On Practice vs Study Guides */}
      <div
        role="tablist"
        aria-label="Pilih mode belajar komputer"
        className="inline-flex flex-wrap gap-2 p-1.5 rounded-2xl bg-[#EEF2F9] dark:bg-[#0B1730] border border-[#DCE4F0] dark:border-[#1E335A]"
      >
        <button
          role="tab"
          type="button"
          aria-selected={viewMode === 'latihan'}
          onClick={() => setViewMode('latihan')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            viewMode === 'latihan'
              ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
              : 'text-[#334155] dark:text-[#CBD8F0] hover:bg-white/70 dark:hover:bg-[#152544]'
          }`}
        >
          <ListChecks className={`w-4 h-4 shrink-0 ${viewMode === 'latihan' ? 'text-[#FDE68A]' : 'text-[#1D4ED8] dark:text-[#38BDF8]'}`} />
          <span>Latihan Berurutan (13 Misi)</span>
        </button>

        <button
          role="tab"
          type="button"
          aria-selected={viewMode === 'proyek'}
          onClick={() => setViewMode('proyek')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            viewMode === 'proyek'
              ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
              : 'text-[#334155] dark:text-[#CBD8F0] hover:bg-white/70 dark:hover:bg-[#152544]'
          }`}
        >
          <FolderKanban className={`w-4 h-4 shrink-0 ${viewMode === 'proyek' ? 'text-[#FDE68A]' : 'text-[#1D4ED8] dark:text-[#38BDF8]'}`} />
          <span>Proyek Tugas (52 Contoh)</span>
        </button>

        <button
          role="tab"
          type="button"
          aria-selected={viewMode === 'materi'}
          onClick={() => setViewMode('materi')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            viewMode === 'materi'
              ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
              : 'text-[#334155] dark:text-[#CBD8F0] hover:bg-white/70 dark:hover:bg-[#152544]'
          }`}
        >
          <BookOpen className={`w-4 h-4 shrink-0 ${viewMode === 'materi' ? 'text-[#FDE68A]' : 'text-[#1D4ED8] dark:text-[#38BDF8]'}`} />
          <span>Panduan Materi &amp; 10 Jari</span>
        </button>
      </div>

      {viewMode === 'latihan' ? (
        <ComputerPracticeMissions />
      ) : viewMode === 'proyek' ? (
        <OfficeProjectsView />
      ) : (
        <div className="space-y-6">
      {/* 5-Track Navigation Grid */}
      <div
        role="tablist"
        aria-label="Pilih modul komputer dan Office"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5"
      >
        {COMPUTER_TRACKS.map((track) => {
          const Icon = TRACK_ICONS[track.id];
          const isActive = track.id === activeTrackId;
          const done = track.lessons.filter((l) => completedIds.has(l.id)).length;
          return (
            <button
              key={track.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => handleSelectTrack(track.id)}
              className={`text-left px-3.5 py-3 rounded-xl border transition-colors cursor-pointer space-y-1.5 ${
                isActive
                  ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white border-[#0B1936] dark:border-[#3B82F6]'
                  : 'bg-white dark:bg-[#0E1B33] text-[#1E293B] dark:text-[#CBD8F0] border-[#DCE4F0] dark:border-[#1E335A] hover:border-[#93C5FD]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-[#FDE68A]' : 'text-[#1D4ED8] dark:text-[#38BDF8]'
                  }`}
                />
                <span
                  className={`font-mono-num text-[11px] font-semibold ${
                    isActive ? 'text-white/90' : 'text-[#64748B] dark:text-[#9CB0D4]'
                  }`}
                >
                  {done}/{track.lessons.length}
                </span>
              </div>
              <div className="text-xs sm:text-sm font-bold leading-tight whitespace-nowrap truncate">
                {track.shortTitle}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Track Hero Banner with Custom Illustration */}
      <section
        className={`rounded-2xl overflow-hidden border text-white grid lg:grid-cols-12 ${activeTrack.accentBg} ${activeTrack.accentBorder}`}
      >
        <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-center space-y-3">
          <div className={`text-xs font-semibold ${activeTrack.accentText}`}>
            Modul {activeTrack.shortTitle} · {trackDone}/{activeTrack.lessons.length} Materi
            Dipraktikkan
          </div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold leading-snug">
            {activeTrack.title}
          </h2>
          <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
            {activeTrack.subtitle}
          </p>
          <div className="pt-2 border-t border-white/15 text-xs text-[#FDE68A] leading-relaxed">
            <strong>Target Kemampuan:</strong> {activeTrack.targetOutcome}
          </div>
        </div>

        <div className="lg:col-span-5 bg-black/20 flex items-center justify-center p-3 sm:p-4">
          <img
            src={activeTrack.heroImage}
            alt={activeTrack.heroAlt}
            className="w-full h-52 sm:h-60 lg:h-full max-h-72 object-cover rounded-xl border border-white/15"
          />
        </div>
      </section>

      {/* Interactive 10-Finger Keyboard Lab (Shown prominently in Mengetik 10 Jari track) */}
      {activeTrack.id === 'mengetik' && <TenFingerTypingLab />}

      {/* Sequential Lesson Accordion Cards */}
      <section className="space-y-3.5" aria-label="Urutan materi belajar">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base sm:text-lg font-bold text-[#0B1730] dark:text-white">
            Urutan Materi {activeTrack.shortTitle} ({activeTrack.lessons.length} Langkah)
          </h3>
          <span className="text-xs text-[#64748B] dark:text-[#9CB0D4]">
            Klik tiap langkah untuk membuka panduan, tips &amp; contoh nyata
          </span>
        </div>

        {activeTrack.lessons.map((lesson) => {
          const isOpen = openLessonId === lesson.id;
          const isDone = completedIds.has(lesson.id);

          return (
            <article
              key={lesson.id}
              className={`rounded-2xl bg-white dark:bg-[#0E1B33] border overflow-hidden transition-colors ${
                isDone
                  ? 'border-emerald-300 dark:border-emerald-700/80'
                  : 'border-[#DCE4F0] dark:border-[#1E335A]'
              }`}
            >
              {/* Accordion Header */}
              <button
                type="button"
                onClick={() => setOpenLessonId(isOpen ? '' : lesson.id)}
                className="w-full text-left px-5 py-4 flex items-center justify-between gap-3 cursor-pointer hover:bg-[#F8FAFC] dark:hover:bg-[#13223F] transition-colors"
              >
                <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                  <span
                    className={`font-mono-num text-xs font-extrabold w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      isDone
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#EEF2F9] dark:bg-[#152544] text-[#132D5E] dark:text-[#38BDF8]'
                    }`}
                  >
                    {isDone ? '✓' : `0${lesson.order}`}
                  </span>
                  <div className="min-w-0 space-y-0.5">
                    <div className="text-[11px] font-medium text-[#64748B] dark:text-[#9CB0D4]">
                      {lesson.level} · ± {lesson.estimatedMinutes} menit
                      {isDone ? ' · Sudah dipraktikkan' : ''}
                    </div>
                    <h4 className="text-sm sm:text-base font-bold text-[#0B1730] dark:text-white leading-snug">
                      {lesson.title}
                    </h4>
                  </div>
                </div>

                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-[#64748B] shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#64748B] shrink-0" />
                )}
              </button>

              {/* Accordion Body */}
              {isOpen && (
                <div className="px-5 pb-6 pt-2 border-t border-[#EBF0F7] dark:border-[#1A2D4F] space-y-5">
                  <div className="space-y-1.5">
                    <div className="text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
                      Tujuan: {lesson.goal}
                    </div>
                    <p className="text-sm text-[#334155] dark:text-[#CBD8F0] leading-relaxed">
                      <RichInline text={lesson.explanation} />
                    </p>
                  </div>

                  {/* Ordered Practical Steps */}
                  <div className="grid md:grid-cols-2 gap-3">
                    {lesson.steps.map((step, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-[#F8FAFC] dark:bg-[#091428] border border-[#E2E8F0] dark:border-[#1E335A] p-4 space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#0B1730] dark:text-white">
                            <span className="font-mono-num text-[#1D4ED8] dark:text-[#38BDF8] mr-1.5">
                              {idx + 1}.
                            </span>
                            {step.title}
                          </span>
                          {step.shortcut && (
                            <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#DBEAFE] dark:bg-[#1E3A6E] text-[#1E3A8A] dark:text-[#BFDBFE] whitespace-nowrap shrink-0">
                              {step.shortcut}
                            </span>
                          )}
                        </div>
                        <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#CBD8F0] leading-relaxed">
                          <RichInline text={step.detail} />
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Real School Example */}
                  <div className="rounded-xl bg-[#0B1936] text-white border border-[#1E3A6E] p-4 sm:p-5 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-xs font-bold text-[#FBBF24]">
                        Contoh Praktik: {lesson.example.title}
                      </div>
                      <span className="text-[11px] text-[#93C5FD]">
                        {lesson.example.scenario}
                      </span>
                    </div>
                    <pre className="overflow-x-auto text-xs font-mono leading-relaxed text-[#E2E8F0] bg-[#060E20] rounded-lg p-3.5 border border-[#1E3A6E]">
                      {lesson.example.previewLines.join('\n')}
                    </pre>
                    <p className="text-xs text-[#CBD8F0] leading-relaxed">
                      <strong className="text-emerald-300">Hasil: </strong>
                      {lesson.example.resultNote}
                    </p>
                  </div>

                  {/* Tips & Common Mistake */}
                  <div className="grid sm:grid-cols-2 gap-3.5">
                    <div className="rounded-xl bg-emerald-50/80 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-800/60 p-4 space-y-1.5">
                      <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                        <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                        <span>Tips Pintar</span>
                      </div>
                      <ul className="space-y-1 text-xs text-emerald-950 dark:text-emerald-100 leading-relaxed list-disc pl-4">
                        {lesson.tips.map((tip, idx) => (
                          <li key={idx}>
                            <RichInline text={tip} />
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800/60 p-4 space-y-1.5">
                      <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        <span>Hindari Kesalahan Ini</span>
                      </div>
                      <p className="text-xs text-amber-950 dark:text-amber-100 leading-relaxed">
                        <RichInline text={lesson.commonMistake} />
                      </p>
                    </div>
                  </div>

                  {/* Complete Practice Button */}
                  <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => handleToggleDone(lesson.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        isDone
                          ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                          : 'bg-[#0B1936] hover:bg-[#173263] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>
                        {isDone ? 'Sudah Dipraktikkan ✓' : 'Tandai Sudah Dipraktikkan'}
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </section>

      {/* Quick Check Quiz for Active Track */}
      <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-0.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309] dark:text-[#FBBF24]">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>Cek Pemahaman Cepat</span>
            </div>
            <h3 className="text-base sm:text-lg font-bold text-[#0B1730] dark:text-white">
              Kuis Kilat {activeTrack.shortTitle}
            </h3>
          </div>
          {trackQuizScore && (
            <span className="font-mono-num text-xs font-bold text-[#132D5E] dark:text-[#38BDF8]">
              Benar {trackQuizScore.correct} dari {trackQuizScore.answered} terjawab (total{' '}
              {trackQuizScore.total} soal)
            </span>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {activeTrack.quickQuiz.map((q, idx) => {
            const chosen = quizAnswers[q.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = isAnswered && chosen === q.correctIndex;

            return (
              <div
                key={q.id}
                className="rounded-xl bg-[#F8FAFC] dark:bg-[#091428] border border-[#E2E8F0] dark:border-[#1E335A] p-4 space-y-3"
              >
                <p className="text-xs sm:text-sm font-bold text-[#0B1730] dark:text-white leading-snug">
                  <span className="font-mono-num text-[#1D4ED8] dark:text-[#38BDF8] mr-1">
                    {idx + 1}.
                  </span>
                  {q.question}
                </p>

                <div className="space-y-1.5">
                  {q.options.map((opt, optIdx) => {
                    const isPicked = chosen === optIdx;
                    const isRightOpt = optIdx === q.correctIndex;
                    let cls =
                      'bg-white dark:bg-[#0E1B33] border-[#DCE4F0] dark:border-[#1E335A] text-[#334155] dark:text-[#CBD8F0] hover:border-[#93C5FD]';
                    if (isAnswered) {
                      if (isRightOpt) {
                        cls =
                          'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold';
                      } else if (isPicked) {
                        cls =
                          'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-900 dark:text-rose-200';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() =>
                          setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={`w-full text-left px-3 py-2 rounded-lg border text-xs transition-colors cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <p
                    className={`text-xs leading-relaxed ${
                      isCorrect
                        ? 'text-emerald-800 dark:text-emerald-300'
                        : 'text-amber-800 dark:text-amber-300'
                    }`}
                  >
                    <strong>{isCorrect ? 'Tepat! ' : 'Belum tepat — '}</strong>
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
        </div>
      )}
    </div>
  );
};
