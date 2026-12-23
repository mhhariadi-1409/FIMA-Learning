import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  FileSpreadsheet,
  FileText,
  Lightbulb,
  Presentation,
  Search,
} from 'lucide-react';
import {
  OFFICE_PROJECT_META,
  OFFICE_PROJECTS,
  OfficeAppId,
  ProjectLevel,
} from '../data/officeProjectsData';

const PROJECTS_STORAGE_KEY = 'fima_office_projects_v1';
const CHECKS_STORAGE_KEY = 'fima_office_project_checks_v1';

const APP_ICONS: Record<OfficeAppId, React.ComponentType<{ className?: string }>> = {
  word: FileText,
  excel: FileSpreadsheet,
  powerpoint: Presentation,
};

function loadCompletedProjects(): Set<string> {
  try {
    const raw = localStorage.getItem(PROJECTS_STORAGE_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? new Set(arr.map(String)) : new Set();
  } catch {
    return new Set();
  }
}

function saveCompletedProjects(set: Set<string>): void {
  try {
    localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(Array.from(set)));
  } catch {
    // ignore storage errors
  }
}

function loadCheckedItems(): Set<string> {
  try {
    const raw = localStorage.getItem(CHECKS_STORAGE_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? new Set(arr.map(String)) : new Set();
  } catch {
    return new Set();
  }
}

function saveCheckedItems(set: Set<string>): void {
  try {
    localStorage.setItem(CHECKS_STORAGE_KEY, JSON.stringify(Array.from(set)));
  } catch {
    // ignore storage errors
  }
}

export const OfficeProjectsView: React.FC = () => {
  const [activeApp, setActiveApp] = useState<OfficeAppId>('word');
  const [levelFilter, setLevelFilter] = useState<'Semua' | ProjectLevel>('Semua');
  const [query, setQuery] = useState('');
  const [openProjectId, setOpenProjectId] = useState<string>('wd-p01');
  const [completedIds, setCompletedIds] = useState<Set<string>>(() => loadCompletedProjects());
  const [checkedItems, setCheckedItems] = useState<Set<string>>(() => loadCheckedItems());
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const meta = OFFICE_PROJECT_META[activeApp];

  const appCounts = useMemo(() => {
    const res: Record<OfficeAppId, { done: number; total: number }> = {
      word: { done: 0, total: 0 },
      excel: { done: 0, total: 0 },
      powerpoint: { done: 0, total: 0 },
    };
    OFFICE_PROJECTS.forEach((p) => {
      res[p.app].total += 1;
      if (completedIds.has(p.id)) res[p.app].done += 1;
    });
    return res;
  }, [completedIds]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OFFICE_PROJECTS.filter((p) => {
      if (p.app !== activeApp) return false;
      if (levelFilter !== 'Semua' && p.level !== levelFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.goal.toLowerCase().includes(q) ||
        p.keyTip.toLowerCase().includes(q) ||
        p.saveFileName.toLowerCase().includes(q)
      );
    });
  }, [activeApp, levelFilter, query]);

  const activeDone = appCounts[activeApp].done;
  const activeTotal = appCounts[activeApp].total;
  const activePct = activeTotal > 0 ? Math.round((activeDone / activeTotal) * 100) : 0;

  const handleSelectApp = (app: OfficeAppId) => {
    setActiveApp(app);
    setLevelFilter('Semua');
    setQuery('');
    const first = OFFICE_PROJECTS.find((p) => p.app === app);
    if (first) setOpenProjectId(first.id);
  };

  const handleToggleProjectDone = (projectId: string) => {
    setCompletedIds((prev) => {
      const next = new Set(prev);
      if (next.has(projectId)) next.delete(projectId);
      else next.add(projectId);
      saveCompletedProjects(next);
      return next;
    });
  };

  const handleToggleCheck = (key: string) => {
    setCheckedItems((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      saveCheckedItems(next);
      return next;
    });
  };

  const handleCopyExample = async (id: string, lines: string[]) => {
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedId(id);
      setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const getExampleBoxClass = (app: OfficeAppId) => {
    if (app === 'excel') {
      return 'bg-[#062116] text-[#D1FAE5] border-emerald-700/70';
    }
    if (app === 'powerpoint') {
      return 'bg-[#1D120B] text-[#FFEDD5] border-orange-600/60';
    }
    return 'bg-[#0B1936] text-[#E2E8F0] border-[#1E3A6E]';
  };

  const getExampleHeaderClass = (app: OfficeAppId) => {
    if (app === 'excel') return 'text-emerald-300';
    if (app === 'powerpoint') return 'text-amber-300';
    return 'text-[#7DD3FC]';
  };

  const getLevelStyle = (level: ProjectLevel) => {
    if (level === 'Pemula') {
      return 'text-emerald-700 dark:text-emerald-400';
    }
    if (level === 'Menengah') {
      return 'text-[#B45309] dark:text-[#FBBF24]';
    }
    return 'text-rose-700 dark:text-rose-400';
  };

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <section className="rounded-2xl bg-[#0B1936] text-white border border-[#1E3A6E] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-[#FBBF24]">
            52 Contoh Tugas Siap Praktik · Word (25) · Excel (15) · PowerPoint (12)
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold leading-snug">
            Proyek Latihan Mandiri Office (Pemula hingga Mahir)
          </h2>
          <p className="text-xs sm:text-sm text-[#CBD8F0] leading-relaxed max-w-2xl">
            Setiap proyek disertai <strong className="text-white">contoh hasil yang harus dibuat</strong>,
            nama file saran, rumus/tips singkat, langkah kerja, dan daftar cek mandiri sebelum
            ditandai selesai.
          </p>
        </div>

        <div className="rounded-xl bg-[#071124] border border-[#1E3A6E] px-4 py-3 min-w-[220px] space-y-1.5 shrink-0">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#93C5FD] font-semibold">Progres {meta.shortLabel}</span>
            <span className="font-mono-num font-bold text-white">
              {activeDone}/{activeTotal} ({activePct}%)
            </span>
          </div>
          <div className="h-2 rounded-full bg-[#152D5A] overflow-hidden">
            <div
              className="h-full bg-emerald-400 transition-all duration-300"
              style={{ width: `${activePct}%` }}
            />
          </div>
        </div>
      </section>

      {/* 3-App Selector */}
      <div
        role="tablist"
        aria-label="Pilih aplikasi Microsoft Office"
        className="grid sm:grid-cols-3 gap-2.5"
      >
        {(['word', 'excel', 'powerpoint'] as OfficeAppId[]).map((app) => {
          const Icon = APP_ICONS[app];
          const appMeta = OFFICE_PROJECT_META[app];
          const isActive = app === activeApp;
          const counts = appCounts[app];
          return (
            <button
              key={app}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => handleSelectApp(app)}
              className={`text-left px-4 py-3.5 rounded-xl border transition-colors cursor-pointer space-y-1 ${
                isActive
                  ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white border-[#0B1936] dark:border-[#3B82F6]'
                  : 'bg-white dark:bg-[#0E1B33] text-[#1E293B] dark:text-[#CBD8F0] border-[#DCE4F0] dark:border-[#1E335A] hover:border-[#93C5FD]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-bold">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-[#FDE68A]' : appMeta.accentText
                    }`}
                  />
                  {appMeta.label}
                </span>
                <span
                  className={`font-mono-num text-xs font-bold ${
                    isActive ? 'text-[#FDE68A]' : 'text-[#64748B] dark:text-[#9CB0D4]'
                  }`}
                >
                  {counts.done}/{counts.total}
                </span>
              </div>
              <p
                className={`text-[11px] leading-snug line-clamp-1 ${
                  isActive ? 'text-white/80' : 'text-[#64748B] dark:text-[#9CB0D4]'
                }`}
              >
                {appMeta.tagline}
              </p>
            </button>
          );
        })}
      </div>

      {/* Target + Filter Bar */}
      <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-4 space-y-3">
        <p className="text-xs sm:text-sm text-[#334155] dark:text-[#CBD8F0] leading-relaxed">
          <strong className={meta.accentText}>{meta.targetText}</strong>
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {(['Semua', 'Pemula', 'Menengah', 'Mahir'] as const).map((lvl) => {
              const active = levelFilter === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                      : 'bg-[#F1F5F9] dark:bg-[#091428] text-[#334155] dark:text-[#CBD8F0] hover:bg-[#E2E8F0]'
                  }`}
                >
                  {lvl}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari tugas (misal: surat, kas, IF)..."
              className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#F8FAFC] dark:bg-[#091428] border border-[#CBD5E1] dark:border-[#2D5194] text-xs text-[#0B1730] dark:text-white focus:outline-none focus:border-[#2563EB]"
            />
          </div>
        </div>
      </div>

      {/* Project List */}
      <section className="space-y-3" aria-label="Daftar proyek latihan Office">
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-dashed border-[#CBD5E1] dark:border-[#2D5194] p-8 text-center text-xs sm:text-sm text-[#64748B] dark:text-[#9CB0D4]">
            Tidak ada proyek yang cocok dengan pencarian &ldquo;{query}&rdquo;.
          </div>
        ) : (
          filteredProjects.map((project) => {
            const isOpen = openProjectId === project.id;
            const isDone = completedIds.has(project.id);
            const numLabel = String(project.number).padStart(2, '0');

            return (
              <article
                key={project.id}
                className={`rounded-2xl bg-white dark:bg-[#0E1B33] border overflow-hidden transition-colors ${
                  isDone
                    ? 'border-emerald-300 dark:border-emerald-700/80'
                    : 'border-[#DCE4F0] dark:border-[#1E335A]'
                }`}
              >
                {/* Accordion Header */}
                <button
                  type="button"
                  onClick={() => setOpenProjectId(isOpen ? '' : project.id)}
                  className="w-full text-left px-5 py-3.5 flex items-center justify-between gap-3 cursor-pointer hover:bg-[#F8FAFC] dark:hover:bg-[#13223F] transition-colors"
                >
                  <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                    <span
                      className={`font-mono-num text-xs font-extrabold w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        isDone
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#EEF2F9] dark:bg-[#152544] text-[#132D5E] dark:text-[#38BDF8]'
                      }`}
                    >
                      {isDone ? '✓' : numLabel}
                    </span>
                    <div className="min-w-0 space-y-0.5">
                      <div className="text-[11px] font-semibold flex flex-wrap items-center gap-1.5">
                        <span className={getLevelStyle(project.level)}>
                          {project.level}
                        </span>
                        <span className="text-[#64748B] dark:text-[#9CB0D4]">
                          · ± {project.estimatedMinutes} menit ·{' '}
                          <code className="font-mono text-[10px]">{project.saveFileName}</code>
                          {isDone ? ' · Selesai' : ''}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-[#0B1730] dark:text-white leading-snug">
                        {project.title}
                      </h3>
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
                  <div className="px-5 pb-5 pt-2 border-t border-[#EBF0F7] dark:border-[#1A2D4F] space-y-4">
                    <p className="text-xs sm:text-sm text-[#334155] dark:text-[#CBD8F0] leading-relaxed">
                      <strong>Target:</strong> {project.goal}
                    </p>

                    {/* Concrete Visual Example of What to Build */}
                    <div
                      className={`rounded-xl border p-4 space-y-2 ${getExampleBoxClass(
                        project.app
                      )}`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`text-xs font-bold ${getExampleHeaderClass(project.app)}`}
                        >
                          {project.exampleTitle} (Tiru Bentuk Ini!)
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopyExample(project.id, project.exampleLines)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-white cursor-pointer"
                        >
                          <Copy className="w-3 h-3" />
                          {copiedId === project.id ? 'Tersalin!' : 'Salin Contoh'}
                        </button>
                      </div>
                      <pre className="overflow-x-auto text-xs font-mono leading-relaxed bg-black/30 rounded-lg p-3.5 border border-white/10">
                        {project.exampleLines.join('\n')}
                      </pre>
                    </div>

                    {/* Key Formula / Tip */}
                    <div className="rounded-xl bg-[#FFFBEB] dark:bg-[#171A12] border border-[#F59E0B]/40 p-3.5 flex items-start gap-2.5">
                      <Lightbulb className="w-4 h-4 text-[#D97706] dark:text-[#FBBF24] shrink-0 mt-0.5" />
                      <p className="text-xs text-[#78350F] dark:text-[#FDE68A] leading-relaxed">
                        <strong>Rumus / Tips Cepat:</strong> {project.keyTip}
                      </p>
                    </div>

                    {/* Steps + Self-Checklist */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#091428] border border-[#E2E8F0] dark:border-[#1E335A] p-4 space-y-2">
                        <div className="text-xs font-bold text-[#0B1730] dark:text-white">
                          Langkah Pengerjaan
                        </div>
                        <ol className="space-y-1.5 text-xs text-[#334155] dark:text-[#CBD8F0] leading-relaxed list-decimal pl-4">
                          {project.steps.map((s, idx) => (
                            <li key={idx}>{s}</li>
                          ))}
                        </ol>
                      </div>

                      <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#091428] border border-[#E2E8F0] dark:border-[#1E335A] p-4 space-y-2">
                        <div className="text-xs font-bold text-[#0B1730] dark:text-white">
                          Cek Hasilmu Sendiri
                        </div>
                        <div className="space-y-2">
                          {project.checklist.map((item, idx) => {
                            const key = `${project.id}-${idx}`;
                            const checked = checkedItems.has(key);
                            return (
                              <label
                                key={key}
                                className="flex items-start gap-2 text-xs text-[#334155] dark:text-[#CBD8F0] cursor-pointer leading-relaxed"
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => handleToggleCheck(key)}
                                  className="mt-0.5 accent-emerald-600 cursor-pointer shrink-0"
                                />
                                <span className={checked ? 'line-through opacity-70' : ''}>
                                  {item}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end pt-1">
                      <button
                        type="button"
                        onClick={() => handleToggleProjectDone(project.id)}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                          isDone
                            ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                            : 'bg-[#0B1936] hover:bg-[#173263] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>{isDone ? 'Proyek Selesai ✓' : 'Tandai Proyek Selesai'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })
        )}
      </section>
    </div>
  );
};
