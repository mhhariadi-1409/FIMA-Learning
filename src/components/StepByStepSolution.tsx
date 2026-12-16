import React, { useMemo, useState } from 'react';
import { BookMarked, CheckCircle2, ChevronRight, Layers, ListChecks, ShieldCheck } from 'lucide-react';
import { QuestionItem } from '../types';
import { buildStructuredSolution } from '../utils/stepByStepSolution';
import { MathFormula, MathText } from './MathText';

interface StepByStepSolutionProps {
  question: QuestionItem;
  defaultRevealAll?: boolean;
}

export const StepByStepSolution: React.FC<StepByStepSolutionProps> = ({
  question,
  defaultRevealAll = true,
}) => {
  const solution = useMemo(() => buildStructuredSolution(question), [question]);
  const totalSteps = solution.steps.length;
  const [revealedCount, setRevealedCount] = useState<number>(
    defaultRevealAll ? totalSteps : 1
  );

  const isAllRevealed = revealedCount >= totalSteps;

  return (
    <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-[#1D4ED8] dark:text-[#38BDF8]">
          <ListChecks className="w-4 h-4" />
          <span>Penyelesaian Bertahap &amp; Runut (Belajar Mandiri)</span>
        </div>

        {totalSteps > 1 && (
          <div className="flex items-center gap-2">
            {!isAllRevealed ? (
              <>
                <button
                  type="button"
                  onClick={() => setRevealedCount((c) => Math.min(totalSteps, c + 1))}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0B1936] dark:bg-[#2563EB] text-white text-[11px] font-semibold cursor-pointer"
                >
                  Langkah Berikutnya ({revealedCount}/{totalSteps})
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setRevealedCount(totalSteps)}
                  className="text-[11px] font-semibold text-[#1D4ED8] dark:text-[#38BDF8] hover:underline cursor-pointer"
                >
                  Tampilkan Semua
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setRevealedCount(1)}
                className="text-[11px] font-semibold text-[#4A5B7C] dark:text-[#9CB0D4] hover:underline cursor-pointer"
              >
                Mode Uji Langkah (1 per 1)
              </button>
            )}
          </div>
        )}
      </div>

      {/* Tahap 1 & Tahap 3: Pahami Soal + Rumus Acuan */}
      <div className="grid sm:grid-cols-2 gap-3 text-xs">
        <div className="rounded-lg bg-white dark:bg-[#0E1B33] border border-[#E2E8F0] dark:border-[#1E335A] p-3.5 space-y-1.5">
          <div className="font-bold text-[#0B1730] dark:text-white flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-[#38BDF8]" />
            Tahap 1 · Pahami Soal &amp; Target
          </div>
          <p className="text-[#334155] dark:text-[#CBD8F0] leading-relaxed">
            <MathText text={solution.identifiedFocus} />
          </p>
        </div>

        <div className="rounded-lg bg-white dark:bg-[#0E1B33] border border-[#E2E8F0] dark:border-[#1E335A] p-3.5 space-y-1.5">
          <div className="font-bold text-[#0B1730] dark:text-white">
            Tahap 3 · Prinsip &amp; Rumus Acuan
          </div>
          {solution.formulaLatex ? (
            <div className="text-[#132D5E] dark:text-[#93C5FD] pt-0.5">
              <MathFormula latex={solution.formulaLatex} className="text-sm" />
            </div>
          ) : (
            <p className="text-[#334155] dark:text-[#CBD8F0] leading-relaxed">
              Gunakan penalaran konsep dasar pada subtopik <MathText text={question.subtopic} />.
            </p>
          )}
        </div>
      </div>

      {/* Tahap 2: Konsep yang Perlu Diingat */}
      {solution.conceptsToRemember.length > 0 && (
        <div className="rounded-lg bg-[#FFFBEB] dark:bg-[#1E1910] border border-[#FDE68A] dark:border-[#5B4514] p-3.5 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#92400E] dark:text-[#FBBF24]">
            <BookMarked className="w-3.5 h-3.5 shrink-0" />
            <span>Tahap 2 · Konsep yang Perlu Diingat Sebelum Menghitung</span>
          </div>
          <ul className="space-y-1.5">
            {solution.conceptsToRemember.map((concept, cIdx) => (
              <li
                key={cIdx}
                className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#451A03] dark:text-[#FDE68A] leading-relaxed"
              >
                <span className="font-mono-num text-[11px] font-bold text-[#B45309] dark:text-[#FBBF24] mt-0.5 shrink-0">
                  {String(cIdx + 1).padStart(2, '0')}
                </span>
                <span>
                  <MathText text={concept} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Tahap 4: Langkah Penyelesaian Runut */}
      <div className="space-y-2">
        <div className="text-xs font-bold text-[#0B1730] dark:text-white">
          Tahap 4 · Langkah Penyelesaian Runut
        </div>
        <ol className="space-y-2">
          {solution.steps.slice(0, revealedCount).map((step, idx) => (
            <li
              key={idx}
              className="rounded-lg bg-white dark:bg-[#0E1B33] border border-[#E2E8F0] dark:border-[#1E335A] px-3.5 py-2.5 flex items-start gap-2.5 text-sm text-[#334155] dark:text-[#CBD8F0] leading-relaxed"
            >
              <span className="font-mono-num text-xs font-bold text-[#B45309] dark:text-[#FBBF24] mt-0.5 shrink-0">
                Langkah {idx + 1}:
              </span>
              <span>
                <MathText text={step} />
              </span>
            </li>
          ))}
        </ol>
      </div>

      {/* Tahap 5: Kesimpulan & Cek Jawaban */}
      {isAllRevealed && (
        <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700 px-3.5 py-3 space-y-1.5 text-sm">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-300 shrink-0 mt-0.5" />
            <div className="text-emerald-950 dark:text-emerald-100">
              <strong>Tahap 5 · Kesimpulan Jawaban: </strong>
              <MathText text={solution.finalConclusion} />
            </div>
          </div>
          {solution.selfCheckTip && (
            <div className="flex items-start gap-2 pl-6 text-xs text-emerald-900 dark:text-emerald-200 leading-relaxed">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>
                <strong>Cek Kembali: </strong>
                <MathText text={solution.selfCheckTip} />
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
