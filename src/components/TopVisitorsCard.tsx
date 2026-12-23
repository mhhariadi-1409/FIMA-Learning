import React, { useMemo, useState } from 'react';
import { Award, Edit3, Trophy, Users } from 'lucide-react';
import { getTopVisitorsByPeriod } from '../services/learningEngine';
import { VisitorPeriodKey, VisitorProfileRecord } from '../types';

interface TopVisitorsCardProps {
  visitorProfiles: VisitorProfileRecord[];
  activeVisitorName: string;
  onEditVisitorName: () => void;
}

const PERIOD_TABS: { id: VisitorPeriodKey; label: string; caption: string }[] = [
  { id: 'harian', label: 'Harian', caption: 'Kunjungan hari ini (WIB)' },
  { id: 'mingguan', label: 'Mingguan', caption: 'Akumulasi pekan ini' },
  { id: 'bulanan', label: 'Bulanan', caption: 'Akumulasi bulan ini' },
  { id: 'sepanjang_masa', label: 'Sepanjang Masa', caption: 'Total seluruh kunjungan' },
];

export const TopVisitorsCard: React.FC<TopVisitorsCardProps> = ({
  visitorProfiles,
  activeVisitorName,
  onEditVisitorName,
}) => {
  const [period, setPeriod] = useState<VisitorPeriodKey>('harian');

  const topFive = useMemo(
    () => getTopVisitorsByPeriod(visitorProfiles, period, 5),
    [visitorProfiles, period]
  );

  const activeCaption = PERIOD_TABS.find((t) => t.id === period)?.caption || '';
  const maxCount = topFive[0]?.periodCount || 1;

  return (
    <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309] dark:text-[#FBBF24]">
            <Trophy className="w-3.5 h-3.5" />
            <span>Apresiasi Semangat Belajar</span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-[#0B1730] dark:text-white">
            5 Besar Pengunjung FIMA Learning ID
          </h2>
          <p className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
            {activeCaption} · Total {visitorProfiles.length} nama pengunjung tercatat.
          </p>
        </div>

        <button
          type="button"
          onClick={onEditVisitorName}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#EEF2F9] dark:bg-[#152544] text-[#0B1730] dark:text-[#CBD8F0] hover:border-[#2563EB] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Edit3 className="w-3.5 h-3.5" />
          {activeVisitorName ? `Pengunjung: ${activeVisitorName}` : 'Tulis Nama Pengunjung'}
        </button>
      </div>

      {/* Period Segmented Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 rounded-xl bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A]">
        {PERIOD_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setPeriod(tab.id)}
            className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              period === tab.id
                ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                : 'text-[#4A5B7C] dark:text-[#9CB0D4] hover:text-[#0B1730] dark:hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {topFive.length === 0 ? (
        <div className="rounded-xl bg-[#F7F9FD] dark:bg-[#091428] border border-[#E2E8F2] dark:border-[#1B3057] p-5 text-center space-y-2">
          <Users className="w-5 h-5 mx-auto text-[#64748B] dark:text-[#7E96BF]" />
          <p className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
            Belum ada kunjungan tercatat untuk periode{' '}
            <strong>{PERIOD_TABS.find((t) => t.id === period)?.label}</strong>.
          </p>
          <button
            type="button"
            onClick={onEditVisitorName}
            className="text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8] hover:underline cursor-pointer"
          >
            Jadilah pengunjung pertama yang tercatat →
          </button>
        </div>
      ) : (
        <div className="divide-y divide-[#EBF0F7] dark:divide-[#1A2D4F]">
          {topFive.map((visitor, index) => {
            const rank = index + 1;
            const isCurrent =
              activeVisitorName.trim().toLowerCase() ===
              visitor.displayName.trim().toLowerCase();
            const widthPct = Math.max(8, Math.round((visitor.periodCount / maxCount) * 100));

            return (
              <div
                key={visitor.id}
                className={`py-2.5 flex items-center gap-3 ${
                  isCurrent ? 'bg-[#F4F8FF] dark:bg-[#122446] -mx-2 px-2 rounded-xl' : ''
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold font-mono-num shrink-0 ${
                    rank === 1
                      ? 'bg-[#F59E0B] text-[#071124]'
                      : rank === 2
                      ? 'bg-[#DCE4F0] dark:bg-[#2A3F66] text-[#0B1730] dark:text-white'
                      : rank === 3
                      ? 'bg-[#FDE68A] dark:bg-[#4A3714] text-[#78350F] dark:text-[#FBBF24]'
                      : 'bg-[#F1F5FB] dark:bg-[#091428] text-[#4A5B7C] dark:text-[#9CB0D4]'
                  }`}
                >
                  {rank}
                </span>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#0B1730] dark:text-white truncate inline-flex items-center gap-1.5">
                      <span className="truncate">{visitor.displayName}</span>
                      {rank === 1 && (
                        <Award className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                      )}
                      {isCurrent && (
                        <span className="text-[10px] font-semibold text-[#1D4ED8] dark:text-[#38BDF8] shrink-0">
                          (Kamu)
                        </span>
                      )}
                    </span>
                    <span className="font-mono-num text-[11px] font-bold text-[#132D5E] dark:text-[#FBBF24] shrink-0">
                      {visitor.periodCount}× kunjungan
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#E8EEF7] dark:bg-[#091428] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        rank === 1
                          ? 'bg-[#F59E0B]'
                          : 'bg-[#1D4ED8] dark:bg-[#38BDF8]'
                      }`}
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
