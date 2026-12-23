import React, { useMemo, useState } from 'react';
import { Keyboard, RotateCcw, CheckCircle2 } from 'lucide-react';
import { TYPING_DRILLS } from '../data/computerOfficeData';

type FingerId =
  | 'l_pinky'
  | 'l_ring'
  | 'l_middle'
  | 'l_index'
  | 'r_index'
  | 'r_middle'
  | 'r_ring'
  | 'r_pinky'
  | 'thumb';

const FINGER_META: Record<FingerId, { label: string; bg: string; border: string; text: string }> = {
  l_pinky: {
    label: 'Kelingking Kiri',
    bg: 'bg-rose-100 dark:bg-rose-950/60',
    border: 'border-rose-400 dark:border-rose-700',
    text: 'text-rose-900 dark:text-rose-200',
  },
  l_ring: {
    label: 'Jari Manis Kiri',
    bg: 'bg-amber-100 dark:bg-amber-950/60',
    border: 'border-amber-400 dark:border-amber-700',
    text: 'text-amber-900 dark:text-amber-200',
  },
  l_middle: {
    label: 'Jari Tengah Kiri',
    bg: 'bg-emerald-100 dark:bg-emerald-950/60',
    border: 'border-emerald-400 dark:border-emerald-700',
    text: 'text-emerald-900 dark:text-emerald-200',
  },
  l_index: {
    label: 'Telunjuk Kiri',
    bg: 'bg-sky-100 dark:bg-sky-950/60',
    border: 'border-sky-400 dark:border-sky-700',
    text: 'text-sky-900 dark:text-sky-200',
  },
  r_index: {
    label: 'Telunjuk Kanan',
    bg: 'bg-indigo-100 dark:bg-indigo-950/60',
    border: 'border-indigo-400 dark:border-indigo-700',
    text: 'text-indigo-900 dark:text-indigo-200',
  },
  r_middle: {
    label: 'Jari Tengah Kanan',
    bg: 'bg-emerald-100 dark:bg-emerald-950/60',
    border: 'border-emerald-400 dark:border-emerald-700',
    text: 'text-emerald-900 dark:text-emerald-200',
  },
  r_ring: {
    label: 'Jari Manis Kanan',
    bg: 'bg-amber-100 dark:bg-amber-950/60',
    border: 'border-amber-400 dark:border-amber-700',
    text: 'text-amber-900 dark:text-amber-200',
  },
  r_pinky: {
    label: 'Kelingking Kanan',
    bg: 'bg-rose-100 dark:bg-rose-950/60',
    border: 'border-rose-400 dark:border-rose-700',
    text: 'text-rose-900 dark:text-rose-200',
  },
  thumb: {
    label: 'Ibu Jari (Kiri / Kanan)',
    bg: 'bg-slate-200 dark:bg-slate-800',
    border: 'border-slate-400 dark:border-slate-600',
    text: 'text-slate-900 dark:text-slate-100',
  },
};

interface KeySpec {
  key: string;
  label: string;
  finger: FingerId;
  bump?: boolean;
  wide?: string;
}

const KEYBOARD_ROWS: KeySpec[][] = [
  [
    { key: 'q', label: 'Q', finger: 'l_pinky' },
    { key: 'w', label: 'W', finger: 'l_ring' },
    { key: 'e', label: 'E', finger: 'l_middle' },
    { key: 'r', label: 'R', finger: 'l_index' },
    { key: 't', label: 'T', finger: 'l_index' },
    { key: 'y', label: 'Y', finger: 'r_index' },
    { key: 'u', label: 'U', finger: 'r_index' },
    { key: 'i', label: 'I', finger: 'r_middle' },
    { key: 'o', label: 'O', finger: 'r_ring' },
    { key: 'p', label: 'P', finger: 'r_pinky' },
  ],
  [
    { key: 'a', label: 'A', finger: 'l_pinky' },
    { key: 's', label: 'S', finger: 'l_ring' },
    { key: 'd', label: 'D', finger: 'l_middle' },
    { key: 'f', label: 'F', finger: 'l_index', bump: true },
    { key: 'g', label: 'G', finger: 'l_index' },
    { key: 'h', label: 'H', finger: 'r_index' },
    { key: 'j', label: 'J', finger: 'r_index', bump: true },
    { key: 'k', label: 'K', finger: 'r_middle' },
    { key: 'l', label: 'L', finger: 'r_ring' },
    { key: ';', label: ';', finger: 'r_pinky' },
  ],
  [
    { key: 'z', label: 'Z', finger: 'l_pinky' },
    { key: 'x', label: 'X', finger: 'l_ring' },
    { key: 'c', label: 'C', finger: 'l_middle' },
    { key: 'v', label: 'V', finger: 'l_index' },
    { key: 'b', label: 'B', finger: 'l_index' },
    { key: 'n', label: 'N', finger: 'r_index' },
    { key: 'm', label: 'M', finger: 'r_index' },
    { key: ',', label: ',', finger: 'r_middle' },
    { key: '.', label: '.', finger: 'r_ring' },
    { key: '/', label: '/', finger: 'r_pinky' },
  ],
  [{ key: ' ', label: 'SPASI (Ibu Jari)', finger: 'thumb', wide: 'w-full max-w-md' }],
];

const KEY_TO_FINGER: Record<string, FingerId> = {};
KEYBOARD_ROWS.forEach((row) =>
  row.forEach((spec) => {
    KEY_TO_FINGER[spec.key] = spec.finger;
  })
);

export const TenFingerTypingLab: React.FC = () => {
  const [drillId, setDrillId] = useState<string>(TYPING_DRILLS[0].id);
  const [typed, setTyped] = useState<string>('');
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [finishedAt, setFinishedAt] = useState<number | null>(null);
  const [inspectedKey, setInspectedKey] = useState<string | null>(null);

  const drill = useMemo(
    () => TYPING_DRILLS.find((d) => d.id === drillId) || TYPING_DRILLS[0],
    [drillId]
  );

  const target = drill.text;
  const isFinished = typed.length >= target.length && typed.length > 0;
  const nextChar = !isFinished ? target[typed.length]?.toLowerCase() : null;
  const activeKey = inspectedKey ?? nextChar;
  const activeFinger = activeKey ? KEY_TO_FINGER[activeKey] : null;

  const stats = useMemo(() => {
    let correct = 0;
    for (let i = 0; i < typed.length; i += 1) {
      if (typed[i] === target[i]) correct += 1;
    }
    const accuracy = typed.length > 0 ? Math.round((correct / typed.length) * 100) : 100;
    const endMs = finishedAt || Date.now();
    const minutes = startedAt ? Math.max(0.05, (endMs - startedAt) / 60000) : 0;
    const cpm = minutes > 0 ? Math.round(correct / minutes) : 0;
    return { correct, errors: Math.max(0, typed.length - correct), accuracy, cpm };
  }, [typed, target, startedAt, finishedAt]);

  const handleChangeDrill = (id: string) => {
    setDrillId(id);
    setTyped('');
    setStartedAt(null);
    setFinishedAt(null);
    setInspectedKey(null);
  };

  const handleTypeInput = (value: string) => {
    const trimmed = value.slice(0, target.length);
    if (!startedAt && trimmed.length > 0) {
      setStartedAt(Date.now());
    }
    setTyped(trimmed);
    setInspectedKey(null);
    if (trimmed.length === target.length) {
      setFinishedAt(Date.now());
    } else if (finishedAt) {
      setFinishedAt(null);
    }
  };

  const handleReset = () => {
    setTyped('');
    setStartedAt(null);
    setFinishedAt(null);
    setInspectedKey(null);
  };

  return (
    <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 sm:p-6 md:p-7 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
            <Keyboard className="w-4 h-4 shrink-0" />
            <span>Laboratorium Praktik Langsung · Peta Warna 10 Jari</span>
          </div>
          <h2 className="text-lg md:text-xl font-bold text-[#0B1730] dark:text-white">
            Latihan Mengetik 10 Jari Interaktif
          </h2>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EEF2F9] dark:bg-[#152544] text-[#0B1730] dark:text-[#CBD8F0] text-xs font-semibold whitespace-nowrap self-start md:self-auto cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Ulangi Latihan
        </button>
      </div>

      {/* Level Chooser */}
      <div className="grid sm:grid-cols-3 gap-2.5">
        {TYPING_DRILLS.map((item) => {
          const isActive = item.id === drillId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleChangeDrill(item.id)}
              className={`text-left px-4 py-3 rounded-xl border transition-colors cursor-pointer space-y-0.5 ${
                isActive
                  ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white border-[#0B1936] dark:border-[#3B82F6]'
                  : 'bg-[#F8FAFC] dark:bg-[#091428] text-[#1E293B] dark:text-[#CBD8F0] border-[#DCE4F0] dark:border-[#1E335A] hover:border-[#93C5FD]'
              }`}
            >
              <div
                className={`text-[11px] font-semibold ${
                  isActive ? 'text-[#FDE68A]' : 'text-[#64748B] dark:text-[#9CB0D4]'
                }`}
              >
                {item.levelLabel}
              </div>
              <div className="text-xs sm:text-sm font-bold">{item.title}</div>
            </button>
          );
        })}
      </div>

      {/* Target Sentence Display */}
      <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#071124] border border-[#DCE4F0] dark:border-[#1E335A] p-4 sm:p-5 space-y-3">
        <p className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">{drill.description}</p>
        <div
          className="font-mono text-base sm:text-xl tracking-wide leading-relaxed select-none break-words"
          aria-label="Teks latihan mengetik"
        >
          {target.split('').map((ch, idx) => {
            const isTyped = idx < typed.length;
            const isCorrect = isTyped && typed[idx] === ch;
            const isCurrent = idx === typed.length && !isFinished;
            const displayChar = ch === ' ' ? '␣' : ch;
            return (
              <span
                key={idx}
                className={`inline-block px-[1px] rounded ${
                  isCurrent
                    ? 'bg-[#F59E0B] text-[#071124] font-bold'
                    : isTyped
                    ? isCorrect
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'bg-rose-200 dark:bg-rose-900/70 text-rose-900 dark:text-rose-100 underline'
                    : 'text-[#64748B] dark:text-[#94A3B8]'
                }`}
              >
                {displayChar}
              </span>
            );
          })}
        </div>

        <input
          type="text"
          value={typed}
          onChange={(e) => handleTypeInput(e.target.value)}
          spellCheck={false}
          autoComplete="off"
          placeholder="Klik di sini lalu mulai mengetik mengikuti huruf berwarna kuning..."
          className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#0E1B33] border-2 border-[#CBD5E1] dark:border-[#2D5194] focus:border-[#2563EB] focus:outline-none font-mono text-sm sm:text-base text-[#0B1730] dark:text-white"
        />

        {/* Compact Metrics */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs pt-1">
          <div className="flex flex-wrap items-center gap-4 tabular-nums">
            <span>
              <strong className="text-[#0B1730] dark:text-white">{stats.accuracy}%</strong>{' '}
              <span className="text-[#64748B] dark:text-[#9CB0D4]">Akurasi</span>
            </span>
            <span>
              <strong className="text-[#0B1730] dark:text-white">{stats.cpm}</strong>{' '}
              <span className="text-[#64748B] dark:text-[#9CB0D4]">Huruf/menit</span>
            </span>
            <span>
              <strong className="text-rose-600 dark:text-rose-400">{stats.errors}</strong>{' '}
              <span className="text-[#64748B] dark:text-[#9CB0D4]">Salah</span>
            </span>
            <span>
              <strong className="text-[#0B1730] dark:text-white">
                {typed.length}/{target.length}
              </strong>{' '}
              <span className="text-[#64748B] dark:text-[#9CB0D4]">Karakter</span>
            </span>
          </div>

          {activeFinger && (
            <span
              className={`px-3 py-1 rounded-lg border font-bold ${FINGER_META[activeFinger].bg} ${FINGER_META[activeFinger].border} ${FINGER_META[activeFinger].text}`}
            >
              Tekan tombol{' '}
              <span className="font-mono">
                {activeKey === ' ' ? 'SPASI' : activeKey?.toUpperCase()}
              </span>{' '}
              pakai: {FINGER_META[activeFinger].label}
            </span>
          )}
        </div>

        {isFinished && (
          <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 px-4 py-3 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-semibold">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              Hebat! Latihan selesai — Akurasi {stats.accuracy}% ({stats.cpm} huruf/menit).
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="font-bold underline cursor-pointer"
            >
              Coba Lagi
            </button>
          </div>
        )}
      </div>

      {/* Interactive Color-Coded 10-Finger Keyboard Diagram */}
      <div className="space-y-3">
        <div className="text-xs font-semibold text-[#4A5B7C] dark:text-[#9CB0D4]">
          Peta Tombol Keyboard (Klik atau arahkan ke tombol mana saja untuk melihat jari tugasnya):
        </div>

        <div className="overflow-x-auto pb-2">
          <div className="min-w-[540px] space-y-2 p-3 sm:p-4 rounded-2xl bg-[#EEF2F9] dark:bg-[#071124] border border-[#DCE4F0] dark:border-[#1E335A]">
            {KEYBOARD_ROWS.map((row, rowIdx) => (
              <div
                key={rowIdx}
                className={`flex items-center justify-center gap-1.5 sm:gap-2 ${
                  rowIdx === 1 ? 'pl-4' : rowIdx === 2 ? 'pl-8' : ''
                }`}
              >
                {row.map((spec) => {
                  const meta = FINGER_META[spec.finger];
                  const isHighlighted = activeKey === spec.key;
                  return (
                    <button
                      key={spec.key}
                      type="button"
                      onMouseEnter={() => setInspectedKey(spec.key)}
                      onMouseLeave={() => setInspectedKey(null)}
                      onClick={() => setInspectedKey(spec.key)}
                      className={`relative h-10 sm:h-11 ${
                        spec.wide || 'w-10 sm:w-12'
                      } rounded-lg border-2 font-mono font-bold text-xs sm:text-sm transition-transform cursor-pointer flex items-center justify-center ${
                        isHighlighted
                          ? 'bg-[#F59E0B] border-[#B45309] text-[#071124] scale-105 shadow-md z-10'
                          : `${meta.bg} ${meta.border} ${meta.text}`
                      }`}
                    >
                      <span>{spec.label}</span>
                      {spec.bump && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-1.5 w-3 h-[2px] rounded-full bg-current opacity-80"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Finger Color Legend */}
        <div className="flex flex-wrap gap-2 text-[11px] font-medium">
          {(
            [
              'l_pinky',
              'l_ring',
              'l_middle',
              'l_index',
              'r_index',
              'thumb',
            ] as FingerId[]
          ).map((fid) => (
            <span
              key={fid}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border ${FINGER_META[fid].bg} ${FINGER_META[fid].border} ${FINGER_META[fid].text}`}
            >
              <span>
                {fid === 'l_pinky'
                  ? 'Kelingking (Ki/Ka)'
                  : fid === 'l_ring'
                  ? 'Jari Manis (Ki/Ka)'
                  : fid === 'l_middle'
                  ? 'Jari Tengah (Ki/Ka)'
                  : fid === 'l_index'
                  ? 'Telunjuk Kiri (F★)'
                  : fid === 'r_index'
                  ? 'Telunjuk Kanan (J★)'
                  : 'Ibu Jari (Spasi)'}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
