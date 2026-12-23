import React, { useEffect, useMemo, useState } from 'react';
import { Clock, Edit3, Globe2, MapPin, RefreshCw, Search, Trophy } from 'lucide-react';
import { getTopVisitorsByPeriod } from '../services/learningEngine';
import {
  VisitorCountryStatRecord,
  VisitorPageKey,
  VisitorPeriodKey,
  VisitorProfileRecord,
} from '../types';
import {
  DEFAULT_PRAYER_CITY,
  fetchPrayerTimesForIndonesianCity,
  getCurrentCityClockInfo,
  getLocalPrayerTimesByCity,
  INDONESIA_CITIES,
  PrayerScheduleResult,
} from '../utils/prayerTimes';

interface LeftSidebarPanelProps {
  isOffline: boolean;
  visitorStats: VisitorCountryStatRecord[];
  visitorProfiles: VisitorProfileRecord[];
  activeVisitorName: string;
  isLoadingStats: boolean;
  onRefreshStats: () => void;
  onEditVisitorName: () => void;
}

const CITY_STORAGE_KEY = 'fima_prayer_city_v1';

const PAGE_LABELS: Record<VisitorPageKey, string> = {
  beranda: 'Beranda',
  materi: 'Materi & Kuis',
  relasi: 'Relasi Nyata',
  simulasi: 'Simulasi',
  analitik: 'Analitik',
  peringkat: 'Peringkat',
  esurvey: 'E-Survey',
  glosarium: 'Glosarium',
  donasi: 'Donasi',
  forum: 'Forum Santri',
  login: 'Menu Login',
  pengguna: 'Pengguna Lain',
  superadmin: 'Superadmin',
};

export const LeftSidebarPanel: React.FC<LeftSidebarPanelProps> = ({
  isOffline,
  visitorStats,
  visitorProfiles,
  activeVisitorName,
  isLoadingStats,
  onRefreshStats,
  onEditVisitorName,
}) => {
  const [cityInput, setCityInput] = useState<string>(() => {
    try {
      return localStorage.getItem(CITY_STORAGE_KEY) || DEFAULT_PRAYER_CITY;
    } catch {
      return DEFAULT_PRAYER_CITY;
    }
  });
  const [schedule, setSchedule] = useState<PrayerScheduleResult>(() =>
    getLocalPrayerTimesByCity(cityInput)
  );
  const [prayerError, setPrayerError] = useState<string | null>(null);
  const [isLoadingPrayer, setIsLoadingPrayer] = useState(false);
  const [nowTick, setNowTick] = useState<Date>(() => new Date());

  const [statsTab, setStatsTab] = useState<'negara' | 'halaman' | 'top5'>('top5');
  const [topPeriod, setTopPeriod] = useState<VisitorPeriodKey>('harian');
  const [selectedCountryCode, setSelectedCountryCode] = useState<string>('ALL');

  // Update real-time clock every second
  useEffect(() => {
    const t = window.setInterval(() => setNowTick(new Date()), 1000);
    return () => window.clearInterval(t);
  }, []);

  // Initial load for saved city
  useEffect(() => {
    let cancelled = false;
    const saved = (() => {
      try {
        return localStorage.getItem(CITY_STORAGE_KEY) || DEFAULT_PRAYER_CITY;
      } catch {
        return DEFAULT_PRAYER_CITY;
      }
    })();

    fetchPrayerTimesForIndonesianCity(saved, !isOffline)
      .then((res) => {
        if (!cancelled) {
          setSchedule(res);
          setPrayerError(null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setSchedule(getLocalPrayerTimesByCity(saved));
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isOffline]);

  const handleCitySearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = cityInput.trim();
    if (!cleaned) return;
    setIsLoadingPrayer(true);
    setPrayerError(null);
    try {
      const result = await fetchPrayerTimesForIndonesianCity(cleaned, !isOffline);
      setSchedule(result);
      setCityInput(result.cityName);
      try {
        localStorage.setItem(CITY_STORAGE_KEY, result.cityName);
      } catch {
        // ignore storage errors
      }
    } catch (err) {
      setPrayerError(
        err instanceof Error ? err.message : 'Kabupaten/kota tidak ditemukan di Indonesia.'
      );
    } finally {
      setIsLoadingPrayer(false);
    }
  };

  const clockInfo = useMemo(
    () => getCurrentCityClockInfo(schedule.tzOffset, schedule, nowTick),
    [schedule, nowTick]
  );

  const totalWebsiteVisits = useMemo(
    () => visitorStats.reduce((sum, item) => sum + item.totalVisits, 0),
    [visitorStats]
  );

  const aggregatedPageViews = useMemo(() => {
    const counts: Record<string, number> = {};
    const targetList =
      selectedCountryCode === 'ALL'
        ? visitorStats
        : visitorStats.filter((s) => s.countryCode === selectedCountryCode);

    targetList.forEach((country) => {
      Object.entries(country.pageViews || {}).forEach(([pageKey, val]) => {
        counts[pageKey] = (counts[pageKey] || 0) + Number(val || 0);
      });
    });

    return Object.entries(counts)
      .map(([key, count]) => ({
        key: key as VisitorPageKey,
        label: PAGE_LABELS[key as VisitorPageKey] || key,
        count,
      }))
      .sort((a, b) => b.count - a.count);
  }, [visitorStats, selectedCountryCode]);

  const totalPageViewsCount = useMemo(
    () => aggregatedPageViews.reduce((s, p) => s + p.count, 0),
    [aggregatedPageViews]
  );

  const topFiveVisitors = useMemo(
    () => getTopVisitorsByPeriod(visitorProfiles, topPeriod, 5),
    [visitorProfiles, topPeriod]
  );

  const prayerRows: {
    key: 'subuh' | 'terbit' | 'dzuhur' | 'ashar' | 'maghrib' | 'isya';
    label: string;
    time: string;
  }[] = [
    { key: 'subuh', label: 'Subuh', time: schedule.timings.subuh },
    { key: 'terbit', label: 'Terbit', time: schedule.timings.terbit },
    { key: 'dzuhur', label: 'Dzuhur', time: schedule.timings.dzuhur },
    { key: 'ashar', label: 'Ashar', time: schedule.timings.ashar },
    { key: 'maghrib', label: 'Maghrib', time: schedule.timings.maghrib },
    { key: 'isya', label: 'Isya', time: schedule.timings.isya },
  ];

  return (
    <div className="space-y-5">
      {/* 1. Automatic Indonesia Prayer Times Widget */}
      <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-4 space-y-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-0.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
              <Clock className="w-3.5 h-3.5" />
              <span>Jadwal Shalat Otomatis</span>
            </div>
            <h2 className="text-sm font-bold text-[#0B1730] dark:text-white leading-snug">
              Waktu Shalat Indonesia
            </h2>
          </div>
          <span className="text-[11px] font-bold font-mono-num text-[#B45309] dark:text-[#FBBF24]">
            {schedule.tzLabel}
          </span>
        </div>

        <form onSubmit={handleCitySearch} className="space-y-2">
          <label className="block text-[11px] text-[#4A5B7C] dark:text-[#9CB0D4]">
            Ketik nama Kabupaten / Kota di Indonesia
          </label>
          <div className="flex items-center gap-1.5">
            <div className="relative flex-1 min-w-0">
              <Search className="w-3.5 h-3.5 text-[#64748B] absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                list="fima-indonesia-cities"
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
                placeholder="Mis. Lombok Timur, Mataram, Bandung..."
                aria-label="Nama kabupaten atau kota di Indonesia"
                className="w-full pl-8 pr-2.5 py-1.5 rounded-xl bg-[#F6F8FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-xs text-[#0B1730] dark:text-white focus:outline-none focus:border-[#2563EB]"
              />
              <datalist id="fima-indonesia-cities">
                {INDONESIA_CITIES.map((c) => (
                  <option key={c.name} value={c.name} />
                ))}
              </datalist>
            </div>
            <button
              type="submit"
              disabled={isLoadingPrayer}
              className="px-3 py-1.5 rounded-xl bg-[#0B1936] hover:bg-[#152E61] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
            >
              {isLoadingPrayer ? '...' : 'Cek'}
            </button>
          </div>
          {prayerError && (
            <p className="text-[11px] font-semibold text-rose-700 dark:text-rose-300">
              {prayerError}
            </p>
          )}
        </form>

        {/* Active City & Real-Time Clock Strip */}
        <div className="rounded-xl bg-[#0B1936] text-white p-3 space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[11px] text-[#93C5FD]">
            <span className="inline-flex items-center gap-1 truncate">
              <MapPin className="w-3 h-3 shrink-0" />
              <span className="truncate">{schedule.cityName}</span>
            </span>
            <span className="shrink-0">{schedule.dateLabel}</span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <div className="text-xl font-extrabold font-mono-num tracking-tight">
              {clockInfo.currentClock}
            </div>
            <div className="text-[11px] font-semibold text-[#FBBF24] text-right">
              Menuju {clockInfo.nextPrayerLabel} · {clockInfo.countdownLabel}
            </div>
          </div>
        </div>

        {/* 6 Prayer Times Table */}
        <div className="divide-y divide-[#EBF0F7] dark:divide-[#1A2D4F] text-xs">
          {prayerRows.map((row) => {
            const isNext = row.key === clockInfo.nextPrayerKey;
            return (
              <div
                key={row.key}
                className={`py-1.5 px-2 flex items-center justify-between rounded-lg ${
                  isNext
                    ? 'bg-[#EEF2F9] dark:bg-[#132544] font-bold text-[#0B1730] dark:text-white'
                    : 'text-[#334155] dark:text-[#CBD8F0]'
                }`}
              >
                <span>
                  {row.label}
                  {isNext && (
                    <span className="ml-1.5 text-[10px] font-bold text-[#1D4ED8] dark:text-[#38BDF8]">
                      Berikutnya
                    </span>
                  )}
                </span>
                <span className="font-mono-num font-semibold">{row.time}</span>
              </div>
            );
          })}
        </div>

        <div className="text-[11px] text-[#64748B] dark:text-[#7E96BF]">
          {schedule.province} · Standar Kemenag RI
        </div>
      </section>

      {/* 2. Visitor Country & Page Statistics Widget */}
      <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-4 space-y-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-0.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <Globe2 className="w-3.5 h-3.5" />
              <span>Statistik Pengunjung</span>
            </div>
            <h2 className="text-sm font-bold text-[#0B1730] dark:text-white leading-snug">
              Kunjungan Web &amp; Page per Negara
            </h2>
          </div>

          <button
            type="button"
            onClick={onRefreshStats}
            disabled={isLoadingStats}
            title="Segarkan statistik kunjungan"
            className="p-1.5 rounded-lg bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-[#354B73] dark:text-[#CBD8F0] hover:border-[#1D4ED8] cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoadingStats ? 'animate-spin' : ''}`} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="rounded-xl bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] p-2.5">
            <div className="text-[11px] text-[#4A5B7C] dark:text-[#9CB0D4]">Total Kunjungan</div>
            <div className="text-lg font-extrabold font-mono-num text-[#0B1730] dark:text-white">
              {totalWebsiteVisits.toLocaleString('id-ID')}
            </div>
          </div>
          <div className="rounded-xl bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] p-2.5">
            <div className="text-[11px] text-[#4A5B7C] dark:text-[#9CB0D4]">Negara Tercatat</div>
            <div className="text-lg font-extrabold font-mono-num text-[#1D4ED8] dark:text-[#38BDF8]">
              {visitorStats.length}
            </div>
          </div>
        </div>

        {/* Active Visitor Name Strip */}
        <div className="flex items-center justify-between gap-2 rounded-xl bg-[#F4F7FC] dark:bg-[#091428] border border-[#E2E8F2] dark:border-[#1B3057] px-3 py-2 text-xs">
          <div className="min-w-0">
            <div className="text-[10px] text-[#64748B] dark:text-[#7E96BF]">Nama Pengunjung</div>
            <div className="font-bold text-[#0B1730] dark:text-white truncate">
              {activeVisitorName || 'Belum diisi'}
            </div>
          </div>
          <button
            type="button"
            onClick={onEditVisitorName}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] text-[11px] font-semibold text-[#1D4ED8] dark:text-[#38BDF8] hover:border-[#1D4ED8] shrink-0 cursor-pointer"
          >
            <Edit3 className="w-3 h-3" />
            {activeVisitorName ? 'Ubah' : 'Isi'}
          </button>
        </div>

        {/* Segmented Control: Top 5 | Negara | Halaman */}
        <div className="grid grid-cols-3 gap-1 p-1 bg-[#F4F7FC] dark:bg-[#091428] rounded-xl border border-[#DCE4F0] dark:border-[#1E335A]">
          <button
            type="button"
            onClick={() => setStatsTab('top5')}
            className={`py-1.5 rounded-lg text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              statsTab === 'top5'
                ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                : 'text-[#4A5B7C] dark:text-[#9CB0D4]'
            }`}
          >
            Top 5
          </button>
          <button
            type="button"
            onClick={() => setStatsTab('negara')}
            className={`py-1.5 rounded-lg text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              statsTab === 'negara'
                ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                : 'text-[#4A5B7C] dark:text-[#9CB0D4]'
            }`}
          >
            Negara
          </button>
          <button
            type="button"
            onClick={() => setStatsTab('halaman')}
            className={`py-1.5 rounded-lg text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              statsTab === 'halaman'
                ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                : 'text-[#4A5B7C] dark:text-[#9CB0D4]'
            }`}
          >
            Halaman
          </button>
        </div>

        {statsTab === 'top5' ? (
          <div className="space-y-2.5">
            <div className="grid grid-cols-4 gap-1">
              {(
                [
                  { id: 'harian' as const, label: 'Hari' },
                  { id: 'mingguan' as const, label: 'Pekan' },
                  { id: 'bulanan' as const, label: 'Bulan' },
                  { id: 'sepanjang_masa' as const, label: 'Semua' },
                ]
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setTopPeriod(p.id)}
                  className={`py-1 rounded-lg text-[10px] font-semibold transition-colors cursor-pointer ${
                    topPeriod === p.id
                      ? 'bg-[#F59E0B] text-[#071124]'
                      : 'bg-[#F1F5FB] dark:bg-[#091428] text-[#4A5B7C] dark:text-[#9CB0D4]'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {topFiveVisitors.length === 0 ? (
              <div className="rounded-xl bg-[#F7F9FD] dark:bg-[#091428] border border-[#E2E8F2] dark:border-[#1B3057] p-3 text-center space-y-1.5">
                <Trophy className="w-4 h-4 mx-auto text-[#B45309] dark:text-[#FBBF24]" />
                <p className="text-[11px] text-[#64748B] dark:text-[#9CB0D4]">
                  Belum ada pengunjung tercatat di periode ini.
                </p>
                <button
                  type="button"
                  onClick={onEditVisitorName}
                  className="text-[11px] font-semibold text-[#1D4ED8] dark:text-[#38BDF8] hover:underline cursor-pointer"
                >
                  Tulis namamu sekarang →
                </button>
              </div>
            ) : (
              <div className="space-y-1.5">
                {topFiveVisitors.map((v, idx) => (
                  <div
                    key={v.id}
                    className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg bg-[#F7F9FD] dark:bg-[#091428] text-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-extrabold font-mono-num shrink-0 ${
                          idx === 0
                            ? 'bg-[#F59E0B] text-[#071124]'
                            : 'bg-[#DCE4F0] dark:bg-[#1E335A] text-[#0B1730] dark:text-white'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className="font-semibold text-[#0B1730] dark:text-white truncate">
                        {v.displayName}
                      </span>
                    </div>
                    <span className="font-mono-num text-[11px] font-bold text-[#1D4ED8] dark:text-[#FBBF24] shrink-0">
                      {v.periodCount}×
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : visitorStats.length === 0 ? (
          <p className="text-xs text-[#64748B] dark:text-[#9CB0D4] py-2">
            {isLoadingStats
              ? 'Memuat data kunjungan...'
              : 'Mencatat kunjungan pertama sesi ini...'}
          </p>
        ) : statsTab === 'negara' ? (
          <div className="space-y-2.5 max-h-60 overflow-y-auto pr-0.5">
            {visitorStats.map((item) => {
              const pct =
                totalWebsiteVisits > 0
                  ? Math.max(4, Math.round((item.totalVisits / totalWebsiteVisits) * 100))
                  : 0;
              return (
                <button
                  key={item.countryCode}
                  type="button"
                  onClick={() => {
                    setSelectedCountryCode(item.countryCode);
                    setStatsTab('halaman');
                  }}
                  title={`Klik untuk melihat rincian halaman dari ${item.countryName}`}
                  className="w-full text-left space-y-1 group cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#0B1730] dark:text-white truncate group-hover:text-[#1D4ED8] dark:group-hover:text-[#38BDF8]">
                      <span className="font-mono-num text-[#64748B] dark:text-[#9CB0D4] mr-1.5">
                        {item.countryCode}
                      </span>
                      {item.countryName}
                    </span>
                    <span className="font-mono-num font-bold text-[#0B1730] dark:text-[#FBBF24] shrink-0">
                      {item.totalVisits}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#E8EEF7] dark:bg-[#091428] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#1D4ED8] dark:bg-[#38BDF8]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="space-y-2.5">
            {visitorStats.length > 1 && (
              <select
                value={selectedCountryCode}
                onChange={(e) => setSelectedCountryCode(e.target.value)}
                aria-label="Filter statistik halaman per negara"
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#F6F8FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-xs text-[#0B1730] dark:text-white"
              >
                <option value="ALL">Semua Negara ({totalWebsiteVisits})</option>
                {visitorStats.map((c) => (
                  <option key={c.countryCode} value={c.countryCode}>
                    {c.countryName} ({c.countryCode})
                  </option>
                ))}
              </select>
            )}

            <div className="space-y-2 max-h-52 overflow-y-auto pr-0.5">
              {aggregatedPageViews.length === 0 ? (
                <p className="text-xs text-[#64748B] dark:text-[#9CB0D4]">
                  Belum ada data halaman untuk negara ini.
                </p>
              ) : (
                aggregatedPageViews.map((page) => {
                  const pct =
                    totalPageViewsCount > 0
                      ? Math.max(5, Math.round((page.count / totalPageViewsCount) * 100))
                      : 0;
                  return (
                    <div key={page.key} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-[#334155] dark:text-[#CBD8F0] truncate">
                          {page.label}
                        </span>
                        <span className="font-mono-num font-bold text-[#0B1730] dark:text-white shrink-0">
                          {page.count}
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-[#E8EEF7] dark:bg-[#091428] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-emerald-600 dark:bg-emerald-400"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
