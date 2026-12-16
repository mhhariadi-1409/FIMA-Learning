import React from 'react';
import { Award, Flame, Lock, RefreshCw, Trophy } from 'lucide-react';
import { BADGE_DEFINITIONS } from '../data/curriculum';
import { xpProgressInCurrentLevel } from '../services/learningEngine';
import { LeaderboardEntry, StudentState } from '../types';
import { FimaBadgeMark } from './FimaLogo';

interface GamificationViewProps {
  studentState: StudentState;
  leaderboard: LeaderboardEntry[];
  isSignedIn: boolean;
  isOffline: boolean;
  isRefreshingBoard: boolean;
  onRefreshLeaderboard: () => void;
  onSignInGoogle: () => void;
}

export const GamificationView: React.FC<GamificationViewProps> = ({
  studentState,
  leaderboard,
  isSignedIn,
  isOffline,
  isRefreshingBoard,
  onRefreshLeaderboard,
  onSignInGoogle,
}) => {
  const xpProgress = xpProgressInCurrentLevel(studentState.xp);

  return (
    <div className="space-y-8">
      {/* Level & Emblem Overview */}
      <section className="rounded-2xl bg-[#0B1936] text-white p-6 md:p-8 border border-[#1E3A6E]">
        <div className="grid md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-3 flex justify-center">
            <FimaBadgeMark className="w-32 h-32" />
          </div>

          <div className="md:col-span-9 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#93C5FD]">
                  Profil Pencapaian Belajar
                </p>
                <h1 className="text-2xl md:text-3xl font-bold">
                  {studentState.displayName} · Level{' '}
                  <span className="font-mono-num text-[#FBBF24]">{studentState.level}</span>
                </h1>
              </div>

              <div className="flex items-center gap-6 text-sm">
                <div>
                  <div className="text-xs text-[#9CB0D4]">Total Poin XP</div>
                  <div className="font-mono-num text-xl font-bold text-[#FBBF24]">
                    {studentState.xp} XP
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#9CB0D4]">Streak Harian</div>
                  <div className="inline-flex items-center gap-1 font-mono-num text-xl font-bold text-white">
                    <Flame className="w-4 h-4 text-[#F59E0B]" />
                    {studentState.streakDays} Hari
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-[#CBD8F0]">
                <span>Progres Menuju Level {studentState.level + 1}</span>
                <span className="font-mono-num">
                  {xpProgress.current} / {xpProgress.needed} XP ({xpProgress.percent}%)
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-[#071124] border border-[#1E3A6E] overflow-hidden">
                <div
                  className="h-full bg-[#F59E0B] transition-all duration-300"
                  style={{ width: `${xpProgress.percent}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Badges Gallery */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-[#0B1730] dark:text-white">
              Koleksi Lencana Pencapaian
            </h2>
            <p className="text-sm text-[#4A5B7C] dark:text-[#9CB0D4]">
              Terbuka{' '}
              <span className="font-mono-num font-semibold text-[#0B1730] dark:text-white">
                {studentState.earnedBadges.length}/{BADGE_DEFINITIONS.length}
              </span>{' '}
              lencana · Setiap lencana memberikan bonus XP tambahan.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BADGE_DEFINITIONS.map((badge) => {
            const isUnlocked = studentState.earnedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-2xl border p-5 flex flex-col justify-between space-y-4 transition-colors ${
                  isUnlocked
                    ? 'bg-white dark:bg-[#0E1B33] border-[#132D5E] dark:border-[#38BDF8]'
                    : 'bg-[#F8FAFC] dark:bg-[#091428] border-[#DCE4F0] dark:border-[#1A2D4F] opacity-75'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        isUnlocked
                          ? 'bg-[#0B1936] text-[#FBBF24]'
                          : 'bg-[#E2E8F0] dark:bg-[#152544] text-[#64748B]'
                      }`}
                    >
                      {isUnlocked ? <Award className="w-5 h-5" /> : <Lock className="w-4 h-4" />}
                    </div>
                    <span className="font-mono-num text-xs font-semibold text-[#B45309] dark:text-[#FBBF24]">
                      +{badge.xpBonus} XP
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#0B1730] dark:text-white">
                    {badge.title}
                  </h3>
                  <p className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4] leading-relaxed">
                    {badge.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#EBF0F7] dark:border-[#1A2D4F] flex items-center justify-between text-xs">
                  <span className="text-[#4A5B7C] dark:text-[#9CB0D4]">
                    {badge.requirementLabel}
                  </span>
                  <span
                    className={`font-semibold ${
                      isUnlocked
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-[#64748B] dark:text-[#7E96BF]'
                    }`}
                  >
                    {isUnlocked ? 'Terbuka' : 'Terkunci'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Leaderboard */}
      <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Trophy className="w-5 h-5 text-[#D97706] dark:text-[#FBBF24]" />
            <div>
              <h2 className="text-lg font-bold text-[#0B1730] dark:text-white">
                Papan Peringkat Siswa
              </h2>
              <p className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
                {isOffline
                  ? 'Mode offline aktif — menampilkan peringkat tersimpan lokal.'
                  : isSignedIn
                  ? 'Terhubung dengan peringkat cloud kelas secara otomatis.'
                  : 'Masuk dengan akun Google untuk memublikasikan skormu ke papan peringkat kelas.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {!isSignedIn && !isOffline && (
              <button
                onClick={onSignInGoogle}
                className="px-4 py-2 rounded-xl bg-[#0B1936] hover:bg-[#132D5E] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer"
              >
                Masuk Google & Sinkronkan
              </button>
            )}
            <button
              onClick={onRefreshLeaderboard}
              disabled={isRefreshingBoard || isOffline}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE4F0] dark:border-[#1E335A] text-xs font-semibold text-[#354B73] dark:text-[#CBD8F0] disabled:opacity-40 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshingBoard ? 'animate-spin' : ''}`} />
              Perbarui
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#E2E8F0] dark:border-[#1E335A] text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
                <th className="py-3 pr-4 font-semibold">Peringkat</th>
                <th className="py-3 pr-4 font-semibold">Nama Siswa</th>
                <th className="py-3 pr-4 font-semibold text-right">Level</th>
                <th className="py-3 pr-4 font-semibold text-right">Lencana</th>
                <th className="py-3 pr-4 font-semibold text-right">Rata-rata</th>
                <th className="py-3 font-semibold text-right">Total XP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EBF0F7] dark:divide-[#1A2D4F]">
              {leaderboard.map((entry, idx) => (
                <tr
                  key={entry.userId}
                  className={
                    entry.isCurrentUser
                      ? 'bg-[#EFF6FF] dark:bg-[#152544] font-semibold'
                      : ''
                  }
                >
                  <td className="py-3.5 pr-4 font-mono-num font-bold text-[#132D5E] dark:text-[#38BDF8]">
                    #{idx + 1}
                  </td>
                  <td className="py-3.5 pr-4 text-[#0B1730] dark:text-white">
                    {entry.displayName}
                    {entry.isCurrentUser && (
                      <span className="ml-2 text-xs font-medium text-[#1D4ED8] dark:text-[#38BDF8]">
                        (Kamu)
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 pr-4 text-right font-mono-num text-[#354B73] dark:text-[#CBD8F0]">
                    Lv.{entry.level}
                  </td>
                  <td className="py-3.5 pr-4 text-right font-mono-num text-[#354B73] dark:text-[#CBD8F0]">
                    {entry.badgeCount}
                  </td>
                  <td className="py-3.5 pr-4 text-right font-mono-num text-[#354B73] dark:text-[#CBD8F0]">
                    {entry.avgScore}%
                  </td>
                  <td className="py-3.5 text-right font-mono-num font-bold text-[#B45309] dark:text-[#FBBF24]">
                    {entry.xp} XP
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
