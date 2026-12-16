import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { LEARNING_TOPICS } from '../data/curriculum';
import { LOCAL_LAB_DEMOS } from '../data/localLabDemos';
import { SimulationId } from '../types';
import { LocalLabAnimation } from './LocalLabAnimation';
import { MathFormula, MathText } from './MathText';

interface SimulationLabProps {
  activeSimulation: SimulationId;
  onSelectSimulation: (simId: SimulationId) => void;
  onExploreSimulation: (simId: SimulationId) => void;
  onOpenTopic?: (topicId: string) => void;
}

const SIM_TABS: { id: SimulationId; subject: string; label: string }[] = [
  { id: 'parabola', subject: 'Matematika', label: 'Parabola Kuadrat' },
  { id: 'projectile', subject: 'Fisika', label: 'Gerak Parabola' },
  { id: 'ohm', subject: 'Fisika', label: 'Rangkaian Hukum Ohm' },
  { id: 'trigo_wave', subject: 'Matematika & Fisika', label: 'Gelombang Sinus' },
  { id: 'praktikum_materi', subject: 'Semua Materi', label: 'Praktikum 35 Bab' },
];

const SIM_TO_RELATED_TOPIC: Record<
  Exclude<SimulationId, 'praktikum_materi'>,
  { topicId: string; ruleNote: string }
> = {
  parabola: {
    topicId: 'mtk-ix-3-fungsi-kuadrat',
    ruleNote:
      'Aturan: Grafik fungsi kuadrat f(x) = ax² + bx + c terbuka ke atas jika a > 0, ke bawah jika a < 0, dengan sumbu simetri x = −b/(2a).',
  },
  projectile: {
    topicId: 'fis-smp-2-gerak-newton',
    ruleNote:
      'Aturan: Gerak parabola memadukan gerak mendatar tanpa percepatan (vx konstan) dan gerak vertikal yang dipengaruhi gravitasi g ke bawah.',
  },
  ohm: {
    topicId: 'fis-smp-6-listrik',
    ruleNote:
      'Aturan Hukum Ohm: Kuat arus I berbanding lurus dengan tegangan V dan berbanding terbalik dengan hambatan total R_total (I = V / R_total).',
  },
  trigo_wave: {
    topicId: 'fis-smp-4-tekanan-gelombang',
    ruleNote:
      'Aturan Gelombang: Panjang penggaris/tali dan frekuensi getaran menentukan periode T = 1/f serta cepat rambat v = λ · f.',
  },
};

export const SimulationLab: React.FC<SimulationLabProps> = ({
  activeSimulation,
  onSelectSimulation,
  onExploreSimulation,
  onOpenTopic,
}) => {
  // 1. Quadratic Parabola state
  const [coefA, setCoefA] = useState(1);
  const [coefB, setCoefB] = useState(-2);
  const [coefC, setCoefC] = useState(-3);

  // 2. Projectile motion state
  const [v0, setV0] = useState(28);
  const [angleDeg, setAngleDeg] = useState(45);
  const [gravity, setGravity] = useState(10);
  const [projPlaying, setProjPlaying] = useState(false);
  const [projTime, setProjTime] = useState(0);

  // 3. Ohm's Law Circuit state
  const [voltage, setVoltage] = useState(12);
  const [res1, setRes1] = useState(4);
  const [res2, setRes2] = useState(8);
  const [circuitType, setCircuitType] = useState<'seri' | 'paralel'>('seri');
  const [ohmPulse, setOhmPulse] = useState(0);

  // 4. Sine Wave & Unit Circle state
  const [amp, setAmp] = useState(1.2);
  const [freq, setFreq] = useState(1);
  const [phaseDeg, setPhaseDeg] = useState(45);
  const [wavePlaying, setWavePlaying] = useState(false);

  // 5. Praktikum 35 Bab selector state
  const [labSubjectFilter, setLabSubjectFilter] = useState<'all' | 'matematika' | 'fisika'>('all');
  const filteredLabTopics = useMemo(() => {
    if (labSubjectFilter === 'all') return LEARNING_TOPICS;
    return LEARNING_TOPICS.filter((t) => t.subject === labSubjectFilter);
  }, [labSubjectFilter]);
  const [selectedLabTopicId, setSelectedLabTopicId] = useState<string>(LEARNING_TOPICS[0]?.id || '');

  useEffect(() => {
    if (filteredLabTopics.length > 0 && !filteredLabTopics.some((t) => t.id === selectedLabTopicId)) {
      setSelectedLabTopicId(filteredLabTopics[0].id);
    }
  }, [filteredLabTopics, selectedLabTopicId]);

  useEffect(() => {
    if (activeSimulation !== 'ohm') return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setOhmPulse((p) => (p + 1) % 100);
    }, 60);
    return () => window.clearInterval(id);
  }, [activeSimulation]);

  useEffect(() => {
    onExploreSimulation(activeSimulation);
  }, [activeSimulation, onExploreSimulation]);

  // Projectile animation loop
  const thetaRad = (angleDeg * Math.PI) / 180;
  const v0x = v0 * Math.cos(thetaRad);
  const v0y = v0 * Math.sin(thetaRad);
  const totalFlightTime = (2 * v0y) / gravity;
  const maxHeight = (v0y * v0y) / (2 * gravity);
  const maxRange = v0x * totalFlightTime;

  useEffect(() => {
    if (!projPlaying) return;
    let rafId: number;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = (now - lastTs) / 1000;
      lastTs = now;
      setProjTime((prev) => {
        const next = prev + dt;
        if (next >= totalFlightTime) {
          setProjPlaying(false);
          return totalFlightTime;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [projPlaying, totalFlightTime]);

  useEffect(() => {
    if (!wavePlaying) return;
    const interval = window.setInterval(() => {
      setPhaseDeg((prev) => (prev + 4) % 360);
    }, 40);
    return () => window.clearInterval(interval);
  }, [wavePlaying]);

  return (
    <div className="space-y-6">
      {/* Header + Segmented Simulation Selector */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[#1D4ED8] dark:text-[#38BDF8]">
            Laboratorium Konsep Interaktif · Berfungsi Penuh Offline
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-[#0B1730] dark:text-white">
            Simulasi Visual Matematika & Fisika
          </h1>
          <p className="text-sm text-[#4A5B7C] dark:text-[#9CB0D4] max-w-2xl">
            Ubah parameter menggunakan penggeser untuk mengamati perubahan kurva, lintasan, dan besaran fisis secara langsung.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#E8EEF7] dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A]">
          {SIM_TABS.map((tab) => {
            const active = activeSimulation === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onSelectSimulation(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                    : 'text-[#354B73] dark:text-[#9CB0D4] hover:text-[#0B1730] dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Two-Zone Sandbox Layout (65% Visual Stage / 35% Control Deck) */}
      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* ==================== SIMULATION 1: QUADRATIC PARABOLA ==================== */}
        {activeSimulation === 'parabola' && (() => {
          const disc = coefB * coefB - 4 * coefA * coefC;
          const xp = coefA !== 0 ? -coefB / (2 * coefA) : 0;
          const yp = coefA * xp * xp + coefB * xp + coefC;

          // SVG coordinate mapping: x in [-8, 8], y in [-8, 8] -> 560x360
          const W = 560;
          const H = 360;
          const toPxX = (x: number) => ((x + 8) / 16) * W;
          const toPxY = (y: number) => H - ((y + 8) / 16) * H;

          const points: string[] = [];
          for (let x = -8; x <= 8; x += 0.2) {
            const y = coefA * x * x + coefB * x + coefC;
            if (y >= -14 && y <= 14) {
              points.push(`${toPxX(x).toFixed(1)},${toPxY(y).toFixed(1)}`);
            }
          }

          const roots: number[] = [];
          if (coefA !== 0 && disc >= 0) {
            const sq = Math.sqrt(disc);
            roots.push((-coefB - sq) / (2 * coefA));
            if (disc > 0) roots.push((-coefB + sq) / (2 * coefA));
          }

          return (
            <>
              <div className="lg:col-span-8 rounded-2xl bg-[#071124] border border-[#1E3A6E] p-5 flex flex-col justify-between">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 text-xs text-[#93C5FD]">
                  <span className="text-sm text-white">
                    <MathFormula
                      latex={`f(x) = ${coefA}x^2 ${coefB >= 0 ? '+' : '-'} ${Math.abs(coefB)}x ${coefC >= 0 ? '+' : '-'} ${Math.abs(coefC)}`}
                    />
                  </span>
                  <span>Rentang Sumbu X & Y: [−8, +8]</span>
                </div>

                <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto rounded-xl bg-[#0B1936] border border-[#1E335A]">
                  {/* Grid lines */}
                  {Array.from({ length: 17 }, (_, i) => i - 8).map((n) => (
                    <g key={n}>
                      <line
                        x1={toPxX(n)}
                        y1={0}
                        x2={toPxX(n)}
                        y2={H}
                        stroke={n === 0 ? '#64748B' : '#1E335A'}
                        strokeWidth={n === 0 ? 1.5 : 0.75}
                      />
                      <line
                        x1={0}
                        y1={toPxY(n)}
                        x2={W}
                        y2={toPxY(n)}
                        stroke={n === 0 ? '#64748B' : '#1E335A'}
                        strokeWidth={n === 0 ? 1.5 : 0.75}
                      />
                    </g>
                  ))}

                  {/* Symmetry axis */}
                  {coefA !== 0 && (
                    <line
                      x1={toPxX(xp)}
                      y1={0}
                      x2={toPxX(xp)}
                      y2={H}
                      stroke="#FBBF24"
                      strokeWidth={1.2}
                      strokeDasharray="5 5"
                      opacity={0.7}
                    />
                  )}

                  {/* Parabola Curve */}
                  {points.length > 1 && (
                    <polyline
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth={3}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={points.join(' ')}
                    />
                  )}

                  {/* Roots */}
                  {roots.map((r, i) => (
                    <circle
                      key={i}
                      cx={toPxX(r)}
                      cy={toPxY(0)}
                      r={5}
                      fill="#10B981"
                      stroke="#FFFFFF"
                      strokeWidth={1.5}
                    />
                  ))}

                  {/* Vertex */}
                  {coefA !== 0 && (
                    <g>
                      <circle
                        cx={toPxX(xp)}
                        cy={toPxY(yp)}
                        r={6}
                        fill="#F59E0B"
                        stroke="#FFFFFF"
                        strokeWidth={2}
                      />
                      <text
                        x={Math.min(W - 95, Math.max(12, toPxX(xp) + 10))}
                        y={Math.min(H - 15, Math.max(20, toPxY(yp) - 10))}
                        fill="#FDE68A"
                        fontSize="12"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        Puncak ({xp.toFixed(1)}, {yp.toFixed(1)})
                      </text>
                    </g>
                  )}
                </svg>

                <div className="pt-3 flex flex-wrap gap-6 text-xs text-[#CBD8F0]">
                  <span>● Titik Kuning: Titik Puncak (Ekstrem)</span>
                  <span>● Titik Hijau: Akar Pembuat Nol Sumbu-X</span>
                  <span>-- Garis Putus Kuning: Sumbu Simetri</span>
                </div>
              </div>

              <div className="lg:col-span-4 rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 flex flex-col justify-between space-y-6">
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-bold text-[#0B1730] dark:text-white">
                      Kontrol Koefisien
                    </h2>
                    <button
                      onClick={() => {
                        setCoefA(1);
                        setCoefB(-2);
                        setCoefC(-3);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] dark:text-[#38BDF8] cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Reset
                    </button>
                  </div>

                  <label className="block space-y-1.5">
                    <div className="flex justify-between text-xs font-medium text-[#354B73] dark:text-[#CBD8F0]">
                      <span>Koefisien a (kelengkungan)</span>
                      <span className="font-mono-num font-semibold">{coefA.toFixed(1)}</span>
                    </div>
                    <input
                      type="range"
                      min={-3}
                      max={3}
                      step={0.5}
                      value={coefA}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value);
                        setCoefA(val === 0 ? 0.5 : val);
                      }}
                      className="w-full accent-[#132D5E] dark:accent-[#38BDF8]"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <div className="flex justify-between text-xs font-medium text-[#354B73] dark:text-[#CBD8F0]">
                      <span>Koefisien b (geser simetri)</span>
                      <span className="font-mono-num font-semibold">{coefB.toFixed(1)}</span>
                    </div>
                    <input
                      type="range"
                      min={-6}
                      max={6}
                      step={0.5}
                      value={coefB}
                      onChange={(e) => setCoefB(parseFloat(e.target.value))}
                      className="w-full accent-[#132D5E] dark:accent-[#38BDF8]"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <div className="flex justify-between text-xs font-medium text-[#354B73] dark:text-[#CBD8F0]">
                      <span>Konstanta c (titik potong Y)</span>
                      <span className="font-mono-num font-semibold">{coefC.toFixed(1)}</span>
                    </div>
                    <input
                      type="range"
                      min={-6}
                      max={6}
                      step={0.5}
                      value={coefC}
                      onChange={(e) => setCoefC(parseFloat(e.target.value))}
                      className="w-full accent-[#132D5E] dark:accent-[#38BDF8]"
                    />
                  </label>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] dark:border-[#1E335A] space-y-2.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#4A5B7C] dark:text-[#9CB0D4]">Diskriminan (D)</span>
                    <span className="font-mono-num font-bold text-[#0B1730] dark:text-white">
                      {disc.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#4A5B7C] dark:text-[#9CB0D4]">Titik Puncak</span>
                    <span className="font-mono-num font-bold text-[#0B1730] dark:text-white">
                      ({xp.toFixed(2)}, {yp.toFixed(2)})
                    </span>
                  </div>
                  <p className="text-[#334155] dark:text-[#CBD8F0] leading-relaxed pt-1">
                    {coefA > 0
                      ? 'Karena a > 0, parabola terbuka ke atas (memiliki nilai minimum).'
                      : 'Karena a < 0, parabola terbuka ke bawah (memiliki nilai maksimum).'}{' '}
                    {disc > 0
                      ? 'D > 0 berarti memotong sumbu-X di 2 titik berbeda.'
                      : Math.abs(disc) < 0.01
                      ? 'D = 0 berarti tepat menyinggung sumbu-X di 1 titik.'
                      : 'D < 0 berarti kurva tidak memotong sumbu-X.'}
                  </p>
                </div>
              </div>
            </>
          );
        })()}

        {/* ==================== SIMULATION 2: PROJECTILE MOTION ==================== */}
        {activeSimulation === 'projectile' && (() => {
          const W = 560;
          const H = 340;
          const padL = 44;
          const padB = 38;
          const maxScaleX = Math.max(100, Math.ceil(maxRange / 20) * 20);
          const maxScaleY = Math.max(50, Math.ceil(maxHeight / 10) * 10);

          const mapX = (x: number) => padL + (x / maxScaleX) * (W - padL - 20);
          const mapY = (y: number) => H - padB - (y / maxScaleY) * (H - padB - 24);

          const trailPoints: string[] = [];
          const steps = 45;
          for (let i = 0; i <= steps; i++) {
            const t = (i / steps) * totalFlightTime;
            const px = v0x * t;
            const py = Math.max(0, v0y * t - 0.5 * gravity * t * t);
            trailPoints.push(`${mapX(px).toFixed(1)},${mapY(py).toFixed(1)}`);
          }

          const currT = Math.min(projTime, totalFlightTime);
          const currX = v0x * currT;
          const currY = Math.max(0, v0y * currT - 0.5 * gravity * currT * currT);
          const currVy = v0y - gravity * currT;

          return (
            <>
              <div className="lg:col-span-8 rounded-2xl bg-[#071124] border border-[#1E3A6E] p-5 flex flex-col justify-between space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#93C5FD]">
                  <span className="text-sm text-white">
                    <MathFormula
                      latex={`v_0 = ${v0}\\text{ m/s}, \\quad \\theta = ${angleDeg}^\\circ, \\quad g = ${gravity}\\text{ m/s}^2`}
                    />
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        if (projTime >= totalFlightTime) setProjTime(0);
                        setProjPlaying((p) => !p);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F59E0B] text-[#071124] font-semibold text-xs cursor-pointer"
                    >
                      {projPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      {projPlaying ? 'Jeda' : 'Luncurkan'}
                    </button>
                    <button
                      onClick={() => {
                        setProjPlaying(false);
                        setProjTime(0);
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#173263] text-white text-xs cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Reset
                    </button>
                  </div>
                </div>

                <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto rounded-xl bg-[#0B1936] border border-[#1E335A]">
                  {/* Axes */}
                  <line x1={padL} y1={20} x2={padL} y2={H - padB} stroke="#475569" strokeWidth={1.5} />
                  <line x1={padL} y1={H - padB} x2={W - 15} y2={H - padB} stroke="#475569" strokeWidth={1.5} />

                  {/* Dashed full parabola path */}
                  <polyline
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    opacity={0.55}
                    points={trailPoints.join(' ')}
                  />

                  {/* Peak Marker */}
                  <circle
                    cx={mapX(maxRange / 2)}
                    cy={mapY(maxHeight)}
                    r={4}
                    fill="#FBBF24"
                  />
                  <text
                    x={mapX(maxRange / 2) + 8}
                    y={mapY(maxHeight) - 8}
                    fill="#FDE68A"
                    fontSize="11"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    H_max = {maxHeight.toFixed(1)} m
                  </text>

                  {/* Active projectile & velocity vectors */}
                  <g>
                    <line
                      x1={mapX(currX)}
                      y1={mapY(currY)}
                      x2={mapX(currX) + v0x * 1.4}
                      y2={mapY(currY)}
                      stroke="#10B981"
                      strokeWidth={2.5}
                    />
                    <line
                      x1={mapX(currX)}
                      y1={mapY(currY)}
                      x2={mapX(currX)}
                      y2={mapY(currY) - currVy * 1.4}
                      stroke="#F59E0B"
                      strokeWidth={2.5}
                    />
                    <circle
                      cx={mapX(currX)}
                      cy={mapY(currY)}
                      r={8}
                      fill="#FFFFFF"
                      stroke="#38BDF8"
                      strokeWidth={3}
                    />
                  </g>

                  <text x={W - 90} y={H - 12} fill="#9CB0D4" fontSize="11" fontFamily="JetBrains Mono, monospace">
                    X ({maxScaleX} m)
                  </text>
                  <text x={8} y={24} fill="#9CB0D4" fontSize="11" fontFamily="JetBrains Mono, monospace">
                    Y (m)
                  </text>
                </svg>

                <div className="flex flex-wrap gap-6 text-xs text-[#CBD8F0]">
                  <span>Panah Hijau: Kecepatan Mendatar vx (Konstan)</span>
                  <span>Panah Kuning: Kecepatan Vertikal vy (Berubah oleh Gravitasi)</span>
                </div>
              </div>

              <div className="lg:col-span-4 rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <h2 className="text-base font-bold text-[#0B1730] dark:text-white">
                    Parameter Peluncuran
                  </h2>

                  <label className="block space-y-1.5">
                    <div className="flex justify-between text-xs font-medium text-[#354B73] dark:text-[#CBD8F0]">
                      <span>Kecepatan Awal (v₀)</span>
                      <span className="font-mono-num font-semibold">{v0} m/s</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={45}
                      step={1}
                      value={v0}
                      onChange={(e) => {
                        setV0(Number(e.target.value));
                        setProjTime(0);
                      }}
                      className="w-full accent-[#132D5E] dark:accent-[#38BDF8]"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <div className="flex justify-between text-xs font-medium text-[#354B73] dark:text-[#CBD8F0]">
                      <span>Sudut Elevasi (θ)</span>
                      <span className="font-mono-num font-semibold">{angleDeg}°</span>
                    </div>
                    <input
                      type="range"
                      min={15}
                      max={80}
                      step={5}
                      value={angleDeg}
                      onChange={(e) => {
                        setAngleDeg(Number(e.target.value));
                        setProjTime(0);
                      }}
                      className="w-full accent-[#132D5E] dark:accent-[#38BDF8]"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <div className="flex justify-between text-xs font-medium text-[#354B73] dark:text-[#CBD8F0]">
                      <span>Gravitasi (g)</span>
                      <span className="font-mono-num font-semibold">{gravity} m/s²</span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={15}
                      step={1}
                      value={gravity}
                      onChange={(e) => {
                        setGravity(Number(e.target.value));
                        setProjTime(0);
                      }}
                      className="w-full accent-[#132D5E] dark:accent-[#38BDF8]"
                    />
                  </label>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] dark:border-[#1E335A] space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#4A5B7C] dark:text-[#9CB0D4]">Tinggi Maksimum (H_max)</span>
                    <span className="font-mono-num font-bold text-[#0B1730] dark:text-white">
                      {maxHeight.toFixed(1)} m
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#4A5B7C] dark:text-[#9CB0D4]">Jangkauan Terjauh (R)</span>
                    <span className="font-mono-num font-bold text-[#0B1730] dark:text-white">
                      {maxRange.toFixed(1)} m
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#4A5B7C] dark:text-[#9CB0D4]">Waktu Terbang Total</span>
                    <span className="font-mono-num font-bold text-[#0B1730] dark:text-white">
                      {totalFlightTime.toFixed(2)} s
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#4A5B7C] dark:text-[#9CB0D4]">Kecepatan Sesaat (vx, vy)</span>
                    <span className="font-mono-num font-bold text-[#1D4ED8] dark:text-[#38BDF8]">
                      ({v0x.toFixed(1)}, {currVy.toFixed(1)}) m/s
                    </span>
                  </div>
                </div>
              </div>
            </>
          );
        })()}

        {/* ==================== SIMULATION 3: OHM'S LAW CIRCUIT ==================== */}
        {activeSimulation === 'ohm' && (() => {
          const rTotal =
            circuitType === 'seri' ? res1 + res2 : (res1 * res2) / (res1 + res2);
          const current = voltage / rTotal;
          const power = voltage * current;
          const i1 = circuitType === 'seri' ? current : voltage / res1;
          const i2 = circuitType === 'seri' ? current : voltage / res2;

          return (
            <>
              <div className="lg:col-span-8 rounded-2xl bg-[#071124] border border-[#1E3A6E] p-5 flex flex-col justify-between space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm text-white">
                    <MathFormula
                      latex={`\\text{Rangkaian ${circuitType === 'seri' ? 'Seri' : 'Paralel'}}: \\quad I_{\\text{total}} = \\frac{V}{R_{\\text{total}}} = ${current.toFixed(2)}\\text{ A}`}
                    />
                  </span>
                  <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0E1B33] border border-[#1E335A]">
                    <button
                      onClick={() => setCircuitType('seri')}
                      className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                        circuitType === 'seri' ? 'bg-[#F59E0B] text-[#071124]' : 'text-[#9CB0D4]'
                      }`}
                    >
                      Susunan Seri
                    </button>
                    <button
                      onClick={() => setCircuitType('paralel')}
                      className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                        circuitType === 'paralel' ? 'bg-[#F59E0B] text-[#071124]' : 'text-[#9CB0D4]'
                      }`}
                    >
                      Susunan Paralel
                    </button>
                  </div>
                </div>

                <svg viewBox="0 0 560 320" className="w-full h-auto rounded-xl bg-[#0B1936] border border-[#1E335A]">
                  {/* Main loop */}
                  <rect
                    x={90}
                    y={60}
                    width={380}
                    height={200}
                    rx={12}
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth={3}
                  />
                  {/* Battery on left */}
                  <rect x={70} y={130} width={40} height={60} fill="#0B1936" />
                  <line x1={74} y1={148} x2={106} y2={148} stroke="#FBBF24" strokeWidth={4} />
                  <line x1={82} y1={168} x2={98} y2={168} stroke="#FBBF24" strokeWidth={2.5} />
                  <text x={24} y={164} fill="#FDE68A" fontSize="13" fontFamily="JetBrains Mono, monospace">
                    {voltage}V
                  </text>

                  {circuitType === 'seri' ? (
                    <>
                      {/* R1 top left */}
                      <rect x={165} y={42} width={86} height={36} rx={8} fill="#132D5E" stroke="#38BDF8" strokeWidth={2} />
                      <text x={208} y={65} textAnchor="middle" fill="#FFFFFF" fontSize="13" fontFamily="JetBrains Mono, monospace">
                        R1: {res1}Ω
                      </text>
                      {/* R2 top right */}
                      <rect x={310} y={42} width={86} height={36} rx={8} fill="#132D5E" stroke="#38BDF8" strokeWidth={2} />
                      <text x={353} y={65} textAnchor="middle" fill="#FFFFFF" fontSize="13" fontFamily="JetBrains Mono, monospace">
                        R2: {res2}Ω
                      </text>
                      <text x={280} y={240} textAnchor="middle" fill="#93C5FD" fontSize="13" fontFamily="JetBrains Mono, monospace">
                        Arus sama di setiap titik: I = {current.toFixed(2)} A
                      </text>
                    </>
                  ) : (
                    <>
                      {/* Parallel branch */}
                      <line x1={180} y1={60} x2={180} y2={155} stroke="#38BDF8" strokeWidth={2.5} />
                      <line x1={380} y1={60} x2={380} y2={155} stroke="#38BDF8" strokeWidth={2.5} />
                      <line x1={180} y1={155} x2={380} y2={155} stroke="#38BDF8" strokeWidth={2.5} />
                      <rect x={235} y={42} width={90} height={36} rx={8} fill="#132D5E" stroke="#38BDF8" strokeWidth={2} />
                      <text x={280} y={65} textAnchor="middle" fill="#FFFFFF" fontSize="13" fontFamily="JetBrains Mono, monospace">
                        R1: {res1}Ω
                      </text>
                      <rect x={235} y={137} width={90} height={36} rx={8} fill="#132D5E" stroke="#F59E0B" strokeWidth={2} />
                      <text x={280} y={160} textAnchor="middle" fill="#FFFFFF" fontSize="13" fontFamily="JetBrains Mono, monospace">
                        R2: {res2}Ω
                      </text>
                      <text x={280} y={240} textAnchor="middle" fill="#93C5FD" fontSize="12" fontFamily="JetBrains Mono, monospace">
                        I₁ = {i1.toFixed(2)} A · I₂ = {i2.toFixed(2)} A · I_total = {current.toFixed(2)} A
                      </text>
                    </>
                  )}
                  {/* Titik muatan arus mengalir sesuai besar I_total */}
                  <circle
                    cx={90 + ((ohmPulse * Math.max(1, Math.min(4, current * 0.55))) % 380)}
                    cy={260}
                    r={5}
                    fill="#FBBF24"
                  />
                  <circle
                    cx={470 - ((ohmPulse * Math.max(1, Math.min(4, current * 0.55))) % 380)}
                    cy={60}
                    r={5}
                    fill="#34D399"
                  />
                </svg>

                <div className="text-xs text-[#CBD8F0]">
                  Hukum Ohm: Tegangan (V) = Arus (I) × Hambatan Pengganti (R_total). Perhatikan bagaimana rangkaian paralel menurunkan hambatan total dan memperbesar arus!
                </div>
              </div>

              <div className="lg:col-span-4 rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <h2 className="text-base font-bold text-[#0B1730] dark:text-white">
                    Kontrol Tegangan & Hambatan
                  </h2>

                  <label className="block space-y-1.5">
                    <div className="flex justify-between text-xs font-medium text-[#354B73] dark:text-[#CBD8F0]">
                      <span>Tegangan Sumber (V)</span>
                      <span className="font-mono-num font-semibold">{voltage} Volt</span>
                    </div>
                    <input
                      type="range"
                      min={3}
                      max={24}
                      step={1}
                      value={voltage}
                      onChange={(e) => setVoltage(Number(e.target.value))}
                      className="w-full accent-[#132D5E] dark:accent-[#38BDF8]"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <div className="flex justify-between text-xs font-medium text-[#354B73] dark:text-[#CBD8F0]">
                      <span>Hambatan R₁</span>
                      <span className="font-mono-num font-semibold">{res1} Ω</span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={20}
                      step={1}
                      value={res1}
                      onChange={(e) => setRes1(Number(e.target.value))}
                      className="w-full accent-[#132D5E] dark:accent-[#38BDF8]"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <div className="flex justify-between text-xs font-medium text-[#354B73] dark:text-[#CBD8F0]">
                      <span>Hambatan R₂</span>
                      <span className="font-mono-num font-semibold">{res2} Ω</span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={20}
                      step={1}
                      value={res2}
                      onChange={(e) => setRes2(Number(e.target.value))}
                      className="w-full accent-[#132D5E] dark:accent-[#38BDF8]"
                    />
                  </label>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] dark:border-[#1E335A] space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#4A5B7C] dark:text-[#9CB0D4]">Hambatan Total (R_total)</span>
                    <span className="font-mono-num font-bold text-[#0B1730] dark:text-white">
                      {rTotal.toFixed(2)} Ω
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#4A5B7C] dark:text-[#9CB0D4]">Kuat Arus Total (I)</span>
                    <span className="font-mono-num font-bold text-[#1D4ED8] dark:text-[#38BDF8]">
                      {current.toFixed(2)} A
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#4A5B7C] dark:text-[#9CB0D4]">Daya Listrik Total (P = V·I)</span>
                    <span className="font-mono-num font-bold text-[#B45309] dark:text-[#FBBF24]">
                      {power.toFixed(1)} Watt
                    </span>
                  </div>
                </div>
              </div>
            </>
          );
        })()}

        {/* ==================== SIMULATION 4: SINE WAVE & UNIT CIRCLE ==================== */}
        {activeSimulation === 'trigo_wave' && (() => {
          const rad = (phaseDeg * Math.PI) / 180;
          const sinVal = Math.sin(freq * rad);
          const cosVal = Math.cos(freq * rad);
          const wavePts: string[] = [];
          for (let deg = 0; deg <= 360; deg += 5) {
            const x = 190 + (deg / 360) * 340;
            const y = 160 - amp * 65 * Math.sin(freq * ((deg * Math.PI) / 180));
            wavePts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
          }
          const markerX = 190 + (phaseDeg / 360) * 340;
          const markerY = 160 - amp * 65 * sinVal;
          const cx = 90;
          const cy = 160;
          const rPx = 56;
          const dotX = cx + rPx * cosVal;
          const dotY = cy - rPx * sinVal;

          return (
            <>
              <div className="lg:col-span-8 rounded-2xl bg-[#071124] border border-[#1E3A6E] p-5 flex flex-col justify-between space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-sm text-white">
                    <MathFormula
                      latex={`y = ${amp.toFixed(1)}\\sin(${freq}\\theta), \\quad \\theta = ${phaseDeg}^\\circ`}
                    />
                  </span>
                  <button
                    onClick={() => setWavePlaying((p) => !p)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F59E0B] text-[#071124] font-semibold text-xs cursor-pointer"
                  >
                    {wavePlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    {wavePlaying ? 'Jeda Putaran' : 'Animasikan Sudut'}
                  </button>
                </div>

                <svg viewBox="0 0 560 320" className="w-full h-auto rounded-xl bg-[#0B1936] border border-[#1E335A]">
                  {/* Unit circle */}
                  <circle cx={cx} cy={cy} r={rPx} fill="none" stroke="#475569" strokeWidth={1.5} />
                  <line x1={cx - 70} y1={cy} x2={cx + 70} y2={cy} stroke="#334155" strokeWidth={1} />
                  <line x1={cx} y1={cy - 70} x2={cx} y2={cy + 70} stroke="#334155" strokeWidth={1} />
                  <line x1={cx} y1={cy} x2={dotX} y2={dotY} stroke="#FBBF24" strokeWidth={2.5} />
                  <circle cx={dotX} cy={dotY} r={5} fill="#FBBF24" />

                  {/* Wave axes */}
                  <line x1={190} y1={160} x2={540} y2={160} stroke="#475569" strokeWidth={1.5} />
                  <line x1={190} y1={40} x2={190} y2={280} stroke="#475569" strokeWidth={1.5} />

                  {/* Dashed projection */}
                  <line
                    x1={dotX}
                    y1={dotY}
                    x2={markerX}
                    y2={markerY}
                    stroke="#FBBF24"
                    strokeDasharray="4 4"
                    strokeWidth={1.2}
                    opacity={0.75}
                  />

                  <polyline
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth={3}
                    points={wavePts.join(' ')}
                  />
                  <circle cx={markerX} cy={markerY} r={6} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2} />

                  <text x={cx} y={248} textAnchor="middle" fill="#9CB0D4" fontSize="11" fontFamily="JetBrains Mono, monospace">
                    Lingkaran Satuan
                  </text>
                  <text x={365} y={290} textAnchor="middle" fill="#9CB0D4" fontSize="11" fontFamily="JetBrains Mono, monospace">
                    Sudut θ (0° → 360°)
                  </text>
                </svg>

                <div className="text-xs text-[#CBD8F0]">
                  Tinggi titik pada kurva sinus tepat mengikuti koordinat vertikal (sin θ) titik yang berputar pada lingkaran satuan.
                </div>
              </div>

              <div className="lg:col-span-4 rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <h2 className="text-base font-bold text-[#0B1730] dark:text-white">
                    Parameter Gelombang
                  </h2>

                  <label className="block space-y-1.5">
                    <div className="flex justify-between text-xs font-medium text-[#354B73] dark:text-[#CBD8F0]">
                      <span>Amplitudo (A)</span>
                      <span className="font-mono-num font-semibold">{amp.toFixed(1)} satuan</span>
                    </div>
                    <input
                      type="range"
                      min={0.5}
                      max={1.6}
                      step={0.1}
                      value={amp}
                      onChange={(e) => setAmp(Number(e.target.value))}
                      className="w-full accent-[#132D5E] dark:accent-[#38BDF8]"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <div className="flex justify-between text-xs font-medium text-[#354B73] dark:text-[#CBD8F0]">
                      <span>Frekuensi Sudut (k)</span>
                      <span className="font-mono-num font-semibold">{freq}×</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={4}
                      step={1}
                      value={freq}
                      onChange={(e) => setFreq(Number(e.target.value))}
                      className="w-full accent-[#132D5E] dark:accent-[#38BDF8]"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <div className="flex justify-between text-xs font-medium text-[#354B73] dark:text-[#CBD8F0]">
                      <span>Sudut Fase (θ)</span>
                      <span className="font-mono-num font-semibold">{phaseDeg}°</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={360}
                      step={5}
                      value={phaseDeg}
                      onChange={(e) => setPhaseDeg(Number(e.target.value))}
                      className="w-full accent-[#132D5E] dark:accent-[#38BDF8]"
                    />
                  </label>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] dark:border-[#1E335A] space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#4A5B7C] dark:text-[#9CB0D4]">Nilai y = A sin(kθ)</span>
                    <span className="font-mono-num font-bold text-[#1D4ED8] dark:text-[#38BDF8]">
                      {(amp * sinVal).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#4A5B7C] dark:text-[#9CB0D4]">Periode Gelombang (T)</span>
                    <span className="font-mono-num font-bold text-[#0B1730] dark:text-white">
                      {(360 / freq).toFixed(0)}°
                    </span>
                  </div>
                </div>
              </div>
            </>
          );
        })()}

        {/* ==================== SIMULATION 5: PRAKTIKUM & VISUALISASI 35 BAB ==================== */}
        {activeSimulation === 'praktikum_materi' && (() => {
          const activeTopic =
            LEARNING_TOPICS.find((t) => t.id === selectedLabTopicId) || LEARNING_TOPICS[0];
          const demo = activeTopic ? LOCAL_LAB_DEMOS[activeTopic.id] : undefined;
          if (!activeTopic || !demo) return null;

          return (
            <div className="lg:col-span-12 space-y-6">
              {/* Filter + Topic Selector */}
              <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  {(
                    [
                      { id: 'all', label: `Semua (${LEARNING_TOPICS.length} Bab)` },
                      { id: 'matematika', label: 'Matematika (22 Bab)' },
                      { id: 'fisika', label: 'IPA Fisika (13 Bab)' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setLabSubjectFilter(item.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                        labSubjectFilter === item.id
                          ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                          : 'bg-[#F1F5FB] dark:bg-[#0B162C] text-[#354B73] dark:text-[#CBD8F0]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 flex-1 lg:max-w-lg">
                  <label
                    htmlFor="sim-lab-topic-select"
                    className="text-xs font-bold text-[#0B1730] dark:text-[#93C5FD] whitespace-nowrap"
                  >
                    Pilih Materi:
                  </label>
                  <select
                    id="sim-lab-topic-select"
                    value={activeTopic.id}
                    onChange={(e) => setSelectedLabTopicId(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#0B162C] border border-[#CBD5E1] dark:border-[#244073] text-xs sm:text-sm font-semibold text-[#0B1730] dark:text-white cursor-pointer"
                  >
                    {filteredLabTopics.map((topic) => (
                      <option key={topic.id} value={topic.id}>
                        [{topic.subject === 'matematika' ? 'Matematika' : 'Fisika'} · {topic.gradeRange}] {topic.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Practical Animation Stage + Rule-Verified Formulas & Materials */}
              <div className="grid lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 space-y-4">
                  <LocalLabAnimation topicId={activeTopic.id} subject={activeTopic.subject} />

                  {/* Aturan & Rumus Resmi Sesuai Materi */}
                  <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#1D4ED8] dark:text-[#38BDF8]">
                      <ShieldCheck className="w-4 h-4" />
                      <span>Aturan &amp; Rumus Resmi yang Diterapkan</span>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {activeTopic.keyFormulas.map((formula, i) => (
                        <div
                          key={i}
                          className="rounded-xl bg-[#F8FAFC] dark:bg-[#0B162C] border border-[#DCE4F0] dark:border-[#1E335A] p-3.5 space-y-1"
                        >
                          <div className="text-[11px] font-semibold text-[#4A5B7C] dark:text-[#9CB0D4]">
                            {formula.label}
                          </div>
                          <div className="text-sm text-[#0B1730] dark:text-white">
                            <MathFormula latex={formula.expression} />
                          </div>
                          <p className="text-[11px] text-[#334155] dark:text-[#CBD8F0]">
                            <MathText text={formula.note} />
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-4">
                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-[#B45309] dark:text-[#FBBF24]">
                      {activeTopic.subject === 'matematika' ? 'Matematika' : 'IPA Fisika'} · {activeTopic.gradeRange}
                    </div>
                    <h2 className="text-lg font-bold text-[#0B1730] dark:text-white">
                      {demo.localLabTitle}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#334155] dark:text-[#CBD8F0] leading-relaxed">
                      <MathText text={demo.simpleAnalogy} />
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#0B162C] border border-[#DCE4F0] dark:border-[#1E335A] p-4 space-y-2">
                    <div className="text-xs font-bold text-[#0B1730] dark:text-white">
                      Alat &amp; Bahan Sehari-hari
                    </div>
                    <ul className="space-y-1.5">
                      {demo.localMaterials.map((mat, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-[#334155] dark:text-[#CBD8F0]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#F59E0B] shrink-0 mt-0.5" />
                          <span>{mat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#0B162C] border border-[#DCE4F0] dark:border-[#1E335A] p-4 space-y-2">
                    <div className="text-xs font-bold text-[#0B1730] dark:text-white">
                      Langkah Praktikum &amp; Aturan Pengamatan
                    </div>
                    <ol className="space-y-1.5">
                      {demo.tryAtHomeSteps.map((st, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-[#334155] dark:text-[#CBD8F0]">
                          <span className="font-mono-num font-bold text-[#1D4ED8] dark:text-[#38BDF8] shrink-0">
                            0{idx + 1}.
                          </span>
                          <span>
                            <MathText text={st} />
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="rounded-xl bg-[#EFF6FF] dark:bg-[#13294E] border border-[#BFDBFE] dark:border-[#234886] p-3.5 text-xs text-[#1E3A8A] dark:text-[#E2E8F0]">
                    <strong className="font-bold">Kesimpulan Sesuai Aturan: </strong>
                    <MathText text={demo.observationTakeaway} />
                  </div>

                  {onOpenTopic && (
                    <button
                      type="button"
                      onClick={() => onOpenTopic(activeTopic.id)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#071124] text-xs font-bold transition-colors cursor-pointer"
                    >
                      <span>Buka Bab &amp; Soal Latihan: {activeTopic.title}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })()}
      </div>

      {/* Companion Practical Lab Linked Directly to Core Simulation (Parabola / Projectile / Ohm / Trigo Wave) */}
      {activeSimulation !== 'praktikum_materi' && (() => {
        const linked = SIM_TO_RELATED_TOPIC[activeSimulation];
        const linkedTopic = LEARNING_TOPICS.find((t) => t.id === linked.topicId);
        const linkedDemo = linkedTopic ? LOCAL_LAB_DEMOS[linkedTopic.id] : undefined;
        if (!linkedTopic || !linkedDemo) return null;

        return (
          <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
                  <FlaskConical className="w-4 h-4" />
                  <span>Visualisasi Praktikum Bahan Lokal Terkait Simulasi Ini</span>
                </div>
                <h2 className="text-lg font-bold text-[#0B1730] dark:text-white">
                  {linkedDemo.localLabTitle} · ({linkedTopic.title})
                </h2>
                <p className="text-xs sm:text-sm text-[#4A5B7C] dark:text-[#CBD8F0]">
                  {linked.ruleNote}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedLabTopicId(linkedTopic.id);
                    onSelectSimulation('praktikum_materi');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#EEF2F9] dark:bg-[#173263] text-[#0B1730] dark:text-white text-xs font-semibold cursor-pointer"
                >
                  Jelajahi Semua 35 Praktikum
                </button>
                {onOpenTopic && (
                  <button
                    type="button"
                    onClick={() => onOpenTopic(linkedTopic.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#071124] text-xs font-bold cursor-pointer"
                  >
                    <span>Buka Materi Terkait</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="grid lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7">
                <LocalLabAnimation topicId={linkedTopic.id} subject={linkedTopic.subject} />
              </div>

              <div className="lg:col-span-5 space-y-3">
                <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#0B162C] border border-[#DCE4F0] dark:border-[#1E335A] p-4 space-y-2">
                  <div className="text-xs font-bold text-[#0B1730] dark:text-white">
                    Alat &amp; Bahan Sehari-hari
                  </div>
                  <ul className="space-y-1.5">
                    {linkedDemo.localMaterials.map((mat, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-[#334155] dark:text-[#CBD8F0]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F59E0B] shrink-0 mt-0.5" />
                        <span>{mat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-[#EFF6FF] dark:bg-[#13294E] border border-[#BFDBFE] dark:border-[#234886] p-4 space-y-1">
                  <div className="text-xs font-bold text-[#1E40AF] dark:text-[#93C5FD]">
                    Aturan Konsep Tanpa Loncat
                  </div>
                  <ol className="space-y-1.5 text-xs text-[#1E3A8A] dark:text-[#E2E8F0]">
                    {linkedDemo.noJumpSteps.map((s, idx) => (
                      <li key={idx}>
                        <strong>{idx + 1}.</strong> <MathText text={s} />
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </section>
        );
      })()}
    </div>
  );
};
