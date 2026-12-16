import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import { MATH_PHYSICS_SYMBOLS, MathPhysicsSymbolItem } from '../data/glossaryData';
import { MathFormula } from './MathText';

interface MathPhysicsSymbolsStripProps {
  onOpenGlossary?: () => void;
  onOpenTopic?: (topicId: string) => void;
  className?: string;
}

type StripFilter = 'all' | 'konstanta' | 'rumus' | 'simbol' | 'matematika' | 'fisika';

export const MathPhysicsSymbolsStrip: React.FC<MathPhysicsSymbolsStripProps> = ({
  onOpenGlossary,
  onOpenTopic,
  className = '',
}) => {
  const [filter, setFilter] = useState<StripFilter>('all');
  const [selectedSymbol, setSelectedSymbol] = useState<MathPhysicsSymbolItem | null>(
    MATH_PHYSICS_SYMBOLS[0]
  );
  const [isAutoShift, setIsAutoShift] = useState(true);

  const visibleSymbols = useMemo(() => {
    if (filter === 'all') return MATH_PHYSICS_SYMBOLS;
    if (filter === 'konstanta' || filter === 'rumus' || filter === 'simbol') {
      return MATH_PHYSICS_SYMBOLS.filter((item) => item.kind === filter);
    }
    return MATH_PHYSICS_SYMBOLS.filter((item) => item.subject === filter);
  }, [filter]);

  // Bergeser otomatis setiap 1 detik (1000 ms) pada bagian konstanta, rumus & simbol
  useEffect(() => {
    if (!isAutoShift || visibleSymbols.length <= 1) return;
    const timer = window.setInterval(() => {
      setSelectedSymbol((prev) => {
        if (!prev) return visibleSymbols[0] || null;
        const currIdx = visibleSymbols.findIndex((item) => item.id === prev.id);
        const nextIdx = currIdx >= 0 ? (currIdx + 1) % visibleSymbols.length : 0;
        return visibleSymbols[nextIdx];
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isAutoShift, visibleSymbols]);

  const activeIndex = useMemo(() => {
    if (!selectedSymbol) return -1;
    return visibleSymbols.findIndex((item) => item.id === selectedSymbol.id);
  }, [selectedSymbol, visibleSymbols]);

  const handleStep = (dir: -1 | 1) => {
    if (visibleSymbols.length === 0) return;
    const baseIdx = activeIndex >= 0 ? activeIndex : 0;
    const nextIdx = (baseIdx + dir + visibleSymbols.length) % visibleSymbols.length;
    setSelectedSymbol(visibleSymbols[nextIdx]);
  };

  const kindLabel = (item: MathPhysicsSymbolItem) => {
    const kindText =
      item.kind === 'konstanta'
        ? 'Konstanta'
        : item.kind === 'rumus'
        ? 'Rumus Kunci'
        : 'Asal Simbol';
    const subjText = item.subject === 'matematika' ? 'Matematika' : 'Fisika';
    return `${kindText} ${subjText}`;
  };

  return (
    <section
      aria-label="Konstanta, Rumus Kunci, Asal Huruf dan Simbol Matematika serta Fisika"
      className={`rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] px-5 sm:px-6 py-4 space-y-3.5 ${className}`}
    >
      {/* Top Row: Title + Filters + Link to Glossary */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0B1730] dark:text-[#93C5FD] whitespace-nowrap">
            Konstanta, Rumus &amp; Asal Simbol Fisika · Matematika
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:inline-block h-5 w-px bg-[#DCE4F0] dark:bg-[#244073]"
          />
          <div className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#F1F5FB] dark:bg-[#0B162C] p-1 border border-[#DCE4F0] dark:border-[#1E335A]">
            {(
              [
                { id: 'all', label: `Semua (${MATH_PHYSICS_SYMBOLS.length})` },
                { id: 'simbol', label: 'Asal Huruf & Simbol' },
                { id: 'konstanta', label: 'Konstanta' },
                { id: 'rumus', label: 'Rumus' },
                { id: 'matematika', label: 'Matematika' },
                { id: 'fisika', label: 'Fisika' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setFilter(opt.id);
                  const nextList =
                    opt.id === 'all'
                      ? MATH_PHYSICS_SYMBOLS
                      : opt.id === 'konstanta' || opt.id === 'rumus' || opt.id === 'simbol'
                      ? MATH_PHYSICS_SYMBOLS.filter((s) => s.kind === opt.id)
                      : MATH_PHYSICS_SYMBOLS.filter((s) => s.subject === opt.id);
                  setSelectedSymbol(nextList[0] || null);
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                  filter === opt.id
                    ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                    : 'text-[#4A5B7C] dark:text-[#9CB0D4] hover:text-[#0B1730] dark:hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setIsAutoShift((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors cursor-pointer ${
              isAutoShift
                ? 'bg-[#EFF6FF] dark:bg-[#173263] border-[#BFDBFE] dark:border-[#2D5194] text-[#1D4ED8] dark:text-[#93C5FD]'
                : 'bg-[#F8FAFC] dark:bg-[#0B162C] border-[#CBD5E1] dark:border-[#244073] text-[#4A5B7C] dark:text-[#9CB0D4]'
            }`}
          >
            {isAutoShift ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            {isAutoShift ? 'Geser Otomatis 1 dtk' : 'Auto 1 dtk Dijeda'}
          </button>

          {onOpenGlossary && (
            <button
              type="button"
              onClick={onOpenGlossary}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8] hover:underline cursor-pointer"
            >
              <BookMarked className="w-3.5 h-3.5" />
              Buka Glosarium Istilah (A–Z)
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Gliding Marquee of Constants, Formulas & Symbols (pauses on hover) */}
      <div className="overflow-hidden pt-2 border-t border-[#EBF0F7] dark:border-[#1A2D4F]">
        <div className="flex w-max items-center gap-3 animate-logo-marquee py-1">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-3 shrink-0 pr-3">
              {visibleSymbols.map((item) => {
                const isSelected = selectedSymbol?.id === item.id;
                const isMath = item.subject === 'matematika';
                return (
                  <button
                    key={`${dup}-${item.id}`}
                    type="button"
                    onClick={() => setSelectedSymbol(item)}
                    className={`group inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl border text-left transition-all cursor-pointer shrink-0 ${
                      isSelected
                        ? 'bg-[#0B1936] dark:bg-[#2563EB] border-[#0B1936] dark:border-[#38BDF8] text-white shadow-sm'
                        : 'bg-[#F8FAFC] dark:bg-[#0B162C] border-[#DCE4F0] dark:border-[#1E335A] text-[#0B1730] dark:text-[#E2E8F0] hover:border-[#3B82F6]'
                    }`}
                  >
                    <span
                      className={`font-math text-sm sm:text-base font-bold leading-none px-2 py-1.5 rounded-lg whitespace-nowrap ${
                        isSelected
                          ? 'bg-white/15 text-[#FDE68A]'
                          : isMath
                          ? 'bg-[#DBEAFE] dark:bg-[#1E3A6E] text-[#1D4ED8] dark:text-[#93C5FD]'
                          : 'bg-[#FEF3C7] dark:bg-[#452707] text-[#B45309] dark:text-[#FBBF24]'
                      }`}
                    >
                      {item.symbol}
                    </span>
                    <span className="flex flex-col leading-tight">
                      <span className="text-xs font-bold whitespace-nowrap">{item.name}</span>
                      <span
                        className={`text-[10px] whitespace-nowrap ${
                          isSelected
                            ? 'text-[#CBD8F0]'
                            : 'text-[#64748B] dark:text-[#9CB0D4]'
                        }`}
                      >
                        {item.shortMeaning}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Constant / Formula Card shifting every 1 second */}
      {selectedSymbol && (
        <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#0B162C] border border-[#DCE4F0] dark:border-[#1E335A] px-4 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0 flex-1">
            <span className="font-math text-base sm:text-lg font-bold min-w-[3.25rem] px-2 h-12 rounded-xl bg-[#0B1936] text-[#FDE68A] flex items-center justify-center shrink-0">
              {selectedSymbol.symbol}
            </span>
            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#0B1730] dark:text-white">
                <span>{selectedSymbol.name}</span>
                <span className="text-[11px] font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
                  · {kindLabel(selectedSymbol)}
                </span>
                {activeIndex >= 0 && (
                  <span className="font-mono-num text-[11px] font-medium text-[#64748B] dark:text-[#9CB0D4]">
                    ({activeIndex + 1}/{visibleSymbols.length})
                  </span>
                )}
              </div>

              <div className="inline-block rounded-lg bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#244073] px-3 py-1.5 text-sm text-[#0B1730] dark:text-[#FDE68A] max-w-full overflow-x-auto">
                <MathFormula latex={selectedSymbol.formulaOrValue} />
              </div>

              <div className="rounded-lg bg-[#FFFBEB] dark:bg-[#23190B] border border-[#FDE68A] dark:border-[#78350F] px-3 py-1.5 text-xs text-[#78350F] dark:text-[#FDE68A] leading-relaxed">
                <strong className="font-bold">Mengapa pakai huruf/simbol ini? </strong>
                {selectedSymbol.symbolOrigin}
              </div>

              <p className="text-xs text-[#334155] dark:text-[#CBD8F0] leading-relaxed">
                {selectedSymbol.detail}
              </p>

              <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#0F766E] dark:text-[#5EEAD4]">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span className="font-semibold">Terkait konsep:</span>
                <span>{selectedSymbol.relatedConcepts.join(' · ')}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0 self-end lg:self-center">
            <div className="inline-flex items-center rounded-lg border border-[#CBD5E1] dark:border-[#244073] bg-white dark:bg-[#0E1B33] overflow-hidden">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Konstanta atau rumus sebelumnya"
                className="p-1.5 text-[#354B73] dark:text-[#CBD8F0] hover:bg-[#F1F5FB] dark:hover:bg-[#173263] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="h-4 w-px bg-[#DCE4F0] dark:bg-[#244073]" aria-hidden="true" />
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Konstanta atau rumus berikutnya"
                className="p-1.5 text-[#354B73] dark:text-[#CBD8F0] hover:bg-[#F1F5FB] dark:hover:bg-[#173263] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {selectedSymbol.topicId && onOpenTopic && (
              <button
                type="button"
                onClick={() => onOpenTopic(selectedSymbol.topicId!)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#071124] text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
              >
                Pelajari Bab Terkait
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setIsAutoShift(false);
                setSelectedSymbol(null);
              }}
              aria-label="Tutup rincian"
              className="p-1.5 rounded-lg text-[#64748B] hover:text-[#0B1730] dark:text-[#9CB0D4] dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
