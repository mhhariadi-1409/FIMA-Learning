import React, { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { SubjectId } from '../types';

interface LocalLabAnimationProps {
  topicId: string;
  subject: SubjectId;
}

interface LabControlMeta {
  label: string;
  min: number;
  max: number;
  step: number;
  defaultVal: number;
  unit: string;
  formatValue?: (val: number) => string;
}

const LAB_CONTROLS: Record<string, LabControlMeta> = {
  'mtk-sd-0-dasar': { label: 'Langkah Tangga', min: 0, max: 3, step: 1, defaultVal: 2, unit: 'tangga' },
  'mtk-vii-1-bilangan-bulat': { label: 'Langkah Maju/Mundur', min: -4, max: 5, step: 1, defaultVal: 3, unit: 'ubin' },
  'mtk-vii-2-bilangan-rasional': { label: 'Potongan Diambil', min: 1, max: 7, step: 1, defaultVal: 3, unit: 'bagian' },
  'mtk-vii-aljabar': { label: 'Isi 1 Kantong (x)', min: 2, max: 6, step: 1, defaultVal: 4, unit: 'kelereng' },
  'mtk-viii-3-plsv-ptlsv': { label: 'Berat Kantong (x)', min: 1, max: 5, step: 1, defaultVal: 3, unit: 'koin' },
  'mtk-vii-3-rasio': { label: 'Takaran Sirup', min: 1, max: 4, step: 1, defaultVal: 2, unit: 'gelas' },
  'mtk-vii-garis-sudut-bangun': { label: 'Besar Sudut', min: 25, max: 165, step: 5, defaultVal: 90, unit: '°' },
  'mtk-vii-penyajian-data': { label: 'Tutup Botol Merah', min: 2, max: 8, step: 1, defaultVal: 6, unit: 'buah' },
  'mtk-viii-1-pangkat-akar': { label: 'Jumlah Lipatan (n)', min: 1, max: 4, step: 1, defaultVal: 3, unit: 'lipat' },
  'mtk-viii-pola-barisan': { label: 'Suku Ke-n', min: 1, max: 5, step: 1, defaultVal: 4, unit: 'pola' },
  'mtk-viii-relasi-fungsi': { label: 'Angka Masuk (x)', min: 1, max: 6, step: 1, defaultVal: 3, unit: '' },
  'mtk-viii-garis-lurus': { label: 'Tinggi Sandaran (y)', min: 2, max: 6, step: 1, defaultVal: 4, unit: 'petak' },
  'mtk-ix-1-spldv': { label: 'Harga 1 Roti (ribu)', min: 2, max: 6, step: 1, defaultVal: 4, unit: 'rb' },
  'mtk-viii-2-pythagoras': { label: 'Sisi Tegak a', min: 2, max: 4, step: 1, defaultVal: 3, unit: 'satuan' },
  'mtk-viii-lingkaran': { label: 'Diameter Tutup', min: 4, max: 10, step: 1, defaultVal: 7, unit: 'cm' },
  'mtk-viii-bangun-ruang-datar': { label: 'Buka Kardus', min: 0, max: 100, step: 5, defaultVal: 100, unit: '%' },
  'mtk-viii-statistika': { label: 'Koin Tumpukan ke-3', min: 2, max: 8, step: 1, defaultVal: 6, unit: 'koin' },
  'mtk-ix-3-fungsi-kuadrat': { label: 'Tekanan Semprotan', min: 1, max: 5, step: 1, defaultVal: 3, unit: 'level' },
  'mtk-ix-transformasi': {
    label: 'Mode Origami',
    min: 1,
    max: 4,
    step: 1,
    defaultVal: 2,
    unit: '',
    formatValue: (v) => (v === 1 ? 'Geser' : v === 2 ? 'Cermin' : v === 3 ? 'Putar 90°' : 'Perbesar'),
  },
  'mtk-ix-kesebangunan': { label: 'Bayangan Tongkat', min: 1.5, max: 3, step: 0.5, defaultVal: 2, unit: 'm' },
  'mtk-ix-2-bangun-ruang': { label: 'Tuangan Kerucut', min: 1, max: 3, step: 1, defaultVal: 3, unit: 'kali' },
  'mtk-smp-6-statistika-peluang': { label: 'Kecepatan Lempar', min: 1, max: 3, step: 1, defaultVal: 2, unit: 'x' },
  'fis-vii-1-sains-pengukuran': {
    label: 'Posisi Mata',
    min: -1,
    max: 1,
    step: 1,
    defaultVal: 0,
    unit: '',
    formatValue: (v) => (v === 0 ? 'Tegak Lurus (Benar)' : v < 0 ? 'Miring Kiri' : 'Miring Kanan'),
  },
  'fis-vii-2-zat-perubahannya': { label: 'Sendok Garam', min: 0, max: 5, step: 1, defaultVal: 4, unit: 'sendok' },
  'fis-smp-1-pengukuran-kalor': { label: 'Suhu Air Baskom', min: 15, max: 85, step: 5, defaultVal: 70, unit: '°C' },
  'fis-smp-2-gerak-newton': { label: 'Kecepatan Tarik Kertas', min: 1, max: 3, step: 1, defaultVal: 3, unit: 'level' },
  'fis-vii-bumi-tata-surya': { label: 'Sudut Kemiringan', min: 0, max: 24, step: 4, defaultVal: 24, unit: '°' },
  'fis-smp-3-usaha-pesawat': { label: 'Geser Tumpuan Pensil', min: 1, max: 5, step: 1, defaultVal: 4, unit: 'level' },
  'fis-viii-gerak-sistem-tubuh': { label: 'Beban Botol', min: 1, max: 4, step: 1, defaultVal: 2, unit: 'botol' },
  'fis-smp-4-tekanan-gelombang': { label: 'Panjang Penggaris Keluar', min: 1, max: 4, step: 1, defaultVal: 2, unit: 'bagian' },
  'fis-smp-5-cahaya-optik': { label: 'Tinggi Air Gelas', min: 0, max: 100, step: 10, defaultVal: 80, unit: '%' },
  'fis-ix-tekanan-zat': { label: 'Ketinggian Air Botol', min: 30, max: 100, step: 10, defaultVal: 90, unit: '%' },
  'fis-ix-listrik-statis': { label: 'Gosokan Penggaris', min: 0, max: 10, step: 1, defaultVal: 8, unit: 'kali' },
  'fis-smp-6-listrik': {
    label: 'Susunan Baterai',
    min: 1,
    max: 2,
    step: 1,
    defaultVal: 1,
    unit: '',
    formatValue: (v) => (v === 1 ? 'Seri (Lebih Terang)' : 'Paralel (Lebih Awet)'),
  },
  'fis-ix-kemagnetan': { label: 'Jumlah Lilitan Kawat', min: 5, max: 25, step: 5, defaultVal: 20, unit: 'lilitan' },
};

export const LocalLabAnimation: React.FC<LocalLabAnimationProps> = ({ topicId, subject }) => {
  const control = LAB_CONTROLS[topicId] ?? {
    label: 'Variabel Percobaan',
    min: 1,
    max: 5,
    step: 1,
    defaultVal: 3,
    unit: '',
  };

  const [isPlaying, setIsPlaying] = useState(true);
  const [param, setParam] = useState<number>(control.defaultVal);
  const [tick, setTick] = useState(0);

  // Sync default parameter when changing topic
  useEffect(() => {
    setParam(control.defaultVal);
    setTick(0);
    setIsPlaying(true);
  }, [topicId, control.defaultVal]);

  // Smooth RAF loop respecting prefers-reduced-motion
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !isPlaying) return;

    let rafId = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setTick((prev) => prev + dt);
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  // Smooth oscillating progress 0..1..0 and looping 0..1
  const wave = useMemo(() => (Math.sin(tick * 1.8) + 1) / 2, [tick]);
  const loop = useMemo(() => (tick * 0.28) % 1, [tick]);

  const formattedValue = control.formatValue
    ? control.formatValue(param)
    : `${param}${control.unit ? ` ${control.unit}` : ''}`;

  const renderLabScene = () => {
    switch (topicId) {
      // 1. MTK SD 0 DASAR: Tangga satuan & ikatan lidi/sedotan
      case 'mtk-sd-0-dasar': {
        const units = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'];
        const activeStep = Math.min(3, Math.max(0, Math.round(param)));
        const multiplier = Math.pow(10, activeStep);
        const runnerT = (loop * 1.2) % 1;
        const currentIdx = 3 + runnerT * activeStep;
        return (
          <g>
            {/* Tangga */}
            {units.map((u, i) => {
              const x = 22 + i * 50;
              const y = 36 + i * 24;
              const isHighlighted = i >= 3 && i <= 3 + activeStep;
              return (
                <g key={u}>
                  <rect
                    x={x}
                    y={y}
                    width="48"
                    height="12"
                    rx="3"
                    fill={isHighlighted ? '#F59E0B' : '#1E3A6E'}
                    stroke="#60A5FA"
                    strokeWidth="1"
                  />
                  <text
                    x={x + 24}
                    y={y - 4}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="bold"
                    fill={isHighlighted ? '#FDE68A' : '#CBD8F0'}
                  >
                    {u}
                  </text>
                </g>
              );
            })}
            {/* Pion melompat turun tangga */}
            <circle
              cx={46 + currentIdx * 50}
              cy={24 + currentIdx * 24 - Math.abs(Math.sin(runnerT * Math.PI * Math.max(1, activeStep))) * 14}
              r="8"
              fill="#38BDF8"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            {/* Box ringkasan */}
            <rect x="200" y="20" width="180" height="58" rx="8" fill="#0B1936" stroke="#3B82F6" />
            <text x="290" y="42" textAnchor="middle" fontSize="11" fill="#93C5FD">
              Turun {activeStep} tangga = × {multiplier}
            </text>
            <text x="290" y="64" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#FDE68A">
              2 m = {2 * multiplier} {units[3 + activeStep]}
            </text>
            {/* Ikatan sedotan */}
            <g transform="translate(24, 178)">
              <text x="0" y="0" fontSize="10" fill="#93C5FD">
                Contoh 2 ikat lidi (20) + 5 lidi lepas = 25
              </text>
              {[0, 1].map((b) => (
                <g key={b} transform={`translate(${b * 34}, 10)`}>
                  <rect x="0" y="0" width="22" height="14" rx="4" fill="#F59E0B" />
                  <line x1="0" y1="7" x2="22" y2="7" stroke="#78350F" strokeWidth="2" />
                  <text x="11" y="11" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#071124">
                    10
                  </text>
                </g>
              ))}
              {[0, 1, 2, 3, 4].map((s) => (
                <circle key={s} cx={82 + s * 12} cy="17" r="4" fill="#34D399" />
              ))}
            </g>
          </g>
        );
      }

      // 2. BILANGAN BULAT: Pion tutup botol melompat di ubin lantai
      case 'mtk-vii-1-bilangan-bulat': {
        const startPos = -2;
        const delta = param;
        const endPos = startPos + delta;
        const posNow = startPos + delta * Math.min(1, loop * 1.4);
        const hopY = loop * 1.4 < 1 ? Math.abs(Math.sin(loop * 1.4 * Math.PI * Math.max(1, Math.abs(delta)))) * 18 : 0;
        const mapX = (val: number) => 212 + val * 28;
        return (
          <g>
            <text x="200" y="28" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              Pion Tutup Botol: Awal (−2) + ({delta >= 0 ? `+${delta}` : delta}) = {endPos}
            </text>
            {/* Lantai ubin garis bilangan */}
            {[-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((n) => (
              <g key={n}>
                <rect
                  x={mapX(n) - 12}
                  y="110"
                  width="24"
                  height="38"
                  rx="4"
                  fill={n === 0 ? '#1D4ED8' : n === endPos ? '#065F46' : '#0F2347'}
                  stroke={n === endPos ? '#34D399' : '#334155'}
                  strokeWidth="1.5"
                />
                <text
                  x={mapX(n)}
                  y="134"
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="bold"
                  fill={n < 0 ? '#FCA5A5' : n === 0 ? '#FFFFFF' : '#93C5FD'}
                >
                  {n}
                </text>
              </g>
            ))}
            {/* Panah perpindahan */}
            <path
              d={`M ${mapX(startPos)} 92 Q ${(mapX(startPos) + mapX(endPos)) / 2} 54 ${mapX(endPos)} 92`}
              fill="none"
              stroke="#F59E0B"
              strokeWidth="2.5"
              strokeDasharray="5 4"
            />
            {/* Tutup botol pion */}
            <g transform={`translate(${mapX(posNow)}, ${98 - hopY})`}>
              <circle cx="0" cy="0" r="12" fill="#EF4444" stroke="#FDE68A" strokeWidth="2.5" />
              <text x="0" y="4" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#FFFFFF">
                PION
              </text>
            </g>
            <text x="200" y="182" textAnchor="middle" fontSize="11" fill="#CBD8F0">
              Ke kanan = tambah (+) · Ke kiri = kurang (−) · Titik 0 = lantai dasar
            </text>
          </g>
        );
      }

      // 3. BILANGAN RASIONAL: Kertas lipat / kue martabak terbagi 8 bagian
      case 'mtk-vii-2-bilangan-rasional': {
        const totalParts = 8;
        const taken = Math.round(param);
        const shift = wave * 12;
        return (
          <g>
            <text x="200" y="26" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              Pecahan Kue / Kertas Lipat = {taken}/8 ({((taken / 8) * 100).toFixed(1).replace('.0', '')}%)
            </text>
            {/* Loyang kue persegi dibagi 8 potongan sama besar */}
            <g transform="translate(52, 50)">
              {Array.from({ length: totalParts }).map((_, idx) => {
                const col = idx % 4;
                const row = Math.floor(idx / 4);
                const isTaken = idx < taken;
                return (
                  <g
                    key={idx}
                    transform={`translate(${col * 74 + (isTaken ? 0 : 0)}, ${row * 52 - (isTaken ? shift * 0.6 : 0)})`}
                  >
                    <rect
                      x="2"
                      y="2"
                      width="68"
                      height="46"
                      rx="6"
                      fill={isTaken ? '#F59E0B' : '#1E3A6E'}
                      stroke="#93C5FD"
                      strokeWidth="1.5"
                    />
                    <text
                      x="36"
                      y="29"
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="bold"
                      fill={isTaken ? '#071124' : '#93C5FD'}
                    >
                      1/8
                    </text>
                  </g>
                );
              })}
            </g>
            <text x="200" y="186" textAnchor="middle" fontSize="11" fill="#CBD8F0">
              {taken} potong berwarna oranye dari 8 potong sama besar → {taken}/8 = {(taken / 8).toFixed(3).replace(/0+$/, '').replace(/\.$/, '')}
            </text>
          </g>
        );
      }

      // 4. ALJABAR: Kantong kelereng (x) + kelereng lepas
      case 'mtk-vii-aljabar': {
        const xVal = Math.round(param);
        const mergeShift = wave * 28;
        const total = 3 * xVal + 5;
        return (
          <g>
            <text x="200" y="26" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              Gabung Kantong Sejenis: (2x + 3) + (x + 2) = 3x + 5
            </text>
            {/* Kiri: 2x + 3 */}
            <g transform={`translate(${24 + mergeShift}, 52)`}>
              <text x="58" y="0" textAnchor="middle" fontSize="11" fill="#93C5FD">
                2 Kantong + 3 Kelereng
              </text>
              {[0, 1].map((i) => (
                <g key={i} transform={`translate(${i * 44}, 14)`}>
                  <rect x="0" y="8" width="36" height="44" rx="10" fill="#2563EB" stroke="#93C5FD" strokeWidth="1.5" />
                  <path d="M 10 8 L 14 0 L 22 0 L 26 8 Z" fill="#F59E0B" />
                  <text x="18" y="34" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FFF">
                    x={xVal}
                  </text>
                </g>
              ))}
              {[0, 1, 2].map((m) => (
                <circle key={m} cx={100} cy={22 + m * 16} r="6" fill="#34D399" />
              ))}
            </g>
            {/* Tanda + */}
            <text x="200" y="102" textAnchor="middle" fontSize="22" fontWeight="bold" fill="#FBBF24">
              +
            </text>
            {/* Kanan: 1x + 2 */}
            <g transform={`translate(${254 - mergeShift}, 52)`}>
              <text x="45" y="0" textAnchor="middle" fontSize="11" fill="#93C5FD">
                1 Kantong + 2
              </text>
              <g transform="translate(8, 14)">
                <rect x="0" y="8" width="36" height="44" rx="10" fill="#2563EB" stroke="#93C5FD" strokeWidth="1.5" />
                <path d="M 10 8 L 14 0 L 22 0 L 26 8 Z" fill="#F59E0B" />
                <text x="18" y="34" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FFF">
                  x={xVal}
                </text>
              </g>
              {[0, 1].map((m) => (
                <circle key={m} cx={64} cy={28 + m * 18} r="6" fill="#34D399" />
              ))}
            </g>
            <rect x="70" y="148" width="260" height="40" rx="8" fill="#0B1936" stroke="#34D399" />
            <text x="200" y="172" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#6EE7B7">
              Total jika x = {xVal}: 3({xVal}) + 5 = {total} kelereng
            </text>
          </g>
        );
      }

      // 5. PLSV & PtLSV: Timbangan gantungan baju seimbang
      case 'mtk-viii-3-plsv-ptlsv': {
        const xWeight = Math.round(param);
        const totalRight = 2 * xWeight + 2;
        const tilt = Math.sin(tick * 2.2) * 2.5;
        return (
          <g>
            <text x="200" y="24" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              Timbangan Gantungan Baju: 2x + 2 = {totalRight} → x = {xWeight}
            </text>
            {/* Tiang tengah */}
            <line x1="200" y1="42" x2="200" y2="170" stroke="#94A3B8" strokeWidth="4" />
            <rect x="160" y="170" width="80" height="10" rx="4" fill="#475569" />
            {/* Palang timbangan */}
            <g transform={`rotate(${tilt} 200 58)`}>
              <line x1="80" y1="58" x2="320" y2="58" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
              {/* Piring kiri: 2 kantong x + 2 koin */}
              <line x1="90" y1="58" x2="90" y2="115" stroke="#CBD5E1" strokeWidth="1.5" />
              <rect x="44" y="115" width="94" height="10" rx="3" fill="#3B82F6" />
              {[0, 1].map((i) => (
                <g key={i} transform={`translate(${50 + i * 28}, 86)`}>
                  <rect x="0" y="0" width="24" height="28" rx="5" fill="#F59E0B" />
                  <text x="12" y="18" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#071124">
                    x
                  </text>
                </g>
              ))}
              <circle cx="116" cy="107" r="6" fill="#34D399" />
              <circle cx="129" cy="107" r="6" fill="#34D399" />
              <text x="91" y="142" textAnchor="middle" fontSize="10" fill="#93C5FD">
                2x + 2
              </text>

              {/* Piring kanan: total koin */}
              <line x1="310" y1="58" x2="310" y2="115" stroke="#CBD5E1" strokeWidth="1.5" />
              <rect x="255" y="115" width="110" height="10" rx="3" fill="#3B82F6" />
              {Array.from({ length: totalRight }).map((_, idx) => (
                <circle
                  key={idx}
                  cx={264 + (idx % 6) * 16}
                  cy={107 - Math.floor(idx / 6) * 14}
                  r="6"
                  fill="#34D399"
                />
              ))}
              <text x="310" y="142" textAnchor="middle" fontSize="10" fill="#6EE7B7">
                {totalRight} koin
              </text>
            </g>
            <text x="200" y="196" textAnchor="middle" fontSize="11" fill="#CBD8F0">
              Ambil 2 koin dari kiri & kanan, lalu bagi 2 sama rata → 1 kantong x = {xWeight} koin
            </text>
          </g>
        );
      }

      // 6. RASIO & SKALA: Takaran gelas sirup & air
      case 'mtk-vii-3-rasio': {
        const sirup = Math.round(param);
        const air = sirup * 3;
        const stir = Math.sin(tick * 5) * 6;
        return (
          <g>
            <text x="200" y="25" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              Rasio Tetap 1 : 3 → {sirup} Gelas Sirup : {air} Gelas Air
            </text>
            {/* Gelas Sirup */}
            <g transform="translate(46, 52)">
              <rect x="0" y="0" width="66" height="92" rx="8" fill="#0F2347" stroke="#93C5FD" strokeWidth="2" />
              <rect
                x="4"
                y={90 - sirup * 18}
                width="58"
                height={sirup * 18}
                rx="4"
                fill="#EF4444"
                opacity="0.88"
              />
              <text x="33" y="112" textAnchor="middle" fontSize="11" fill="#FCA5A5">
                {sirup} Gelas Sirup
              </text>
            </g>
            <text x="135" y="102" fontSize="22" fontWeight="bold" fill="#FFF">
              +
            </text>
            {/* Gelas Air */}
            <g transform="translate(160, 52)">
              <rect x="0" y="0" width="74" height="92" rx="8" fill="#0F2347" stroke="#93C5FD" strokeWidth="2" />
              <rect
                x="4"
                y={90 - Math.min(84, air * 7)}
                width="66"
                height={Math.min(84, air * 7)}
                rx="4"
                fill="#38BDF8"
                opacity="0.78"
              />
              <text x="37" y="112" textAnchor="middle" fontSize="11" fill="#93C5FD">
                {air} Gelas Air
              </text>
            </g>
            <text x="252" y="102" fontSize="22" fontWeight="bold" fill="#FFF">
              =
            </text>
            {/* Teko Campuran */}
            <g transform="translate(278, 44)">
              <rect x="0" y="0" width="84" height="100" rx="10" fill="#0F2347" stroke="#FBBF24" strokeWidth="2" />
              <rect x="4" y="24" width="76" height="72" rx="6" fill="#FB7185" opacity="0.85" />
              {/* Sendok mengaduk */}
              <line
                x1={42 + stir}
                y1="-10"
                x2={42 - stir * 0.5}
                y2="82"
                stroke="#FDE68A"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <text x="42" y="120" textAnchor="middle" fontSize="11" fill="#FDE68A">
                Rasa Sama (1:3)
              </text>
            </g>
            <text x="200" y="192" textAnchor="middle" fontSize="11" fill="#CBD8F0">
              Meskipun porsinya {sirup}× lebih banyak, rasa manisnya tetap persis sama!
            </text>
          </g>
        );
      }

      // 7. GARIS, SUDUT & BANGUN DATAR: Dua lidi/penggaris berputar membentuk sudut
      case 'mtk-vii-garis-sudut-bangun': {
        const angleDeg = param;
        const animDeg = isPlaying ? Math.max(15, Math.min(170, angleDeg + Math.sin(tick * 2) * 10)) : angleDeg;
        const degInt = Math.round(animDeg);
        const rad = (degInt * Math.PI) / 180;
        const cx = 175;
        const cy = 148;
        const len = 95;
        const x2 = cx + len * Math.cos(-rad);
        const y2 = cy + len * Math.sin(-rad);
        const jenis =
          degInt < 90 ? 'Sudut Lancip (< 90°)' : degInt === 90 ? 'Sudut Siku-siku (90°)' : 'Sudut Tumpul (> 90°)';
        return (
          <g>
            <text x="200" y="25" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              2 Lidi Bertemu di Satu Titik: {degInt}° · {jenis}
            </text>
            {/* Busur derajat sederhana */}
            <path d={`M ${cx - 85} ${cy} A 85 85 0 0 1 ${cx + 85} ${cy}`} fill="none" stroke="#334155" strokeWidth="2" />
            {/* Lidi 1 datar */}
            <line x1={cx} y1={cy} x2={cx + len} y2={cy} stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
            {/* Lidi 2 berputar */}
            <line x1={cx} y1={cy} x2={x2} y2={y2} stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" />
            {/* Busur sudut */}
            <path
              d={`M ${cx + 34} ${cy} A 34 34 0 0 0 ${cx + 34 * Math.cos(-rad)} ${cy + 34 * Math.sin(-rad)}`}
              fill="none"
              stroke="#34D399"
              strokeWidth="3"
            />
            <circle cx={cx} cy={cy} r="6" fill="#FFFFFF" />
            <text x={cx + 48} y={cy - 22} fontSize="13" fontWeight="bold" fill="#6EE7B7">
              {Math.round(animDeg)}°
            </text>
            <text x="200" y="186" textAnchor="middle" fontSize="11" fill="#CBD8F0">
              Sudut siku-siku (90°) seperti pojok buku · Garis lurus = 180° (2× siku-siku)
            </text>
          </g>
        );
      }

      // 8. PENYAJIAN DATA: Tumpukan tutup botol berwarna
      case 'mtk-vii-penyajian-data': {
        const merah = Math.round(param);
        const biru = 5;
        const hijau = 4;
        const kuning = 3;
        const cats = [
          { label: 'Merah', count: merah, color: '#EF4444' },
          { label: 'Biru', count: biru, color: '#3B82F6' },
          { label: 'Hijau', count: hijau, color: '#10B981' },
          { label: 'Kuning', count: kuning, color: '#F59E0B' },
        ];
        const grow = isPlaying ? 0.65 + 0.35 * wave : 1;
        return (
          <g>
            <text x="200" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              Diagram Batang dari Tutup Botol (Total: {merah + biru + hijau + kuning})
            </text>
            <line x1="60" y1="162" x2="345" y2="162" stroke="#64748B" strokeWidth="2" />
            {cats.map((c, idx) => {
              const x = 95 + idx * 70;
              const visibleCount = Math.max(1, Math.round(c.count * grow));
              return (
                <g key={c.label}>
                  {Array.from({ length: visibleCount }).map((_, capIdx) => (
                    <rect
                      key={capIdx}
                      x={x - 18}
                      y={146 - capIdx * 15}
                      width="36"
                      height="12"
                      rx="4"
                      fill={c.color}
                      stroke="#FFFFFF"
                      strokeWidth="0.8"
                    />
                  ))}
                  <text x={x} y={142 - visibleCount * 15} textAnchor="middle" fontSize="11" fontWeight="bold" fill="#FFF">
                    {c.count}
                  </text>
                  <text x={x} y="178" textAnchor="middle" fontSize="11" fill="#CBD8F0">
                    {c.label}
                  </text>
                </g>
              );
            })}
            <text x="200" y="197" textAnchor="middle" fontSize="10" fill="#93C5FD">
              Modus (paling banyak): {merah >= 5 ? 'Merah' : 'Biru'}
            </text>
          </g>
        );
      }

      // 9. PANGKAT & AKAR: Lipatan kertas koran berulang (2^n)
      case 'mtk-viii-1-pangkat-akar': {
        const folds = Math.round(param);
        const layers = Math.pow(2, folds);
        const foldMotion = Math.sin(tick * 2) * 4;
        return (
          <g>
            <text x="200" y="24" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              Kertas Dilipat {folds} Kali = 2^{folds} = {layers} Lapisan!
            </text>
            {/* Tumpukan lapisan kertas */}
            <g transform="translate(86, 48)">
              {Array.from({ length: layers }).map((_, i) => (
                <rect
                  key={i}
                  x={i * 1.5}
                  y={104 - i * (90 / Math.max(layers, 4)) + foldMotion * 0.2}
                  width="210"
                  height={Math.max(4, 52 / layers)}
                  rx="2"
                  fill={i % 2 === 0 ? '#FBBF24' : '#38BDF8'}
                  stroke="#0B1936"
                  strokeWidth="0.8"
                />
              ))}
            </g>
            <text x="200" y="182" textAnchor="middle" fontSize="11" fill="#CBD8F0">
              Setiap 1 lipatan menggandakan tebal kertas ×2 (1 → 2 → 4 → 8 → 16)
            </text>
          </g>
        );
      }

      // 10. POLA & BARISAN BILANGAN: Korek api / lidi membentuk segitiga
      case 'mtk-viii-pola-barisan': {
        const n = Math.round(param);
        const sticks = (n: number) => 2 * n + 1;
        return (
          <g>
            <text x="200" y="24" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              Pola Segitiga Lidi: U_n = 2n + 1 → U_{n} = {sticks(n)} lidi
            </text>
            {Array.from({ length: n }).map((_, idx) => {
              const x0 = 40 + idx * 54;
              const yBase = 138;
              const up = idx === n - 1 ? wave * 6 : 0;
              return (
                <g key={idx} transform={`translate(0, ${-up})`}>
                  <line x1={x0} y1={yBase} x2={x0 + 54} y2={yBase} stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
                  <line x1={x0} y1={yBase} x2={x0 + 27} y2={yBase - 46} stroke="#FBBF24" strokeWidth="4" strokeLinecap="round" />
                  <line x1={x0 + 27} y1={yBase - 46} x2={x0 + 54} y2={yBase} stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
                  <circle cx={x0 + 27} cy={yBase - 46} r="4" fill="#EF4444" />
                </g>
              );
            })}
            <text x="200" y="175" textAnchor="middle" fontSize="11" fill="#CBD8F0">
              Segitiga pertama butuh 3 lidi, tiap tambah 1 segitiga cukup tambah 2 lidi lagi!
            </text>
          </g>
        );
      }

      // 11. RELASI & FUNGSI: Mesin kardus input-proses-output
      case 'mtk-viii-relasi-fungsi': {
        const xIn = Math.round(param);
        const yOut = 2 * xIn + 3;
        const beltX = (loop * 220) % 220;
        return (
          <g>
            <text x="200" y="24" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              Kotak Mesin Fungsi f(x) = 2x + 3 → f({xIn}) = {yOut}
            </text>
            {/* Ban berjalan */}
            <line x1="40" y1="126" x2="360" y2="126" stroke="#475569" strokeWidth="6" />
            {/* Bola input */}
            <g transform={`translate(${54 + Math.min(90, beltX)}, 94)`}>
              <circle cx="0" cy="0" r="18" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="2" />
              <text x="0" y="5" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FFF">
                x={xIn}
              </text>
            </g>
            {/* Kotak mesin kardus */}
            <rect x="135" y="52" width="130" height="84" rx="12" fill="#B45309" stroke="#FDE68A" strokeWidth="2.5" />
            <text x="200" y="84" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FFF">
              MESIN KARDUS
            </text>
            <text x="200" y="106" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#FDE68A">
              × 2 lalu + 3
            </text>
            {/* Bola output */}
            <g transform={`translate(${275 + Math.max(0, beltX - 130) * 0.65}, 94)`}>
              <circle cx="0" cy="0" r="20" fill="#10B981" stroke="#FFFFFF" strokeWidth="2" />
              <text x="0" y="5" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#071124">
                {yOut}
              </text>
            </g>
            <text x="200" y="176" textAnchor="middle" fontSize="11" fill="#CBD8F0">
              Setiap 1 angka masuk tepat menghasilkan 1 angka keluar: 2({xIn}) + 3 = {yOut}
            </text>
          </g>
        );
      }

      // 12. PERSAMAAN GARIS LURUS: Tangga bambu di dinding
      case 'mtk-viii-garis-lurus': {
        const yRise = Math.round(param);
        const xRun = 4;
        const m = (yRise / xRun).toFixed(2).replace(/\.00$/, '');
        const climber = loop;
        const topY = 160 - yRise * 22;
        return (
          <g>
            <text x="200" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              Tangga Bambu di Dinding: Gradien m = Δy/Δx = {yRise}/{xRun} = {m}
            </text>
            {/* Lantai & dinding */}
            <line x1="70" y1="160" x2="320" y2="160" stroke="#64748B" strokeWidth="3" />
            <rect x="255" y="34" width="18" height="126" fill="#334155" />
            {/* Tangga bambu miring */}
            <line x1="115" y1="160" x2="255" y2={topY} stroke="#F59E0B" strokeWidth="7" strokeLinecap="round" />
            {/* Penunjuk naik & geser */}
            <line x1="115" y1="160" x2="255" y2="160" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="4 4" />
            <line x1="255" y1="160" x2="255" y2={topY} stroke="#34D399" strokeWidth="2.5" strokeDasharray="4 4" />
            <text x="185" y="178" textAnchor="middle" fontSize="11" fill="#93C5FD">
              Geser Δx = {xRun}
            </text>
            <text x="294" y={(160 + topY) / 2} textAnchor="middle" fontSize="11" fill="#6EE7B7">
              Naik Δy = {yRise}
            </text>
            {/* Semut/pion naik tangga */}
            <circle
              cx={115 + (255 - 115) * climber}
              cy={160 + (topY - 160) * climber}
              r="7"
              fill="#EF4444"
              stroke="#FFF"
              strokeWidth="2"
            />
          </g>
        );
      }

      // 13. SPLDV: Dua nota jajanan bertemu di satu titik harga
      case 'mtk-ix-1-spldv': {
        const xPrice = Math.round(param);
        const yPrice = 3;
        const dotX = 110 + xPrice * 32;
        const dotY = 148 - yPrice * 24;
        return (
          <g>
            <text x="200" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              Titik Temu 2 Nota Warung: Roti = Rp{xPrice}rb, Susu = Rp{yPrice}rb
            </text>
            <line x1="80" y1="156" x2="340" y2="156" stroke="#64748B" strokeWidth="2" />
            <line x1="80" y1="36" x2="80" y2="156" stroke="#64748B" strokeWidth="2" />
            {/* Garis Nota 1 & Nota 2 bersilangan di (xPrice, yPrice) */}
            <line x1="90" y1={dotY + 42} x2="320" y2={dotY - 52} stroke="#38BDF8" strokeWidth="3" />
            <line x1="90" y1={dotY - 46} x2="320" y2={dotY + 46} stroke="#F59E0B" strokeWidth="3" />
            {/* Titik potong */}
            <circle cx={dotX} cy={dotY} r={7 + wave * 4} fill="#10B981" stroke="#FFFFFF" strokeWidth="2" />
            <text x={dotX} y={dotY - 14} textAnchor="middle" fontSize="11" fontWeight="bold" fill="#6EE7B7">
              ({xPrice}rb, {yPrice}rb)
            </text>
            <text x="200" y="182" textAnchor="middle" fontSize="11" fill="#CBD8F0">
              Hanya 1 pasangan harga yang cocok untuk Nota 1 & Nota 2 sekaligus!
            </text>
          </g>
        );
      }

      // 14. TEOREMA PYTHAGORAS: Petak keramik a^2 + b^2 mengisi c^2
      case 'mtk-viii-2-pythagoras': {
        const a = Math.round(param);
        const b = 4;
        const cSq = a * a + b * b;
        const c = Math.sqrt(cSq).toFixed(2).replace(/\.00$/, '');
        const slide = wave * 24;
        const pxA = a * 15;
        const pxB = b * 15;
        return (
          <g>
            <text x="200" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              Petak Keramik: {a}² + {b}² = {a * a} + {b * b} = {cSq} (c ≈ {c})
            </text>
            {/* Segitiga siku-siku tengah proporsional */}
            <polygon
              points={`152,130 ${152 + pxB},130 152,${130 - pxA}`}
              fill="#1D4ED8"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            {/* Persegi a^2 di kiri */}
            <rect
              x={152 - pxA + slide * 0.25}
              y={130 - pxA}
              width={pxA}
              height={pxA}
              fill="#F59E0B"
              opacity="0.88"
              stroke="#FFF"
            />
            <text x={152 - pxA / 2 + slide * 0.25} y={134 - pxA / 2} textAnchor="middle" fontSize="11" fontWeight="bold" fill="#071124">
              a²={a * a}
            </text>
            {/* Persegi b^2 di bawah */}
            <rect
              x="152"
              y={132 - slide * 0.2}
              width={pxB}
              height="48"
              fill="#10B981"
              opacity="0.88"
              stroke="#FFF"
            />
            <text x={152 + pxB / 2} y={160 - slide * 0.2} textAnchor="middle" fontSize="11" fontWeight="bold" fill="#071124">
              b²={b * b}
            </text>
            {/* Persegi c^2 hasil gabungan */}
            <rect x="236" y="64" width="84" height="84" rx="6" fill="#0F2347" stroke="#38BDF8" strokeWidth="2" />
            <rect
              x="240"
              y={144 - Math.min(76, 36 + wave * 40)}
              width="76"
              height={Math.min(76, 36 + wave * 40)}
              rx="4"
              fill="#38BDF8"
              opacity="0.85"
            />
            <text x="278" y="108" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#FFFFFF">
              c² = {cSq}
            </text>
          </g>
        );
      }

      // 15. LINGKARAN: Tutup toples menggelinding membuka tali sepanjang pi*d
      case 'mtk-viii-lingkaran': {
        const d = Math.round(param);
        const k = (Math.PI * d).toFixed(1);
        const roll = loop;
        const cx = 66 + roll * 220;
        const rot = roll * 360;
        return (
          <g>
            <text x="200" y="24" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              Tutup Toples Diameter {d} cm → Panjang Tali Keliling ≈ {k} cm (≈ 3,14 × d)
            </text>
            {/* Lintasan tali terbentang */}
            <line x1="66" y1="142" x2="286" y2="142" stroke="#475569" strokeWidth="4" />
            <line x1="66" y1="142" x2={cx} y2="142" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
            {/* Tutup toples menggelinding */}
            <g transform={`translate(${cx}, 106) rotate(${rot})`}>
              <circle cx="0" cy="0" r="34" fill="#2563EB" stroke="#38BDF8" strokeWidth="3" />
              <line x1="-34" y1="0" x2="34" y2="0" stroke="#FDE68A" strokeWidth="2.5" />
              <circle cx="0" cy="-30" r="4" fill="#EF4444" />
            </g>
            <text x="200" y="176" textAnchor="middle" fontSize="11" fill="#CBD8F0">
              1 putaran penuh tutup toples selalu sepanjang ≈ 3,14 kali garis tengahnya!
            </text>
          </g>
        );
      }

      // 16. BANGUN RUANG SISI DATAR: Kardus mie instan membuka jadi 6 sisi jaring-jaring
      case 'mtk-viii-bangun-ruang-datar': {
        const openPct = isPlaying ? wave : param / 100;
        const k = openPct;
        return (
          <g>
            <text x="200" y="22" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#FDE68A">
              Kardus Balok Dibuka → 6 Sisi Jaring-Jaring (Alas + 4 Tegak + Tutup)
            </text>
            {/* Alas tengah */}
            <rect x="145" y="76" width="60" height="44" fill="#D97706" stroke="#FDE68A" strokeWidth="2" />
            <text x="175" y="102" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#FFF">
              Alas
            </text>
            {/* Sisi kiri & kanan membuka */}
            <rect
              x={145 - 38 * k}
              y="76"
              width={38 * k}
              height="44"
              fill="#F59E0B"
              stroke="#FDE68A"
              strokeWidth="1.5"
            />
            <rect
              x="205"
              y="76"
              width={38 * k}
              height="44"
              fill="#F59E0B"
              stroke="#FDE68A"
              strokeWidth="1.5"
            />
            {/* Sisi tutup terhubung ke sayap kanan agar genap 6 sisi */}
            <rect
              x={205 + 38 * k}
              y="76"
              width={60 * k}
              height="44"
              fill="#10B981"
              stroke="#A7F3D0"
              strokeWidth="1.5"
            />
            {k > 0.35 && (
              <text x={205 + 38 * k + 30 * k} y="102" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#071124">
                Tutup
              </text>
            )}
            {/* Sisi depan & belakang membuka */}
            <rect
              x="145"
              y={76 - 34 * k}
              width="60"
              height={34 * k}
              fill="#3B82F6"
              stroke="#93C5FD"
              strokeWidth="1.5"
            />
            <rect
              x="145"
              y="120"
              width="60"
              height={34 * k}
              fill="#3B82F6"
              stroke="#93C5FD"
              strokeWidth="1.5"
            />
            <text x="200" y="182" textAnchor="middle" fontSize="11" fill="#CBD8F0">
              Luas permukaan = jumlah luas seluruh 6 bidang datar penyusun balok
            </text>
          </g>
        );
      }

      // 17. STATISTIKA: Meratakan tumpukan koin menjadi nilai rata-rata (Mean)
      case 'mtk-viii-statistika': {
        const stack3 = Math.round(param);
        const stacks = [2, 4, stack3];
        const sum = stacks.reduce((a, b) => a + b, 0);
        const mean = (sum / 3).toFixed(1).replace(/\.0$/, '');
        const blend = wave;
        return (
          <g>
            <text x="200" y="24" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              Meratakan Koin: ({stacks.join(' + ')}) ÷ 3 = {mean} koin tiap tumpukan
            </text>
            {stacks.map((val, idx) => {
              const currVal = val + (sum / 3 - val) * blend;
              const x = 105 + idx * 95;
              const h = currVal * 16;
              return (
                <g key={idx}>
                  <rect x={x - 24} y={154 - h} width="48" height={h} rx="6" fill="#F59E0B" stroke="#FDE68A" strokeWidth="1.5" />
                  <text x={x} y={146 - h} textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FFF">
                    {currVal.toFixed(1).replace(/\.0$/, '')}
                  </text>
                  <text x={x} y="172" textAnchor="middle" fontSize="10" fill="#93C5FD">
                    Tumpukan {idx + 1}
                  </text>
                </g>
              );
            })}
            {/* Garis batas rata-rata */}
            <line
              x1="58"
              y1={154 - (sum / 3) * 16}
              x2="342"
              y2={154 - (sum / 3) * 16}
              stroke="#34D399"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
            <text x="200" y="192" textAnchor="middle" fontSize="11" fill="#6EE7B7">
              Mean (Rata-rata) adalah tinggi koin jika semua tumpukan dibuat sama tinggi!
            </text>
          </g>
        );
      }

      // 18. FUNGSI KUADRAT: Semprotan selang air membentuk parabola
      case 'mtk-ix-3-fungsi-kuadrat': {
        const power = param;
        const maxH = 38 + power * 18;
        const dropX = 64 + loop * 260;
        const normT = (dropX - 64) / 260;
        const dropY = 158 - 4 * maxH * normT * (1 - normT);
        const midX = 194;
        const peakY = 158 - maxH;
        return (
          <g>
            <text x="200" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              Semprotan Selang Air Kebun Membentuk Kurva Parabola (Puncak = {Math.round(maxH)} cm)
            </text>
            {/* Selang di kiri */}
            <rect x="28" y="148" width="38" height="14" rx="4" fill="#10B981" />
            {/* Lintasan parabola */}
            <path
              d={`M 64 158 Q ${midX} ${158 - 2 * maxH} 324 158`}
              fill="none"
              stroke="#38BDF8"
              strokeWidth="3.5"
              strokeDasharray="6 4"
            />
            {/* Titik puncak */}
            <circle cx={midX} cy={peakY} r="5" fill="#F59E0B" />
            <text x={midX} y={peakY - 10} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#FDE68A">
              Titik Puncak (Maksimum)
            </text>
            {/* Tetesan air bergerak */}
            <circle cx={dropX} cy={dropY} r="7" fill="#60A5FA" stroke="#FFF" strokeWidth="2" />
            <line x1="20" y1="164" x2="375" y2="164" stroke="#64748B" strokeWidth="2" />
          </g>
        );
      }

      // 19. TRANSFORMASI GEOMETRI: Kertas origami di ubin (Geser/Cermin/Putar/Perbesar)
      case 'mtk-ix-transformasi': {
        const mode = Math.round(param);
        const t = wave;
        let tx = 0;
        let ty = 0;
        let rot = 0;
        let sx = 1;
        let sy = 1;
        let label = 'Translasi (Geser)';
        if (mode === 1) {
          tx = t * 140;
          label = 'Translasi: Kertas Origami Digeser Tanpa Berubah Ukuran';
        } else if (mode === 2) {
          tx = t * 140;
          sx = 1 - 2 * t;
          label = 'Refleksi: Kertas Dibalik Seperti Bayangan Cermin';
        } else if (mode === 3) {
          rot = t * 90;
          tx = t * 110;
          label = 'Rotasi: Kertas Diputar 90° Mengitari Paku Payung';
        } else {
          tx = t * 130;
          sx = 1 + t * 0.65;
          sy = 1 + t * 0.65;
          label = 'Dilatasi: Ukuran Origami Diperbesar Dengan Bentuk Tetap Sama';
        }
        return (
          <g>
            <text x="200" y="22" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#FDE68A">
              {label}
            </text>
            {/* Garis sumbu cermin */}
            <line x1="200" y1="38" x2="200" y2="172" stroke="#475569" strokeDasharray="4 4" strokeWidth="2" />
            {/* Bayangan asal */}
            <polygon points="90,130 135,130 90,72" fill="none" stroke="#64748B" strokeDasharray="3 3" strokeWidth="1.5" />
            {/* Origami aktif */}
            <g transform={`translate(${112 + tx}, 110) rotate(${rot}) scale(${sx}, ${sy})`}>
              <polygon points="-22,20 23,20 -22,-38" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
            </g>
            <text x="200" y="190" textAnchor="middle" fontSize="10.5" fill="#CBD8F0">
              Ubah pilihan "Mode Origami" di bawah untuk mencoba 4 transformasi sekaligus!
            </text>
          </g>
        );
      }

      // 20. KESEBANGUNAN: Tongkat pramuka & tiang bendera dari bayangan matahari
      case 'mtk-ix-kesebangunan': {
        const stickH = 1.5; // meter
        const stickShadow = param; // meter (1.5 .. 3.0)
        const poleShadow = 8;
        const poleH = (stickH / stickShadow) * poleShadow;
        const poleTopY = Math.max(46, 158 - poleH * 11);
        const sunShift = Math.sin(tick * 1.4) * 6;
        return (
          <g>
            <text x="200" y="22" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#FDE68A">
              Sebangun: 1,5m / {stickShadow.toFixed(1)}m = Tiang / 8m → Tiang = {poleH.toFixed(1)}m
            </text>
            {/* Matahari */}
            <circle cx={60 + sunShift} cy="48" r="14" fill="#FBBF24" />
            {/* Tanah */}
            <line x1="30" y1="158" x2="365" y2="158" stroke="#64748B" strokeWidth="3" />
            {/* Tongkat Pramuka */}
            <line x1="95" y1="158" x2="95" y2={158 - stickH * 22} stroke="#38BDF8" strokeWidth="4" />
            <line x1="95" y1="158" x2={95 + stickShadow * 26} y2="158" stroke="#FDE68A" strokeWidth="4" />
            <line x1="95" y1={158 - stickH * 22} x2={95 + stickShadow * 26} y2="158" stroke="#94A3B8" strokeDasharray="3 3" />
            <text x={95 + stickShadow * 13} y="174" textAnchor="middle" fontSize="10" fill="#93C5FD">
              Bayangan {stickShadow.toFixed(1)}m
            </text>
            {/* Tiang Bendera */}
            <line x1="250" y1="158" x2="250" y2={poleTopY} stroke="#EF4444" strokeWidth="4" />
            <polygon points={`250,${poleTopY} 276,${poleTopY + 8} 250,${poleTopY + 16}`} fill="#EF4444" />
            <line x1="250" y1="158" x2="345" y2="158" stroke="#FDE68A" strokeWidth="4" />
            <line x1="250" y1={poleTopY} x2="345" y2="158" stroke="#94A3B8" strokeDasharray="3 3" />
            <text x="298" y="174" textAnchor="middle" fontSize="10" fill="#6EE7B7">
              Bayangan {poleShadow}m
            </text>
          </g>
        );
      }

      // 21. BANGUN RUANG SISI LENGKUNG: Kerucut kertas 3x tuang mengisi penuh tabung
      case 'mtk-ix-2-bangun-ruang': {
        const pours = Math.round(param);
        const animPour = Math.min(pours, Math.max(0.5, loop * 3.4));
        const fillHeight = Math.min(84, (animPour / 3) * 84);
        return (
          <g>
            <text x="200" y="24" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              Tuang Beras dari Kerucut ({pours}×) ke Tabung → V_kerucut = ⅓ V_tabung
            </text>
            {/* Kerucut kertas kiri */}
            <g transform={`translate(76, 56) rotate(${wave * 32})`}>
              <polygon points="28,76 0,0 56,0" fill="#F59E0B" stroke="#FDE68A" strokeWidth="2" />
              <text x="28" y="28" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#071124">
                Kerucut
              </text>
            </g>
            {/* Panah aliran */}
            <path d="M 148 82 Q 186 72 214 96" fill="none" stroke="#FDE68A" strokeWidth="3" strokeDasharray="5 4" />
            {/* Kaleng tabung kanan */}
            <g transform="translate(222, 66)">
              <rect x="0" y="0" width="90" height="88" rx="8" fill="#0F2347" stroke="#38BDF8" strokeWidth="2" />
              <rect x="3" y={86 - fillHeight} width="84" height={fillHeight} rx="4" fill="#FBBF24" opacity="0.88" />
              <text x="45" y="106" textAnchor="middle" fontSize="11" fill="#93C5FD">
                Terisi {Math.round((fillHeight / 84) * 100)}% Tabung
              </text>
            </g>
          </g>
        );
      }

      // 22. STATISTIKA & PELUANG: Lemparan koin Rp500
      case 'mtk-smp-6-statistika-peluang': {
        const flipPhase = (tick * param * 1.4) % 1;
        const isHeads = flipPhase < 0.5;
        const scaleX = Math.abs(Math.cos(flipPhase * Math.PI * 2));
        return (
          <g>
            <text x="200" y="24" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              Lempar Koin Rp500: Peluang Angka = ½ (50%) · Gambar = ½ (50%)
            </text>
            {/* Koin berputar di udara */}
            <g transform={`translate(140, ${95 - Math.sin(flipPhase * Math.PI) * 32}) scale(${Math.max(0.18, scaleX)}, 1)`}>
              <circle cx="0" cy="0" r="30" fill="#FBBF24" stroke="#FEF08A" strokeWidth="3" />
              <text x="0" y="5" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#071124">
                {isHeads ? 'ANGKA' : 'GAMBAR'}
              </text>
            </g>
            {/* Ringkasan */}
            <rect x="214" y="54" width="150" height="90" rx="10" fill="#0B1936" stroke="#3B82F6" />
            <text x="289" y="78" textAnchor="middle" fontSize="11" fill="#93C5FD">
              Ruang Sampel = &#123;A, G&#125;
            </text>
            <text x="289" y="102" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#6EE7B7">
              P(Angka) = 1 / 2
            </text>
            <text x="289" y="124" textAnchor="middle" fontSize="10.5" fill="#CBD8F0">
              Semakin sering dilempar, hasil mendekati 50% : 50%
            </text>
          </g>
        );
      }

      // 23. HAKIKAT SAINS & PENGUKURAN: Mata tegak lurus anti-paralaks
      case 'fis-vii-1-sains-pengukuran': {
        const eyeOffset = Math.round(param);
        const eyeX = 195 + eyeOffset * 65;
        const readVal = (3.4 + eyeOffset * 0.3).toFixed(1);
        const isCorrect = eyeOffset === 0;
        return (
          <g>
            <text x="200" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={isCorrect ? '#6EE7B7' : '#FCA5A5'}>
              Baca Penggaris: {readVal} cm ({isCorrect ? 'Tepat Tegak Lurus!' : 'Salah Paralaks!'})
            </text>
            {/* Mata pengamat */}
            <g transform={`translate(${eyeX}, 54)`}>
              <ellipse cx="0" cy="0" rx="18" ry="10" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2" />
              <circle cx="0" cy="0" r="5" fill="#0F172A" />
            </g>
            {/* Garis pandang */}
            <line
              x1={eyeX}
              y1="64"
              x2="195"
              y2="132"
              stroke={isCorrect ? '#34D399' : '#EF4444'}
              strokeWidth="2.5"
              strokeDasharray="4 4"
            />
            {/* Kelereng & penggaris */}
            <circle cx="195" cy="122" r="10" fill="#3B82F6" stroke="#93C5FD" strokeWidth="2" />
            <rect x="65" y="132" width="270" height="32" rx="4" fill="#F59E0B" />
            {[1, 2, 3, 4, 5].map((cm, i) => (
              <g key={cm}>
                <line x1={85 + i * 50} y1="132" x2={85 + i * 50} y2="146" stroke="#071124" strokeWidth="2" />
                <text x={85 + i * 50} y="158" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#071124">
                  {cm}
                </text>
              </g>
            ))}
          </g>
        );
      }

      // 24. ZAT & PERUBAHANNYA: Telur tenggelam vs melayang vs mengapung di air garam
      case 'fis-vii-2-zat-perubahannya': {
        const saltSpoons = Math.round(param);
        const targetY = saltSpoons <= 1 ? 142 : saltSpoons <= 3 ? 105 : 68;
        const bob = Math.sin(tick * 2.4) * 3;
        const status = saltSpoons <= 1 ? 'Tenggelam (Massa Jenis Telur > Air)' : saltSpoons <= 3 ? 'Melayang (Seimbang)' : 'Mengapung (Air Garam Lebih Rapat!)';
        return (
          <g>
            <text x="200" y="22" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#FDE68A">
              {saltSpoons} Sendok Garam → Telur {status}
            </text>
            {/* Gelas kaca air */}
            <rect x="135" y="44" width="130" height="126" rx="10" fill="#0F2347" stroke="#93C5FD" strokeWidth="2.5" />
            <rect x="138" y="64" width="124" height="102" rx="6" fill={saltSpoons >= 3 ? '#38BDF8' : '#2563EB'} opacity="0.65" />
            {/* Butiran garam */}
            {Array.from({ length: saltSpoons * 4 }).map((_, i) => (
              <circle key={i} cx={152 + ((i * 29) % 96)} cy={156 - ((i * 11) % 24)} r="2" fill="#FFFFFF" opacity="0.8" />
            ))}
            {/* Telur */}
            <ellipse cx="200" cy={targetY + bob} rx="22" ry="16" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
          </g>
        );
      }

      // 25. SUHU, KALOR & PEMUAIAN: Balon pada botol di air hangat
      case 'fis-smp-1-pengukuran-kalor': {
        const temp = param;
        const scale = 0.55 + ((temp - 15) / 70) * 0.75 + wave * 0.08;
        return (
          <g>
            <text x="200" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              Suhu Air {temp}°C → Udara Dalam Botol {temp >= 50 ? 'Memuai (Balon Mengembang)' : 'Menyusut (Balon Kempis)'}
            </text>
            {/* Baskom air */}
            <rect x="125" y="130" width="150" height="44" rx="10" fill={temp >= 50 ? '#EA580C' : '#0284C7'} opacity="0.7" stroke="#CBD8F0" />
            {/* Botol plastik */}
            <rect x="172" y="96" width="56" height="66" rx="8" fill="#1E3A6E" stroke="#93C5FD" strokeWidth="2" />
            <rect x="188" y="82" width="24" height="16" fill="#3B82F6" />
            {/* Balon mengembang */}
            <ellipse
              cx="200"
              cy={82 - 24 * scale}
              rx={22 * scale}
              ry={26 * scale}
              fill="#EF4444"
              stroke="#FCA5A5"
              strokeWidth="2"
            />
            <text x="200" y="192" textAnchor="middle" fontSize="11" fill="#CBD8F0">
              Dipanaskan → partikel udara bergerak cepat & mendorong balon mengembang!
            </text>
          </g>
        );
      }

      // 26. GERAK & HUKUM NEWTON: Koin jatuh ke gelas saat kertas ditarik cepat (Inersia)
      case 'fis-smp-2-gerak-newton': {
        const fastPull = param >= 2;
        const t = loop;
        const paperX = 160 + t * (fastPull ? 130 : 45);
        const coinX = fastPull ? 200 : 200 + t * 45;
        const coinY = t > 0.35 ? Math.min(144, 68 + (t - 0.35) * 140) : 68;
        return (
          <g>
            <text x="200" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              Hukum I Newton (Inersia): Tarik Kertas Cepat → Koin Jatuh Tegak ke Gelas!
            </text>
            {/* Gelas bening */}
            <rect x="166" y="84" width="68" height="76" rx="8" fill="#0F2347" stroke="#93C5FD" strokeWidth="2" />
            {/* Kertas ditarik */}
            <rect x={paperX - 48} y="76" width="96" height="8" rx="2" fill="#F8FAFC" />
            {/* Koin Rp500 */}
            <circle cx={coinX} cy={coinY} r="12" fill="#FBBF24" stroke="#FDE68A" strokeWidth="2" />
            <text x={coinX} y={coinY + 4} textAnchor="middle" fontSize="8" fontWeight="bold" fill="#071124">
              500
            </text>
            <text x="200" y="186" textAnchor="middle" fontSize="11" fill="#CBD8F0">
              Koin cenderung mempertahankan diamnya (malas bergerak) ketika kartu ditarik mendadak
            </text>
          </g>
        );
      }

      // 27. BUMI & TATA SURYA: Senter HP menyinari bola jeruk berputar (Siang & Malam)
      case 'fis-vii-bumi-tata-surya': {
        const tilt = param;
        const spin = (tick * 45) % 360;
        return (
          <g>
            <text x="200" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              Senter HP + Bola Jeruk Berputar → Siang (Terang) & Malam (Gelap)
            </text>
            {/* Senter HP */}
            <rect x="30" y="88" width="48" height="26" rx="4" fill="#475569" stroke="#CBD5E1" />
            <polygon points="78,92 185,56 185,146 78,110" fill="#FEF08A" opacity="0.28" />
            {/* Bola Jeruk = Bumi */}
            <g transform={`translate(245, 102) rotate(${tilt})`}>
              <line x1="0" y1="-54" x2="0" y2="54" stroke="#94A3B8" strokeWidth="2" strokeDasharray="3 3" />
              <circle cx="0" cy="0" r="38" fill="#2563EB" stroke="#93C5FD" strokeWidth="2" />
              {/* Belahan gelap malam */}
              <path d="M 0 -38 A 38 38 0 0 1 0 38 Z" fill="#071124" opacity="0.72" />
              {/* Titik kota ikut berputar */}
              <circle cx={Math.cos((spin * Math.PI) / 180) * 26} cy="0" r="5" fill="#F59E0B" />
            </g>
            <text x="195" y="178" textAnchor="middle" fontSize="11" fill="#CBD8F0">
              Sisi yang menghadap senter mengalami siang; yang membelakangi mengalami malam!
            </text>
          </g>
        );
      }

      // 28. USAHA & PESAWAT SEDERHANA: Penggaris & pensil menjadi tuas pengungkit koin
      case 'fis-smp-3-usaha-pesawat': {
        const arm = Math.round(param);
        const tilt = Math.sin(tick * 2) * (4 + arm * 1.5);
        const pivotX = 115 + arm * 22;
        return (
          <g>
            <text x="200" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              Tuas Penggaris + Pensil: Dekatkan Pensil ke Koin → Angkat Lebih Ringan!
            </text>
            {/* Tumpuan Pensil */}
            <polygon points={`${pivotX - 12},156 ${pivotX + 12},156 ${pivotX},126`} fill="#F59E0B" />
            {/* Penggaris jungkat-jungkit */}
            <g transform={`rotate(${tilt} ${pivotX} 126)`}>
              <rect x="65" y="118" width="270" height="10" rx="3" fill="#38BDF8" />
              {/* Beban tumpukan koin di kanan */}
              <rect x="296" y="88" width="28" height="30" rx="4" fill="#EF4444" />
              <text x="310" y="107" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#FFF">
                Beban
              </text>
              {/* Jari menekan kiri */}
              <circle cx="80" cy="108" r="10" fill="#34D399" />
              <text x="80" y="92" textAnchor="middle" fontSize="10" fill="#6EE7B7">
                Tekan
              </text>
            </g>
            <text x="200" y="184" textAnchor="middle" fontSize="11" fill="#CBD8F0">
              Semakin panjang lengan kuasa (sisi jari), gaya dorong yang dibutuhkan makin kecil!
            </text>
          </g>
        );
      }

      // 29. GERAK SISTEM TUBUH: Lengan bawah mengangkat botol air (Tuas Jenis III)
      case 'fis-viii-gerak-sistem-tubuh': {
        const bottles = Math.round(param);
        const lift = wave * 36;
        return (
          <g>
            <text x="200" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              Lengan Mengangkat {bottles} Botol Air: Sendi Siku = Tumpuan, Bisep = Kuasa
            </text>
            {/* Lengan atas */}
            <rect x="108" y="48" width="26" height="84" rx="12" fill="#F59E0B" opacity="0.85" />
            {/* Otot bisep berkontraksi */}
            <ellipse cx="136" cy="90" rx={10 + wave * 6} ry="20" fill="#EF4444" />
            {/* Sendi siku (titik tumpu) */}
            <circle cx="122" cy="132" r="10" fill="#38BDF8" stroke="#FFF" strokeWidth="2" />
            {/* Lengan bawah bergerak naik-turun */}
            <g transform={`rotate(${-lift} 122 132)`}>
              <rect x="122" y="122" width="142" height="20" rx="10" fill="#FBBF24" />
              {/* Botol air */}
              <rect x="252" y="96" width="24" height="36" rx="4" fill="#38BDF8" stroke="#FFF" strokeWidth="1.5" />
              <text x="264" y="118" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#071124">
                {bottles}x
              </text>
            </g>
            <text x="200" y="186" textAnchor="middle" fontSize="11" fill="#CBD8F0">
              Otot bisep menarik bagian tengah tulang lengan bawah agar tangan bisa mengangkat botol!
            </text>
          </g>
        );
      }

      // 30. GETARAN, GELOMBANG & BUNYI: Penggaris plastik bergetar di tepi meja
      case 'fis-smp-4-tekanan-gelombang': {
        const overhang = Math.round(param);
        const freq = 18 - overhang * 3;
        const bend = Math.sin(tick * freq) * (6 + overhang * 4);
        return (
          <g>
            <text x="200" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              Penggaris di Tepi Meja: Makin Panjang Menjulur → Getaran Makin Lambat (Nada Rendah)
            </text>
            {/* Tepi meja */}
            <rect x="28" y="112" width="140" height="58" rx="4" fill="#334155" />
            {/* Penggaris dijepit tangan di kiri */}
            <line x1="65" y1="108" x2="168" y2="108" stroke="#38BDF8" strokeWidth="8" />
            <path
              d={`M 168 108 Q ${195 + overhang * 18} ${108 + bend * 0.5} ${210 + overhang * 34} ${108 + bend}`}
              fill="none"
              stroke="#F59E0B"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <text x="200" y="190" textAnchor="middle" fontSize="11" fill="#CBD8F0">
              1 getaran penuh adalah gerak bolak-balik ujung penggaris kembali ke posisi semula!
            </text>
          </g>
        );
      }

      // 31. CAHAYA & OPTIK: Pensil tampak bengkok di dalam gelas berisi air
      case 'fis-smp-5-cahaya-optik': {
        const waterPct = param;
        const hasWater = waterPct >= 30;
        const bendShift = hasWater ? 14 * (waterPct / 100) : 0;
        return (
          <g>
            <text x="200" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              Pensil Dalam Gelas Air {waterPct}% → {hasWater ? 'Tampak Patah (Pembiasan Cahaya)' : 'Lurus (Udara Saja)'}
            </text>
            {/* Gelas */}
            <rect x="135" y="48" width="130" height="122" rx="10" fill="#0F2347" stroke="#93C5FD" strokeWidth="2.5" />
            {waterPct > 0 && (
              <rect
                x="138"
                y={166 - waterPct * 0.95}
                width="124"
                height={waterPct * 0.95}
                rx="6"
                fill="#38BDF8"
                opacity="0.52"
              />
            )}
            {/* Pensil atas permukaan air */}
            <line x1="230" y1="42" x2="195" y2="105" stroke="#F59E0B" strokeWidth="8" strokeLinecap="round" />
            {/* Pensil bawah air tampak bergeser */}
            <line
              x1={195 + bendShift}
              y1="105"
              x2={166 + bendShift}
              y2="160"
              stroke="#FBBF24"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <text x="200" y="192" textAnchor="middle" fontSize="11" fill="#CBD8F0">
              Cahaya dibelokkan saat pindah dari air ke udara sehingga mata melihat posisi pensil bergeser!
            </text>
          </g>
        );
      }

      // 32. TEKANAN ZAT: Botol plastik 3 lubang (lubang paling bawah memancar paling jauh)
      case 'fis-ix-tekanan-zat': {
        const waterPct = param;
        const flowScale = waterPct / 100;
        const pulse = wave * 8;
        return (
          <g>
            <text x="200" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              Tekanan Hidrostatis Botol 3 Lubang: Semakin Dalam → Pancuran Makin Jauh!
            </text>
            {/* Botol plastik */}
            <rect x="75" y="44" width="66" height="124" rx="8" fill="#0F2347" stroke="#93C5FD" strokeWidth="2" />
            <rect
              x="78"
              y={166 - 114 * flowScale}
              width="60"
              height={114 * flowScale}
              rx="4"
              fill="#38BDF8"
              opacity="0.6"
            />
            {/* 3 Pancuran air */}
            {waterPct > 70 && (
              <path
                d={`M 141 72 Q ${170 + pulse} 82 184 166`}
                fill="none"
                stroke="#93C5FD"
                strokeWidth="3"
              />
            )}
            {waterPct > 45 && (
              <path
                d={`M 141 106 Q ${195 + pulse} 118 228 166`}
                fill="none"
                stroke="#38BDF8"
                strokeWidth="3.5"
              />
            )}
            <path
              d={`M 141 142 Q ${230 + pulse} 148 292 166`}
              fill="none"
              stroke="#0EA5E9"
              strokeWidth="4.5"
            />
            <line x1="40" y1="168" x2="360" y2="168" stroke="#64748B" strokeWidth="2.5" />
            <text x="245" y="186" textAnchor="middle" fontSize="11" fill="#CBD8F0">
              Lubang paling bawah menanggung air paling banyak di atasnya → tekanan terbesar!
            </text>
          </g>
        );
      }

      // 33. LISTRIK STATIS: Penggaris plastik digosok menarik sobekan kertas
      case 'fis-ix-listrik-statis': {
        const rubs = Math.round(param);
        const lift = rubs >= 4 ? Math.min(34, (rubs / 10) * 34 * (0.4 + 0.6 * wave)) : 0;
        return (
          <g>
            <text x="200" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              Penggaris Plastik Digosok {rubs}× → {rubs >= 4 ? 'Menarik Potongan Kertas!' : 'Belum Cukup Muatan'}
            </text>
            {/* Penggaris plastik */}
            <rect x="85" y="56" width="230" height="22" rx="4" fill="#F59E0B" stroke="#FDE68A" strokeWidth="1.5" />
            {rubs >= 4 && (
              <text x="200" y="71" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#071124">
                − − − − Penggaris Bermuatan Negatif − − − −
              </text>
            )}
            {/* Sobekan kertas kecil */}
            {[0, 1, 2, 3, 4].map((i) => (
              <rect
                key={i}
                x={116 + i * 38}
                y={144 - lift * (i % 2 === 0 ? 1 : 0.75)}
                width="18"
                height="12"
                rx="2"
                transform={`rotate(${(i - 2) * 14} ${125 + i * 38} ${150 - lift})`}
                fill="#F8FAFC"
              />
            ))}
            <line x1="65" y1="162" x2="335" y2="162" stroke="#64748B" strokeWidth="2" />
            <text x="200" y="186" textAnchor="middle" fontSize="11" fill="#CBD8F0">
              Elektron berpindah dari rambut ke penggaris sehingga bisa menarik kertas ringan!
            </text>
          </g>
        );
      }

      // 34. LISTRIK DINAMIS: Baterai AA, kabel & lampu senter (Seri vs Paralel)
      case 'fis-smp-6-listrik': {
        const isSeries = Math.round(param) === 1;
        const flowDot = loop;
        return (
          <g>
            <text x="200" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              2 Baterai AA + Lampu Senter ({isSeries ? 'Seri = Cahaya Lebih Terang!' : 'Paralel = Baterai Lebih Awet'})
            </text>
            {/* Loop kabel */}
            <rect x="70" y="56" width="260" height="96" rx="14" fill="none" stroke="#38BDF8" strokeWidth="3.5" />
            {/* 2 Baterai AA */}
            <rect x="96" y="138" width="44" height="24" rx="4" fill="#10B981" stroke="#FFF" />
            <text x="118" y="154" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#071124">
              1,5V
            </text>
            <rect
              x={isSeries ? 144 : 96}
              y={isSeries ? 138 : 108}
              width="44"
              height="24"
              rx="4"
              fill="#10B981"
              stroke="#FFF"
            />
            <text
              x={isSeries ? 166 : 118}
              y={isSeries ? 154 : 124}
              textAnchor="middle"
              fontSize="9"
              fontWeight="bold"
              fill="#071124"
            >
              1,5V
            </text>
            {/* Lampu senter menyala */}
            <circle
              cx="200"
              cy="56"
              r={isSeries ? 20 + wave * 5 : 14 + wave * 2}
              fill="#FDE68A"
              opacity={isSeries ? 0.92 : 0.55}
            />
            <circle cx="200" cy="56" r="11" fill="#F59E0B" stroke="#FFF" strokeWidth="2" />
            {/* Titik arus listrik mengalir */}
            <circle cx={70 + flowDot * 260} cy="56" r="5" fill="#FDE68A" />
            <circle cx={330 - flowDot * 260} cy="152" r="5" fill="#FDE68A" />
            <text x="200" y="190" textAnchor="middle" fontSize="11" fill="#CBD8F0">
              {isSeries
                ? 'Seri menggabungkan tegangan (1,5V + 1,5V = 3V) sehingga lampu menyala paling terang!'
                : 'Paralel mempertahankan tegangan tetap 1,5V tetapi muatan baterai terbagi dua (lebih hemat)!'}
            </text>
          </g>
        );
      }

      // 35. KEMAGNETAN: Paku besi lilitan kawat + baterai AA menarik klip kertas
      case 'fis-ix-kemagnetan': {
        const turns = Math.round(param);
        const attracted = Math.min(5, Math.floor(turns / 5));
        const lift = wave * 18;
        return (
          <g>
            <text x="200" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FDE68A">
              Elektromagnet Paku ({turns} Lilitan) → Menarik {attracted} Klip Kertas!
            </text>
            {/* Baterai AA */}
            <rect x="44" y="84" width="44" height="58" rx="6" fill="#10B981" stroke="#FFF" strokeWidth="1.5" />
            <text x="66" y="116" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#071124">
              1,5V
            </text>
            {/* Kabel ke paku */}
            <path d="M 66 84 L 66 64 L 180 64" fill="none" stroke="#F59E0B" strokeWidth="2.5" />
            <path d="M 66 142 L 66 154 L 250 154 L 250 84" fill="none" stroke="#F59E0B" strokeWidth="2.5" />
            {/* Paku besar */}
            <rect x="172" y="60" width="96" height="14" rx="4" fill="#94A3B8" stroke="#E2E8F0" />
            <polygon points="268,62 288,67 268,72" fill="#94A3B8" />
            {/* Lilitan kawat tembaga */}
            {Array.from({ length: Math.min(12, Math.round(turns / 2)) }).map((_, i) => (
              <rect key={i} x={184 + i * 6} y="56" width="3.5" height="22" rx="1.5" fill="#EA580C" />
            ))}
            {/* Klip kertas menempel di ujung paku */}
            {Array.from({ length: attracted }).map((_, i) => (
              <ellipse
                key={i}
                cx={276 + (i % 2) * 14}
                cy={118 - lift * 0.6 + Math.floor(i / 2) * 14}
                rx="7"
                ry="4"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="2.5"
              />
            ))}
            <text x="200" y="186" textAnchor="middle" fontSize="11" fill="#CBD8F0">
              Semakin banyak lilitan kawat tembaga, semakin kuat gaya tarik magnet paku!
            </text>
          </g>
        );
      }

      default:
        return null;
    }
  };

  const accentBorder =
    subject === 'matematika'
      ? 'border-blue-300/60 dark:border-blue-500/40'
      : 'border-amber-300/60 dark:border-amber-500/40';

  return (
    <div className={`rounded-2xl bg-[#07142B] text-white border ${accentBorder} p-4 md:p-5 space-y-4`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-semibold text-[#93C5FD]">
          Animasi Praktikum Bahan Sederhana
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1E3A6E] hover:bg-[#2563EB] text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Jeda' : 'Putar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setTick(0);
              setParam(control.defaultVal);
              setIsPlaying(true);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F2347] hover:bg-[#1E3A6E] text-xs font-medium text-[#CBD8F0] border border-[#1E3A6E] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Ulang
          </button>
        </div>
      </div>

      {/* SVG Stage */}
      <div className="rounded-xl bg-[#040D1D] border border-[#172E59] overflow-hidden">
        <svg
          viewBox="0 0 400 208"
          className="w-full h-auto block select-none"
          role="img"
          aria-label="Animasi percobaan sederhana berbasis bahan sehari-hari"
        >
          {renderLabScene()}
        </svg>
      </div>

      {/* Interactive Local Control */}
      <div className="rounded-xl bg-[#0B1936] border border-[#1E3A6E] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-[#CBD8F0]">
          <SlidersHorizontal className="w-4 h-4 text-[#FBBF24] shrink-0" />
          <span>
            <strong className="text-white">{control.label}:</strong>{' '}
            <span className="font-mono-num text-[#FDE68A] font-semibold">{formattedValue}</span>
          </span>
        </div>
        <input
          type="range"
          min={control.min}
          max={control.max}
          step={control.step}
          value={param}
          onChange={(e) => setParam(Number(e.target.value))}
          aria-label={control.label}
          className="w-full sm:w-44 accent-[#F59E0B] cursor-pointer"
        />
      </div>
    </div>
  );
};
