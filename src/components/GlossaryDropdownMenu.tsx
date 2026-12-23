import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  ChevronDown,
  ChevronUp,
  Layers,
  Sparkles,
} from 'lucide-react';
import { LEARNING_TOPICS } from '../data/curriculum';
import {
  GLOSSARY_CATEGORY_LABELS,
  GLOSSARY_ENTRIES,
  GlossaryCategory,
  GlossaryEntry,
} from '../data/glossaryData';
import { MathText } from './MathText';

interface GlossaryHeaderDropdownProps {
  isActive: boolean;
  activeCategory: GlossaryCategory | 'semua';
  onSelectCategory: (category: GlossaryCategory | 'semua') => void;
}

export const GlossaryHeaderDropdown: React.FC<GlossaryHeaderDropdownProps> = ({
  isActive,
  activeCategory,
  onSelectCategory,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const menuCategories: { id: GlossaryCategory | 'semua'; label: string; count: number }[] = [
    {
      id: 'fisika',
      label: 'Istilah Fisika',
      count: GLOSSARY_ENTRIES.filter((e) => e.category === 'fisika').length,
    },
    {
      id: 'matematika',
      label: 'Istilah Matematika',
      count: GLOSSARY_ENTRIES.filter((e) => e.category === 'matematika').length,
    },
    {
      id: 'sains',
      label: 'Istilah Sains',
      count: GLOSSARY_ENTRIES.filter((e) => e.category === 'sains').length,
    },
    {
      id: 'umum',
      label: 'Istilah Umum Platform',
      count: GLOSSARY_ENTRIES.filter((e) => e.category === 'umum').length,
    },
    {
      id: 'semua',
      label: 'Semua Glosarium (A–Z)',
      count: GLOSSARY_ENTRIES.length,
    },
  ];

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        className={`inline-flex items-center gap-1 py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          isActive
            ? 'border-[#38BDF8] text-white font-bold'
            : 'border-transparent text-[#CBD8F0] hover:text-white'
        }`}
      >
        <span>Glosarium</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div
          role="menu"
          className="absolute left-0 top-full mt-2.5 w-64 rounded-xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#24447E] shadow-xl py-2 z-50"
        >
          <div className="px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-[#93C5FD] border-b border-[#EBF0F7] dark:border-[#1E335A]">
            Pilih Kategori Glosarium (A–Z)
          </div>
          {menuCategories.map((cat) => {
            const selected = isActive && activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="menuitem"
                onClick={() => {
                  onSelectCategory(cat.id);
                  setIsOpen(false);
                }}
                className={`w-full px-3.5 py-2.5 text-left text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                  selected
                    ? 'bg-[#EFF6FF] dark:bg-[#173263] text-[#1D4ED8] dark:text-[#38BDF8]'
                    : 'text-[#0B1730] dark:text-[#E2E8F0] hover:bg-[#F8FAFC] dark:hover:bg-[#132544]'
                }`}
              >
                <span>{cat.label}</span>
                <span className="font-mono-num text-[11px] text-[#64748B] dark:text-[#9CB0D4]">
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

interface GlossaryDropdownViewProps {
  selectedCategory: GlossaryCategory | 'semua';
  onChangeCategory: (category: GlossaryCategory | 'semua') => void;
  onSelectTopic: (topicId: string) => void;
}

export const GlossaryDropdownView: React.FC<GlossaryDropdownViewProps> = ({
  selectedCategory,
  onChangeCategory,
  onSelectTopic,
}) => {
  const sortedEntries = useMemo(() => {
    const base =
      selectedCategory === 'semua'
        ? GLOSSARY_ENTRIES
        : GLOSSARY_ENTRIES.filter((entry) => entry.category === selectedCategory);
    return [...base].sort((a, b) =>
      a.term.localeCompare(b.term, 'id', { sensitivity: 'base' })
    );
  }, [selectedCategory]);

  const [selectedTermId, setSelectedTermId] = useState<string>(
    () => sortedEntries[0]?.id || ''
  );
  const [expandedRowId, setExpandedRowId] = useState<string | null>(null);

  useEffect(() => {
    if (sortedEntries.length > 0) {
      const stillExists = sortedEntries.some((e) => e.id === selectedTermId);
      if (!stillExists) {
        setSelectedTermId(sortedEntries[0].id);
      }
      setExpandedRowId(null);
    }
  }, [sortedEntries, selectedTermId]);

  const activeEntry: GlossaryEntry | undefined = useMemo(
    () => sortedEntries.find((e) => e.id === selectedTermId) || sortedEntries[0],
    [sortedEntries, selectedTermId]
  );

  const topicTitleMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const t of LEARNING_TOPICS) {
      map[t.id] = t.title;
    }
    return map;
  }, []);

  const renderEntryDetail = (entry: GlossaryEntry) => (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
            {GLOSSARY_CATEGORY_LABELS[entry.category]}
          </div>
          <h3 className="text-xl font-bold text-[#0B1730] dark:text-white flex flex-wrap items-center gap-2.5">
            <span>{entry.term}</span>
            {entry.symbolOrAbbr && (
              <span className="font-math text-sm font-bold px-2.5 py-0.5 rounded-lg bg-[#FEF3C7] dark:bg-[#452707] text-[#B45309] dark:text-[#FBBF24]">
                {entry.symbolOrAbbr}
              </span>
            )}
          </h3>
        </div>
      </div>

      <p className="text-sm md:text-base text-[#1E293B] dark:text-[#E2E8F0] leading-relaxed">
        <MathText text={entry.definition} />
      </p>

      {entry.symbolOrigin && (
        <div className="rounded-xl bg-[#FFFBEB] dark:bg-[#23190B] border border-[#FDE68A] dark:border-[#78350F] px-4 py-3 text-xs sm:text-sm text-[#78350F] dark:text-[#FDE68A] leading-relaxed">
          <strong className="font-bold">Asal Huruf &amp; Simbol: </strong>
          {entry.symbolOrigin}
        </div>
      )}

      {/* Terkait Konsep Apa Saja */}
      <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#0B162C] border border-[#DCE4F0] dark:border-[#1E335A] p-4 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold text-[#0B1730] dark:text-[#93C5FD]">
          <Layers className="w-4 h-4 text-[#1D4ED8] dark:text-[#38BDF8]" />
          <span>Terkait Konsep Apa Saja:</span>
        </div>
        <ul className="grid sm:grid-cols-2 gap-1.5 text-xs sm:text-sm text-[#334155] dark:text-[#CBD8F0]">
          {entry.relatedConcepts.map((concept, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="font-mono-num text-xs font-bold text-[#F59E0B] mt-0.5">
                •
              </span>
              <span>
                <MathText text={concept} />
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Contoh Nyata */}
      <div className="rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 p-4 flex items-start gap-2.5">
        <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 leading-relaxed">
          <strong className="font-bold">Contoh Nyata: </strong>
          <MathText text={entry.example} />
        </div>
      </div>

      {/* Shortcut ke Bab Terkait */}
      {entry.relatedTopicIds && entry.relatedTopicIds.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs font-semibold text-[#64748B] dark:text-[#9CB0D4]">
            Buka bab terkait:
          </span>
          {entry.relatedTopicIds.map((topicId) => {
            const title = topicTitleMap[topicId];
            if (!title) return null;
            return (
              <button
                key={topicId}
                type="button"
                onClick={() => onSelectTopic(topicId)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B1936] hover:bg-[#132D5E] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>{title}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header Banner */}
      <section className="rounded-2xl bg-[#0B1936] text-white border border-[#1E3A6E] p-6 md:p-8 space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#93C5FD]">
          <BookMarked className="w-4 h-4 text-[#FBBF24]" />
          <span>Glosarium Terstruktur FIMA Learning ID · Urut Abjad A–Z</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-balance">
          Glosarium Istilah Fisika, Matematika, Sains &amp; Platform
        </h1>
        <p className="text-sm text-[#CBD8F0] leading-relaxed max-w-3xl">
          Pilih kategori dan istilah dari menu dropdown di bawah (disusun berurutan sesuai abjad A–Z) untuk membaca arti sederhana beserta daftar konsep yang terkait.
        </p>
      </section>

      {/* Dual Dropdown Selector Panel */}
      <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 md:p-6 space-y-5">
        <div className="grid md:grid-cols-2 gap-4">
          {/* Dropdown 1: Kategori */}
          <div className="space-y-1.5">
            <label
              htmlFor="glossary-category-select"
              className="block text-xs font-bold text-[#0B1730] dark:text-[#93C5FD]"
            >
              1. Pilih Kategori Istilah
            </label>
            <select
              id="glossary-category-select"
              value={selectedCategory}
              onChange={(e) =>
                onChangeCategory(e.target.value as GlossaryCategory | 'semua')
              }
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#0B162C] border border-[#CBD5E1] dark:border-[#244073] text-sm font-semibold text-[#0B1730] dark:text-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            >
              <option value="semua">
                Semua Kategori A–Z ({GLOSSARY_ENTRIES.length} istilah)
              </option>
              <option value="fisika">
                Istilah Fisika ({GLOSSARY_ENTRIES.filter((i) => i.category === 'fisika').length} istilah)
              </option>
              <option value="matematika">
                Istilah Matematika ({GLOSSARY_ENTRIES.filter((i) => i.category === 'matematika').length} istilah)
              </option>
              <option value="sains">
                Istilah Sains ({GLOSSARY_ENTRIES.filter((i) => i.category === 'sains').length} istilah)
              </option>
              <option value="umum">
                Istilah Umum Platform ({GLOSSARY_ENTRIES.filter((i) => i.category === 'umum').length} istilah)
              </option>
            </select>
          </div>

          {/* Dropdown 2: Pilih Istilah Urut Abjad A-Z */}
          <div className="space-y-1.5">
            <label
              htmlFor="glossary-term-select"
              className="block text-xs font-bold text-[#0B1730] dark:text-[#93C5FD]"
            >
              2. Pilih Istilah (Berurutan Abjad A–Z)
            </label>
            <select
              id="glossary-term-select"
              value={activeEntry?.id || ''}
              onChange={(e) => setSelectedTermId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#0B162C] border border-[#CBD5E1] dark:border-[#244073] text-sm font-semibold text-[#0B1730] dark:text-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            >
              {sortedEntries.map((entry) => {
                const firstLetter = entry.term.charAt(0).toUpperCase();
                return (
                  <option key={entry.id} value={entry.id}>
                    [{firstLetter}] {entry.term}
                    {entry.symbolOrAbbr ? ` (${entry.symbolOrAbbr})` : ''}
                  </option>
                );
              })}
            </select>
          </div>
        </div>

        {/* Active Dropdown Entry Result Card */}
        {activeEntry && (
          <div className="pt-4 border-t border-[#EBF0F7] dark:border-[#1E335A]">
            {renderEntryDetail(activeEntry)}
          </div>
        )}
      </section>

      {/* Alphabetical Dropdown Accordion List (A–Z) */}
      <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 md:p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#EBF0F7] dark:border-[#1E335A]">
          <h2 className="text-base md:text-lg font-bold text-[#0B1730] dark:text-white">
            Daftar Dropdown Abjad A–Z · {GLOSSARY_CATEGORY_LABELS[selectedCategory]}
          </h2>
          <span className="font-mono-num text-xs font-semibold text-[#64748B] dark:text-[#9CB0D4]">
            {sortedEntries.length} istilah terurut abjad
          </span>
        </div>

        <div className="divide-y divide-[#EBF0F7] dark:divide-[#1A2D4F]">
          {sortedEntries.map((entry) => {
            const isExpanded = expandedRowId === entry.id;
            const firstLetter = entry.term.charAt(0).toUpperCase();
            return (
              <div key={entry.id} className="py-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setExpandedRowId((prev) => (prev === entry.id ? null : entry.id));
                    setSelectedTermId(entry.id);
                  }}
                  aria-expanded={isExpanded}
                  className="w-full py-2.5 px-3 rounded-xl hover:bg-[#F8FAFC] dark:hover:bg-[#132544] flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
                >
                  <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                    <span className="font-mono-num text-xs font-bold w-6 h-6 rounded-md bg-[#DBEAFE] dark:bg-[#1E3A6E] text-[#1D4ED8] dark:text-[#93C5FD] flex items-center justify-center shrink-0">
                      {firstLetter}
                    </span>
                    <span className="text-sm font-bold text-[#0B1730] dark:text-white">
                      {entry.term}
                    </span>
                    {entry.symbolOrAbbr && (
                      <span className="font-math text-xs font-semibold text-[#B45309] dark:text-[#FBBF24]">
                        ({entry.symbolOrAbbr})
                      </span>
                    )}
                    <span className="text-[11px] text-[#64748B] dark:text-[#9CB0D4]">
                      · {entry.relatedConcepts.slice(0, 2).join(', ')}
                    </span>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-[#1D4ED8] dark:text-[#38BDF8] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#64748B] dark:text-[#9CB0D4] shrink-0" />
                  )}
                </button>

                {isExpanded && (
                  <div className="mt-2 mb-3 mx-2 sm:mx-3 p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#0B162C] border border-[#DCE4F0] dark:border-[#1E335A]">
                    {renderEntryDetail(entry)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
