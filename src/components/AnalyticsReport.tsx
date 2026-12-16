import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Download,
  Target,
  TrendingUp,
} from 'lucide-react';
import { LEARNING_TOPICS } from '../data/curriculum';
import { generatePersonalizedRecommendations } from '../services/learningEngine';
import { QuizMode, StudentState, SubjectId } from '../types';
import { MathText } from './MathText';

interface AnalyticsReportProps {
  studentState: StudentState;
  onStartTopicMode: (topicId: string, mode: QuizMode | 'overview') => void;
  onStartDiagnostic: () => void;
}

export const AnalyticsReport: React.FC<AnalyticsReportProps> = ({
  studentState,
  onStartTopicMode,
  onStartDiagnostic,
}) => {
  const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectId>('all');

  const filteredAttempts = useMemo(() => {
    const list = studentState.attempts.filter(
      (a) => subjectFilter === 'all' || a.subject === subjectFilter
    );
    return list.slice(0, 14).reverse(); // chronological for trend chart
  }, [studentState.attempts, subjectFilter]);

  const recommendations = useMemo(
    () => generatePersonalizedRecommendations(studentState),
    [studentState]
  );

  const mathTopics = LEARNING_TOPICS.filter((t) => t.subject === 'matematika');
  const physicsTopics = LEARNING_TOPICS.filter((t) => t.subject === 'fisika');

  const avgForSubject = (subj: SubjectId) => {
    const list = LEARNING_TOPICS.filter((t) => t.subject === subj);
    const values = list.map((t) => studentState.topicMastery[t.id]?.masteryPercent || 0);
    return Math.round(values.reduce((a, b) => a + b, 0) / Math.max(1, list.length));
  };

  const mathAvg = avgForSubject('matematika');
  const physicsAvg = avgForSubject('fisika');

  const totalStudyMinutes = Math.max(
    1,
    Math.round(studentState.attempts.reduce((sum, a) => sum + a.durationSeconds, 0) / 60)
  );

  const handleDownloadCsv = () => {
    const headers = ['Tanggal', 'Topik', 'Mata Pelajaran', 'Mode', 'Skor (%)', 'Benar', 'Total Soal', 'Durasi (detik)', 'Status Sinkron'];
    const rows = studentState.attempts.map((a) => [
      new Date(a.createdAtIso).toLocaleString('id-ID'),
      `"${a.topicTitle}"`,
      a.subject,
      a.mode,
      a.score,
      a.correctCount,
      a.totalQuestions,
      a.durationSeconds,
      a.synced ? 'Tersinkron' : 'Lokal (Menunggu Sinkron)',
    ]);
    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `laporan-belajar-fima-${studentState.displayName.replace(/\s+/g, '-').toLowerCase()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Build SVG Trend Chart points
  const chartW = 640;
  const chartH = 220;
  const padL = 42;
  const padR = 20;
  const padT = 20;
  const padB = 34;

  const chartCoords = filteredAttempts.map((att, idx) => {
    const x =
      filteredAttempts.length === 1
        ? (padL + chartW - padR) / 2
        : padL + (idx / (filteredAttempts.length - 1)) * (chartW - padL - padR);
    const y = chartH - padB - (att.score / 100) * (chartH - padT - padB);
    return { x, y, att };
  });

  const polylinePts = chartCoords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');

  return (
    <div className="space-y-8">
      {/* Header + Export */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[#1D4ED8] dark:text-[#38BDF8]">
            Laporan Kemajuan & Rekomendasi Adaptif
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-[#0B1730] dark:text-white">
            Analitik Belajar Siswa
          </h1>
          <p className="text-sm text-[#4A5B7C] dark:text-[#9CB0D4] max-w-2xl">
            Pantau perkembangan skor secara berkala, identifikasi subtopik yang perlu diperkuat, dan ikuti jalur rekomendasi materi yang dipersonalisasi.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={onStartDiagnostic}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B1936] hover:bg-[#132D5E] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            <Target className="w-4 h-4" />
            Tryout TKA & Asesmen SMP
          </button>
          <button
            onClick={handleDownloadCsv}
            disabled={studentState.attempts.length === 0}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] text-[#0B1730] dark:text-white text-xs font-semibold hover:bg-[#F1F5FB] dark:hover:bg-[#152544] disabled:opacity-40 transition-colors whitespace-nowrap cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Unduh Laporan CSV
          </button>
        </div>
      </div>

      {/* KPI Summary Strip (4 metrics) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-1">
          <div className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">Rata-rata Skor</div>
          <div className="text-2xl md:text-3xl font-bold font-mono-num text-[#0B1730] dark:text-white">
            {studentState.avgScore}%
          </div>
          <div className="text-xs text-[#64748B] dark:text-[#7E96BF]">
            Dari {studentState.quizzesCompleted} sesi selesai
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-1">
          <div className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">Penguasaan Matematika</div>
          <div className="text-2xl md:text-3xl font-bold font-mono-num text-[#132D5E] dark:text-[#38BDF8]">
            {mathAvg}%
          </div>
          <div className="text-xs text-[#64748B] dark:text-[#7E96BF]">
            {mathTopics.length} topik kurikulum inti
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-1">
          <div className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">Penguasaan Fisika</div>
          <div className="text-2xl md:text-3xl font-bold font-mono-num text-[#B45309] dark:text-[#FBBF24]">
            {physicsAvg}%
          </div>
          <div className="text-xs text-[#64748B] dark:text-[#7E96BF]">
            {physicsTopics.length} topik kurikulum inti
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-1">
          <div className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">Waktu Fokus Belajar</div>
          <div className="text-2xl md:text-3xl font-bold font-mono-num text-[#0B1730] dark:text-white">
            {studentState.attempts.length > 0 ? `${totalStudyMinutes} mnt` : '0 mnt'}
          </div>
          <div className="text-xs text-[#64748B] dark:text-[#7E96BF]">
            Streak aktif {studentState.streakDays} hari
          </div>
        </div>
      </div>

      {/* Trend Chart + Mastery Breakdown */}
      <div className="grid lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#1D4ED8] dark:text-[#38BDF8]" />
              <h2 className="text-lg font-bold text-[#0B1730] dark:text-white">
                Grafik Perkembangan Skor Berkala
              </h2>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-lg bg-[#F1F5FB] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A]">
              {(['all', 'matematika', 'fisika'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSubjectFilter(tab)}
                  className={`px-3 py-1 rounded-md text-xs font-semibold capitalize cursor-pointer ${
                    subjectFilter === tab
                      ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                      : 'text-[#4A5B7C] dark:text-[#9CB0D4]'
                  }`}
                >
                  {tab === 'all' ? 'Semua' : tab}
                </button>
              ))}
            </div>
          </div>

          {chartCoords.length === 0 ? (
            <div className="h-[220px] rounded-xl bg-[#F8FAFC] dark:bg-[#091428] border border-dashed border-[#CBD5E1] dark:border-[#1E335A] flex flex-col items-center justify-center text-center p-6 space-y-3">
              <BarChart3 className="w-8 h-8 text-[#64748B] dark:text-[#7E96BF]" />
              <p className="text-sm text-[#4A5B7C] dark:text-[#9CB0D4] max-w-sm">
                Belum ada riwayat latihan atau kuis pada filter ini. Selesaikan satu sesi untuk melihat grafik perkembanganmu.
              </p>
            </div>
          ) : (
            <svg
              viewBox={`0 0 ${chartW} ${chartH}`}
              className="w-full h-auto rounded-xl bg-[#071124] border border-[#1E3A6E]"
            >
              {[0, 25, 50, 75, 100].map((val) => {
                const y = chartH - padB - (val / 100) * (chartH - padT - padB);
                return (
                  <g key={val}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={chartW - padR}
                      y2={y}
                      stroke="#1E335A"
                      strokeWidth={1}
                    />
                    <text
                      x={padL - 8}
                      y={y + 4}
                      textAnchor="end"
                      fill="#93C5FD"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {val}%
                    </text>
                  </g>
                );
              })}

              {chartCoords.length > 1 && (
                <polyline
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={polylinePts}
                />
              )}

              {chartCoords.map((pt, i) => (
                <g key={pt.att.id}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={5}
                    fill={pt.att.score >= 80 ? '#10B981' : pt.att.score >= 55 ? '#FBBF24' : '#FB7185'}
                    stroke="#FFFFFF"
                    strokeWidth={1.5}
                  />
                  <text
                    x={pt.x}
                    y={chartH - 12}
                    textAnchor="middle"
                    fill="#9CB0D4"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    S{i + 1}
                  </text>
                </g>
              ))}
            </svg>
          )}
        </section>

        {/* Per-Topic Mastery Progress */}
        <section className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#0B1730] dark:text-white">
            Peta Penguasaan Topik
          </h2>

          <div className="space-y-3.5 max-h-[310px] overflow-y-auto pr-1">
            {LEARNING_TOPICS.map((topic) => {
              const rec = studentState.topicMastery[topic.id];
              const pct = rec?.masteryPercent || 0;
              const statusLabel = !rec
                ? 'Belum Diuji'
                : rec.status === 'mahir'
                ? 'Mahir'
                : rec.status === 'berkembang'
                ? 'Berkembang'
                : 'Dasar';

              return (
                <div key={topic.id} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <button
                      onClick={() => onStartTopicMode(topic.id, 'overview')}
                      className="font-semibold text-[#0B1730] dark:text-white hover:underline text-left truncate cursor-pointer"
                    >
                      {topic.title}
                    </button>
                    <span className="font-mono-num text-[#4A5B7C] dark:text-[#9CB0D4] shrink-0">
                      {pct}% · {statusLabel}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#E8EEF7] dark:bg-[#152544] overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        pct >= 80
                          ? 'bg-emerald-600 dark:bg-emerald-400'
                          : pct >= 55
                          ? 'bg-[#D97706] dark:bg-[#FBBF24]'
                          : 'bg-[#1D4ED8] dark:bg-[#38BDF8]'
                      }`}
                      style={{ width: `${Math.max(pct, 3)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Personalized Learning Recommendations */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-[#0B1730] dark:text-white">
            Rekomendasi Materi Belajar Terpersonalisasi
          </h2>
          <p className="text-sm text-[#4A5B7C] dark:text-[#9CB0D4]">
            Disusun otomatis sesuai tingkat pemahamanmu pada setiap topik Matematika dan Fisika.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {recommendations.slice(0, 4).map((rec) => {
            const priorityText =
              rec.priority === 'perlu_penguatan'
                ? 'Prioritas Penguatan Dasar'
                : rec.priority === 'siap_lanjutan'
                ? 'Siap Konsep Lanjutan'
                : 'Tingkatkan Penguasaan';

            const actionLabel =
              rec.recommendedMode === 'latihan'
                ? 'Mulai Latihan'
                : rec.recommendedMode === 'tka'
                ? 'Latih Soal TKA'
                : rec.recommendedMode === 'asesmen'
                ? 'Tantang Lanjutan'
                : 'Ikuti Kuis';

            return (
              <div
                key={rec.topicId + rec.priority}
                className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
                    <span>{rec.subject === 'matematika' ? 'Matematika' : 'Fisika'}</span>
                    <span className="font-semibold text-[#132D5E] dark:text-[#38BDF8]">
                      {priorityText}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#0B1730] dark:text-white">
                    {rec.title}
                  </h3>
                  <p className="text-xs text-[#4A5B7C] dark:text-[#CBD8F0] leading-relaxed">
                    <MathText text={rec.reason} />
                  </p>
                </div>

                <div className="pt-3 border-t border-[#EBF0F7] dark:border-[#1A2D4F] flex items-center justify-between gap-3">
                  <span className="text-xs text-[#64748B] dark:text-[#9CB0D4] truncate">
                    Fokus: <MathText text={rec.focusConcept} />
                  </span>
                  <button
                    onClick={() => onStartTopicMode(rec.topicId, rec.recommendedMode)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B1936] hover:bg-[#132D5E] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {actionLabel}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Detailed Attempt History Table */}
      <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-4">
        <h2 className="text-lg font-bold text-[#0B1730] dark:text-white">
          Riwayat Latihan, Kuis & Asesmen
        </h2>

        {studentState.attempts.length === 0 ? (
          <p className="text-sm text-[#4A5B7C] dark:text-[#9CB0D4] py-4">
            Belum ada riwayat sesi yang tercatat. Pilih salah satu topik Matematika atau Fisika untuk mulai belajar.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#E2E8F0] dark:border-[#1E335A] text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
                  <th className="py-3 pr-4 font-semibold">Waktu</th>
                  <th className="py-3 pr-4 font-semibold">Materi</th>
                  <th className="py-3 pr-4 font-semibold">Mode</th>
                  <th className="py-3 pr-4 font-semibold text-right">Skor</th>
                  <th className="py-3 pr-4 font-semibold text-right">Benar</th>
                  <th className="py-3 font-semibold text-right">Status Sinkron</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EBF0F7] dark:divide-[#1A2D4F]">
                {studentState.attempts.slice(0, 15).map((att) => (
                  <tr key={att.id}>
                    <td className="py-3 pr-4 text-xs text-[#4A5B7C] dark:text-[#9CB0D4] font-mono-num whitespace-nowrap">
                      {new Date(att.createdAtIso).toLocaleDateString('id-ID', {
                        day: '2-digit',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                    <td className="py-3 pr-4 font-medium text-[#0B1730] dark:text-white">
                      {att.topicTitle}
                    </td>
                    <td className="py-3 pr-4 text-xs capitalize text-[#354B73] dark:text-[#CBD8F0]">
                      {att.mode}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono-num font-bold text-[#0B1730] dark:text-white">
                      {att.score}%
                    </td>
                    <td className="py-3 pr-4 text-right font-mono-num text-[#4A5B7C] dark:text-[#9CB0D4]">
                      {att.correctCount}/{att.totalQuestions}
                    </td>
                    <td className="py-3 text-right text-xs">
                      {att.synced ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Tersinkron
                        </span>
                      ) : (
                        <span className="text-amber-700 dark:text-amber-300 font-medium">
                          Antrean Offline
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
