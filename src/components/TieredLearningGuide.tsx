import React, { useState } from 'react';
import { ArrowRight, Compass, Lightbulb, Sprout, Trees, Mountain } from 'lucide-react';
import { TIERED_GUIDES } from '../data/tieredGuides';
import { DifficultyLevel } from '../types';
import { MathText } from './MathText';
import { VoiceNarrationBar } from './VoiceNarrationBar';

interface TieredLearningGuideProps {
  topicId: string;
  topicTitle: string;
  questionCounts: {
    dasar: number;
    menengah: number;
    lanjutan: number;
  };
  onStartLevelPractice: (level: DifficultyLevel) => void;
}

export const TieredLearningGuide: React.FC<TieredLearningGuideProps> = ({
  topicId,
  topicTitle,
  questionCounts,
  onStartLevelPractice,
}) => {
  const guide = TIERED_GUIDES[topicId];
  const [activeLevel, setActiveLevel] = useState<DifficultyLevel>('dasar');

  if (!guide) return null;

  const isSdBridge = topicId === 'mtk-sd-0-dasar';

  const levelTabs: Array<{
    id: DifficultyLevel;
    shortLabel: string;
    fullLabel: string;
    subLabel: string;
    icon: React.ComponentType<{ className?: string }>;
    accentActive: string;
    count: number;
  }> = [
    {
      id: 'dasar',
      shortLabel: 'Level 1 · Sangat Mudah',
      fullLabel: 'Level 1 · Sangat Mudah',
      subLabel: 'Mulai pelan dari nol',
      icon: Sprout,
      accentActive:
        'bg-emerald-700 text-white border-emerald-700 dark:bg-emerald-600 dark:border-emerald-500',
      count: questionCounts.dasar,
    },
    {
      id: 'menengah',
      shortLabel: 'Level 2 · Sedang',
      fullLabel: 'Level 2 · Sedang',
      subLabel: 'Mantapkan langkah & soal cerita',
      icon: Trees,
      accentActive:
        'bg-[#132D5E] text-white border-[#132D5E] dark:bg-[#2563EB] dark:border-[#3B82F6]',
      count: questionCounts.menengah,
    },
    {
      id: 'lanjutan',
      shortLabel: isSdBridge ? 'Level 3 · Jembatan SMP' : 'Level 3 · Tinggi / Mahir',
      fullLabel: isSdBridge ? 'Level 3 · Jembatan SMP' : 'Level 3 · Tinggi / Mahir',
      subLabel: isSdBridge ? 'Siap masuk bab kelas 7' : 'Tantangan nalar & aplikasi',
      icon: Mountain,
      accentActive:
        'bg-[#B45309] text-white border-[#B45309] dark:bg-[#D97706] dark:border-[#F59E0B]',
      count: questionCounts.lanjutan,
    },
  ];

  const currentTab = levelTabs.find((t) => t.id === activeLevel) || levelTabs[0];
  const content = guide.levels[activeLevel];

  const narrationText = `${topicTitle}. ${currentTab.fullLabel}: ${content.title}. Bayangkan di sekitar desa: ${guide.analogiDesa}. ${content.simpleStory}. Langkah pertama: ${content.steps[0]}. Langkah kedua: ${content.steps[1]}. Langkah ketiga: ${content.steps[2]}. Contoh nyata sehari-hari: ${content.villageExample}. Kunci ingat lima detik: ${guide.kunciLimaDetik}`;

  return (
    <section
      aria-label="Panduan Belajar 3 Level Bertahap"
      className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] overflow-hidden"
    >
      {/* Header */}
      <div className="px-5 py-4 sm:px-6 sm:py-5 bg-[#F4F8FD] dark:bg-[#091428] border-b border-[#DCE4F0] dark:border-[#1E335A] space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <Compass className="w-4 h-4 shrink-0" />
              <span>Belajar Bertahap Ramah Semua Kemampuan · Bahasa Desa &amp; Pondok</span>
            </div>
            <h2 className="text-lg md:text-xl font-bold text-[#0B1730] dark:text-white">
              Pilih Level yang Paling Nyaman untuk Kamu Hari Ini
            </h2>
          </div>
          <span className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
            Tidak perlu terburu-buru — boleh mulai dari Level 1
          </span>
        </div>

        {/* Clean Segmented 3-Level Selector */}
        <div
          role="tablist"
          aria-label="Tingkat kesulitan penjelasan"
          className="grid sm:grid-cols-3 gap-2.5"
        >
          {levelTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeLevel === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveLevel(tab.id)}
                className={`text-left px-4 py-3 rounded-xl border transition-colors cursor-pointer flex items-start gap-3 ${
                  isActive
                    ? tab.accentActive
                    : 'bg-white dark:bg-[#0E1B33] text-[#1E293B] dark:text-[#CBD8F0] border-[#DCE4F0] dark:border-[#1E335A] hover:border-[#93C5FD] dark:hover:border-[#3B82F6]'
                }`}
              >
                <Icon
                  className={`w-4 h-4 mt-0.5 shrink-0 ${
                    isActive ? 'text-white' : 'text-[#4A5B7C] dark:text-[#9CB0D4]'
                  }`}
                />
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="text-xs sm:text-sm font-bold whitespace-nowrap truncate">
                    {tab.shortLabel}
                  </div>
                  <div
                    className={`text-[11px] leading-snug ${
                      isActive ? 'text-white/90' : 'text-[#64748B] dark:text-[#9CB0D4]'
                    }`}
                  >
                    {tab.subLabel}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Body for Active Level */}
      <div className="p-5 sm:p-6 md:p-7 space-y-5">
        {/* Shared Village Analogy */}
        <div className="rounded-xl bg-[#FFFDF4] dark:bg-[#171A12] border border-[#F59E0B]/40 dark:border-[#78350F] p-4 space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309] dark:text-[#FBBF24]">
            <Lightbulb className="w-3.5 h-3.5 shrink-0" />
            <span>Bayangkan di Sekitar Desa / Pondok</span>
          </div>
          <p className="text-sm text-[#1E293B] dark:text-[#FDE68A]/90 leading-relaxed">
            <MathText text={guide.analogiDesa} />
          </p>
        </div>

        {/* Active Level Intro */}
        <div className="space-y-2">
          <div className="text-xs font-medium text-[#64748B] dark:text-[#9CB0D4]">
            {content.audienceNote}
          </div>
          <h3 className="text-base sm:text-lg font-bold text-[#0B1730] dark:text-white">
            {content.title}
          </h3>
          <p className="text-sm sm:text-[15px] text-[#334155] dark:text-[#CBD8F0] leading-relaxed">
            <MathText text={content.simpleStory} />
          </p>
        </div>

        {/* Voice Narration for the Selected Level */}
        <VoiceNarrationBar
          key={`${topicId}-${activeLevel}`}
          compact
          title={`Dengarkan ${currentTab.shortLabel}`}
          narrationText={narrationText}
        />

        {/* 3 Numbered Simple Steps */}
        <div className="grid md:grid-cols-3 gap-3.5">
          {content.steps.map((step, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-[#F8FAFC] dark:bg-[#091428] border border-[#E2E8F0] dark:border-[#1E335A] p-4 space-y-2"
            >
              <div className="font-mono-num text-xs font-bold text-[#1D4ED8] dark:text-[#38BDF8]">
                Langkah 0{idx + 1}
              </div>
              <p className="text-xs sm:text-sm text-[#334155] dark:text-[#CBD8F0] leading-relaxed">
                <MathText text={step} />
              </p>
            </div>
          ))}
        </div>

        {/* Everyday Village Example */}
        <div className="rounded-xl bg-emerald-50/75 dark:bg-emerald-950/25 border border-emerald-200/90 dark:border-emerald-800/60 p-4 space-y-1">
          <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
            Contoh Nyata Sehari-hari
          </div>
          <p className="text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 leading-relaxed">
            <MathText text={content.villageExample} />
          </p>
        </div>

        {/* 5-Second Memory Key + Direct Level Practice CTA */}
        <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#1E335A] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-0.5 min-w-0">
            <div className="text-[11px] font-bold uppercase tracking-wide text-[#B45309] dark:text-[#FBBF24]">
              Kunci Ingat 5 Detik
            </div>
            <p className="text-xs sm:text-sm font-medium text-[#0B1730] dark:text-[#E2E8F0] leading-relaxed">
              <MathText text={guide.kunciLimaDetik} />
            </p>
          </div>

          {currentTab.count > 0 && (
            <button
              type="button"
              onClick={() => onStartLevelPractice(activeLevel)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1936] hover:bg-[#173263] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
            >
              <span>
                Latihan {currentTab.shortLabel} ({currentTab.count} Soal)
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
