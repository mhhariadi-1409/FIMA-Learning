import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Atom,
  Calculator,
  Compass,
  Lightbulb,
  Link2,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  DAILY_LIFE_RELATIONS,
  DAILY_RELATION_CATEGORIES,
  DailyLifeRelationItem,
  DailyRelationCategory,
} from '../data/dailyRelationsData';
import { MathFormula, MathText } from './MathText';
import { VoiceNarrationBar } from './VoiceNarrationBar';

interface DailyLifeRelationsViewProps {
  onOpenTopic: (topicId: string) => void;
}

export const DailyLifeRelationsView: React.FC<DailyLifeRelationsViewProps> = ({
  onOpenTopic,
}) => {
  const [category, setCategory] = useState<'Semua' | DailyRelationCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(DAILY_LIFE_RELATIONS[0].id);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DAILY_LIFE_RELATIONS.filter((item) => {
      const matchCat = category === 'Semua' || item.category === category;
      const matchQuery =
        !q ||
        item.eventTitle.toLowerCase().includes(q) ||
        item.everydayContext.toLowerCase().includes(q) ||
        item.mathConcept.toLowerCase().includes(q) ||
        item.physicsConcept.toLowerCase().includes(q) ||
        item.symbolsUsed.some(
          (s) =>
            s.symbol.toLowerCase().includes(q) ||
            s.meaning.toLowerCase().includes(q) ||
            s.origin.toLowerCase().includes(q)
        );
      return matchCat && matchQuery;
    });
  }, [category, searchQuery]);

  const activeItem: DailyLifeRelationItem | undefined =
    filteredItems.find((item) => item.id === selectedId) || filteredItems[0];

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <section className="rounded-2xl bg-[#0B1936] text-white border border-[#1E3A6E] p-6 md:p-8 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#93C5FD]">
              <Link2 className="w-4 h-4 text-[#FBBF24]" />
              <span>Jembatan Dunia Nyata · Matematika × Fisika</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-balance">
              Relasi Konsep Matematika &amp; Fisika dalam Kehidupan Sehari-hari
            </h1>
            <p className="text-sm text-[#CBD8F0] leading-relaxed">
              Matematika dan Fisika tidak hidup di papan tulis saja — keduanya bekerja bersama di dapur, lapangan olahraga, warung, hingga langit saat badai. Pilih peristiwa di sekitar kita untuk melihat bagaimana kedua ilmu itu saling terhubung lengkap dengan asal-usul huruf simbolnya.
            </p>
          </div>

          <div className="rounded-xl bg-[#071124]/80 border border-[#24447E] px-4 py-3 text-xs text-[#CBD8F0] shrink-0 space-y-1">
            <div className="font-bold text-[#FBBF24] font-mono-num">
              {DAILY_LIFE_RELATIONS.length} Peristiwa Dekat Kehidupan Manusia
            </div>
            <div>Dilengkapi jembatan 3 tahap &amp; suara jeda bermakna</div>
          </div>
        </div>

        {/* Category Tabs & Search */}
        <div className="pt-2 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {DAILY_RELATION_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  category === cat
                    ? 'bg-[#F59E0B] text-[#071124]'
                    : 'bg-[#12264D] text-[#CBD8F0] hover:bg-[#1A3568]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#9CB0D4] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari peristiwa, rumus, atau simbol..."
              aria-label="Cari relasi kehidupan sehari-hari"
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#071124] border border-[#24447E] text-xs text-white placeholder-[#7E96BF] focus:outline-none focus:border-[#38BDF8]"
            />
          </div>
        </div>
      </section>

      {filteredItems.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-8 text-center space-y-2">
          <p className="text-sm font-semibold text-[#0B1730] dark:text-white">
            Tidak ada peristiwa yang cocok dengan pencarianmu.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('Semua');
              setSearchQuery('');
            }}
            className="text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8] hover:underline cursor-pointer"
          >
            Tampilkan semua peristiwa
          </button>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Event Selector List */}
          <div className="lg:col-span-4 space-y-2.5">
            <div className="text-xs font-semibold text-[#4A5B7C] dark:text-[#9CB0D4] px-1">
              Pilih Peristiwa ({filteredItems.length})
            </div>
            <div className="space-y-2.5">
              {filteredItems.map((item) => {
                const isSelected = activeItem?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`w-full text-left rounded-xl p-4 border transition-all cursor-pointer space-y-1.5 ${
                      isSelected
                        ? 'bg-[#0B1936] text-white border-[#2563EB] shadow-md'
                        : 'bg-white dark:bg-[#0E1B33] text-[#0B1730] dark:text-white border-[#DCE4F0] dark:border-[#1E335A] hover:border-[#2563EB]/60'
                    }`}
                  >
                    <div
                      className={`text-[11px] font-semibold ${
                        isSelected ? 'text-[#FBBF24]' : 'text-[#1D4ED8] dark:text-[#38BDF8]'
                      }`}
                    >
                      {item.category}
                    </div>
                    <div className="text-sm font-bold leading-snug">{item.eventTitle}</div>
                    <div
                      className={`text-xs leading-relaxed line-clamp-2 ${
                        isSelected ? 'text-[#CBD8F0]' : 'text-[#4A5B7C] dark:text-[#9CB0D4]'
                      }`}
                    >
                      {item.mathTopicLabel} ↔ {item.physicsTopicLabel}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Detailed Math + Physics Bridge Spotlight */}
          {activeItem && (
            <div className="lg:col-span-8 space-y-5">
              {/* Main Event Overview + Voice Over */}
              <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-4">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309] dark:text-[#FBBF24]">
                    <Compass className="w-3.5 h-3.5" />
                    <span>{activeItem.category}</span>
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold text-[#0B1730] dark:text-white">
                    {activeItem.eventTitle}
                  </h2>
                  <p className="text-sm text-[#354B73] dark:text-[#CBD8F0] leading-relaxed">
                    {activeItem.everydayContext}
                  </p>
                  <div className="rounded-xl bg-[#FFFBEB] dark:bg-[#172542] border border-[#FDE68A] dark:border-[#244073] px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-[#78350F] dark:text-[#FDE68A]">
                    <Lightbulb className="w-4 h-4 shrink-0 mt-0.5 text-[#D97706] dark:text-[#FBBF24]" />
                    <span>
                      <strong>Pertanyaan Kunci:</strong> {activeItem.questionHook}
                    </span>
                  </div>
                </div>

                {/* Natural Voice Over with Semantic Pauses */}
                <VoiceNarrationBar
                  title={`Dengarkan Relasi Nyata: ${activeItem.eventTitle}`}
                  narrationText={activeItem.narrationScript}
                />
              </div>

              {/* Side-by-Side: Matematika & Fisika Connection */}
              <div className="grid md:grid-cols-2 gap-4">
                {/* Matematika Card */}
                <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#1D4ED8] dark:text-[#38BDF8]">
                      <Calculator className="w-4 h-4" />
                      <span>Peran Matematika · {activeItem.mathTopicLabel}</span>
                    </div>
                    <h3 className="text-base font-bold text-[#0B1730] dark:text-white">
                      {activeItem.mathConcept}
                    </h3>
                    <div className="rounded-xl bg-[#0B1936] text-white px-3.5 py-2.5 overflow-x-auto">
                      <MathFormula latex={activeItem.mathFormula} displayMode />
                    </div>
                    <p className="text-xs sm:text-sm text-[#354B73] dark:text-[#CBD8F0] leading-relaxed">
                      <MathText text={activeItem.mathExplanation} />
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenTopic(activeItem.mathTopicId)}
                    className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-[#EEF2F9] hover:bg-[#DBEAFE] dark:bg-[#132544] dark:hover:bg-[#1E3A6E] text-[#0B1730] dark:text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <span>Buka Bab Matematika Terkait</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Fisika Card */}
                <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#B45309] dark:text-[#FBBF24]">
                      <Atom className="w-4 h-4" />
                      <span>Peran Fisika · {activeItem.physicsTopicLabel}</span>
                    </div>
                    <h3 className="text-base font-bold text-[#0B1730] dark:text-white">
                      {activeItem.physicsConcept}
                    </h3>
                    <div className="rounded-xl bg-[#0B1936] text-[#FDE68A] px-3.5 py-2.5 overflow-x-auto">
                      <MathFormula latex={activeItem.physicsFormula} displayMode />
                    </div>
                    <p className="text-xs sm:text-sm text-[#354B73] dark:text-[#CBD8F0] leading-relaxed">
                      <MathText text={activeItem.physicsExplanation} />
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenTopic(activeItem.physicsTopicId)}
                    className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-[#FEF3C7] hover:bg-[#FDE68A] dark:bg-[#1E2F4F] dark:hover:bg-[#273E68] text-[#0B1730] dark:text-[#FDE68A] text-xs font-bold transition-colors cursor-pointer"
                  >
                    <span>Buka Bab Fisika Terkait</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* 3-Step No-Jump Bridge */}
              <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-4">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0B1730] dark:text-white">
                  <Sparkles className="w-4 h-4 text-[#1D4ED8] dark:text-[#38BDF8]" />
                  <span>Alur Hubungan Tanpa Loncat (Dari Peristiwa ke Rumus)</span>
                </div>
                <div className="grid md:grid-cols-3 gap-3.5">
                  {activeItem.bridgeSteps.map((step, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-[#F4F7FC] dark:bg-[#0B162C] border border-[#DCE4F0] dark:border-[#1E335A] p-4 space-y-2"
                    >
                      <span className="inline-block font-mono-num text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#DBEAFE] dark:bg-[#1E3A6E] text-[#1D4ED8] dark:text-[#38BDF8]">
                        Tahap {idx + 1}
                      </span>
                      <p className="text-xs sm:text-sm text-[#334155] dark:text-[#CBD8F0] leading-relaxed">
                        <MathText text={step} />
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Symbol Origins Box */}
              <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-3.5">
                <div className="space-y-0.5">
                  <div className="text-sm font-bold text-[#0B1730] dark:text-white">
                    Mengapa Rumusnya Memakai Huruf / Simbol Ini?
                  </div>
                  <p className="text-xs text-[#64748B] dark:text-[#9CB0D4]">
                    Huruf dalam Matematika dan Fisika bukan singkatan acak — semuanya punya arti asal kata agar mudah diingat.
                  </p>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {activeItem.symbolsUsed.map((sym, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-[#F8FAFC] dark:bg-[#091428] border border-[#E2E8F0] dark:border-[#1E335A] p-3.5 space-y-1.5"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-mono-num px-2 py-0.5 rounded-md bg-[#0B1936] dark:bg-[#2563EB] text-[#FDE68A] dark:text-white text-sm font-bold">
                          {sym.symbol}
                        </span>
                        <span className="text-xs font-bold text-[#0B1730] dark:text-white">
                          {sym.meaning}
                        </span>
                      </div>
                      <p className="text-xs text-[#4A5B7C] dark:text-[#CBD8F0] leading-relaxed">
                        {sym.origin}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
