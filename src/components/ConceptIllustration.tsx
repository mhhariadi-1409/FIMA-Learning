import React from 'react';

export type ConceptVisualId =
  | 'place_value_stairs'
  | 'number_line'
  | 'fraction_bar'
  | 'algebra_tiles'
  | 'balance_scale'
  | 'ratio_scale'
  | 'angle_triangle'
  | 'chart_pie'
  | 'exponent_tree'
  | 'pattern_dots'
  | 'function_machine'
  | 'linear_slope'
  | 'spldv_intersection'
  | 'pythagoras_squares'
  | 'circle_sector'
  | 'prism_net'
  | 'stat_boxplot'
  | 'parabola_vertex'
  | 'transform_grid'
  | 'similar_triangles'
  | 'cylinder_cone_sphere'
  | 'dice_sample'
  | 'caliper_measurement'
  | 'density_float'
  | 'thermometer_expansion'
  | 'newton_forces'
  | 'solar_orbit'
  | 'lever_inclined'
  | 'human_joint_lever'
  | 'transverse_wave'
  | 'optics_ray'
  | 'hydraulic_pascal'
  | 'coulomb_charges'
  | 'ohm_circuit'
  | 'magnet_transformer';

interface ConceptIllustrationProps {
  visualId: ConceptVisualId;
  activeStep?: number;
}

export const ConceptIllustration: React.FC<ConceptIllustrationProps> = ({
  visualId,
  activeStep = 0,
}) => {
  const renderDiagram = () => {
    switch (visualId) {
      case 'place_value_stairs':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi tangga konversi satuan dan nilai tempat">
            <defs>
              <marker id="arrowAmber" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
                <polygon points="0 0, 6 3, 0 6" fill="#FBBF24" />
              </marker>
            </defs>
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Tangga Satuan Panjang & Nilai Tempat Basis 10
            </text>
            {[
              { lbl: 'km', x: 35, y: 46 },
              { lbl: 'hm', x: 85, y: 66 },
              { lbl: 'dam', x: 135, y: 86 },
              { lbl: 'm', x: 185, y: 106 },
              { lbl: 'dm', x: 235, y: 126 },
              { lbl: 'cm', x: 285, y: 146 },
              { lbl: 'mm', x: 335, y: 166 },
            ].map((step, i) => (
              <g key={step.lbl}>
                <rect
                  x={step.x}
                  y={step.y}
                  width="54"
                  height="22"
                  rx="5"
                  className={
                    step.lbl === 'm' || activeStep === 1
                      ? 'fill-[#2563EB] stroke-[#60A5FA]'
                      : 'fill-[#132D5E] stroke-[#2D5194]'
                  }
                  strokeWidth="1.5"
                />
                <text
                  x={step.x + 27}
                  y={step.y + 15}
                  textAnchor="middle"
                  className="fill-white text-[12px] font-bold"
                >
                  {step.lbl}
                </text>
                {i < 6 && (
                  <path
                    d={`M ${step.x + 56} ${step.y + 11} L ${step.x + 68} ${step.y + 24}`}
                    stroke="#FBBF24"
                    strokeWidth="1.6"
                    markerEnd="url(#arrowAmber)"
                  />
                )}
              </g>
            ))}
            <text x="290" y="64" className="fill-[#FBBF24] text-[12px] font-bold">
              Turun 1 tangga: × 10
            </text>
            <text x="290" y="82" className="fill-[#34D399] text-[12px] font-bold">
              Naik 1 tangga: ÷ 10
            </text>
            <text x="26" y="198" className="fill-[#CBD8F0] text-[11px]">
              1 m = 10 dm = 100 cm = 1.000 mm (setiap langkah geser koma 1 digit)
            </text>
          </svg>
        );

      case 'number_line':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi garis bilangan bulat">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Garis Bilangan: Posisi Nol, Bilangan Negatif & Positif
            </text>
            <line x1="30" y1="130" x2="410" y2="130" stroke="#93C5FD" strokeWidth="2.5" />
            <polygon points="414,130 404,125 404,135" fill="#93C5FD" />
            <polygon points="26,130 36,125 36,135" fill="#93C5FD" />
            {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((n) => {
              const cx = 220 + n * 42;
              return (
                <g key={n}>
                  <line x1={cx} y1="122" x2={cx} y2="138" stroke={n === 0 ? '#FBBF24' : '#60A5FA'} strokeWidth={n === 0 ? 2.5 : 1.5} />
                  <text
                    x={cx}
                    y="156"
                    textAnchor="middle"
                    className={`text-[12px] font-bold ${
                      n === 0 ? 'fill-[#FBBF24]' : n < 0 ? 'fill-[#FCA5A5]' : 'fill-[#6EE7B7]'
                    }`}
                  >
                    {n}
                  </text>
                </g>
              );
            })}
            <path d="M 220 116 Q 157 62 94 116" fill="none" stroke="#F87171" strokeWidth="2.2" strokeDasharray="4 3" />
            <circle cx="94" cy="130" r="5" fill="#F87171" />
            <text x="157" y="76" textAnchor="middle" className="fill-[#FCA5A5] text-[11px] font-semibold">
              -3 langkah ke kiri
            </text>
            <path d="M 94 112 Q 200 32 304 112" fill="none" stroke="#34D399" strokeWidth="2.5" />
            <circle cx="304" cy="130" r="5" fill="#34D399" />
            <text x="255" y="48" textAnchor="middle" className="fill-[#6EE7B7] text-[11px] font-semibold">
              +5 langkah ke kanan → hasil +2
            </text>
            <text x="20" y="198" className="fill-[#CBD8F0] text-[11px]">
              Semakin ke kanan nilainya semakin besar: -3 &lt; 0 &lt; +2
            </text>
          </svg>
        );

      case 'fraction_bar':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi pita pecahan ekuivalen">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Pita Pecahan: Pecahan Senilai, Desimal & Persen
            </text>
            <rect x="30" y="44" width="380" height="32" rx="6" fill="#1D4ED8" stroke="#60A5FA" />
            <text x="220" y="64" textAnchor="middle" className="fill-white text-[12px] font-bold">
              1 Utuh (100% = 1,00)
            </text>
            <rect x="30" y="88" width="190" height="32" rx="5" fill="#059669" stroke="#34D399" />
            <rect x="220" y="88" width="190" height="32" rx="5" fill="#132D5E" stroke="#2D5194" />
            <text x="125" y="109" textAnchor="middle" className="fill-white text-[12px] font-bold">
              1/2 = 0,5 = 50%
            </text>
            <text x="315" y="109" textAnchor="middle" className="fill-[#93C5FD] text-[12px]">
              1/2
            </text>
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <rect
                  x={30 + i * 95}
                  y="132"
                  width="95"
                  height="32"
                  rx="4"
                  fill={i < 2 ? '#D97706' : '#132D5E'}
                  stroke={i < 2 ? '#FBBF24' : '#2D5194'}
                />
                <text x={30 + i * 95 + 47.5} y="152" textAnchor="middle" className="fill-white text-[11px] font-bold">
                  1/4 (25%)
                </text>
              </g>
            ))}
            <text x="20" y="196" className="fill-[#FDE68A] text-[11px] font-medium">
              2 kotak seperempat (2/4) memiliki panjang persis sama dengan 1/2 = 0,50 = 50%
            </text>
          </svg>
        );

      case 'algebra_tiles':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi ubin aljabar suku sejenis">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Ubin Aljabar: Mengelompokkan Variabel (x) dan Konstanta (1)
            </text>
            <rect x="28" y="48" width="76" height="76" rx="8" fill="#2563EB" stroke="#60A5FA" strokeWidth="2" />
            <text x="66" y="90" textAnchor="middle" className="fill-white text-[16px] font-bold">x²</text>
            <text x="66" y="142" textAnchor="middle" className="fill-[#93C5FD] text-[11px]">Luas x · x</text>

            <rect x="130" y="48" width="32" height="76" rx="6" fill="#059669" stroke="#34D399" strokeWidth="2" />
            <rect x="168" y="48" width="32" height="76" rx="6" fill="#059669" stroke="#34D399" strokeWidth="2" />
            <rect x="206" y="48" width="32" height="76" rx="6" fill="#059669" stroke="#34D399" strokeWidth="2" />
            <text x="146" y="90" textAnchor="middle" className="fill-white text-[14px] font-bold">x</text>
            <text x="184" y="90" textAnchor="middle" className="fill-white text-[14px] font-bold">x</text>
            <text x="222" y="90" textAnchor="middle" className="fill-white text-[14px] font-bold">x</text>
            <text x="184" y="142" textAnchor="middle" className="fill-[#6EE7B7] text-[11px] font-semibold">3 batang = 3x</text>

            <rect x="275" y="72" width="26" height="26" rx="5" fill="#D97706" stroke="#FBBF24" strokeWidth="1.5" />
            <rect x="307" y="72" width="26" height="26" rx="5" fill="#D97706" stroke="#FBBF24" strokeWidth="1.5" />
            <rect x="339" y="72" width="26" height="26" rx="5" fill="#D97706" stroke="#FBBF24" strokeWidth="1.5" />
            <rect x="371" y="72" width="26" height="26" rx="5" fill="#D97706" stroke="#FBBF24" strokeWidth="1.5" />
            {[288, 320, 352, 384].map((xPos) => (
              <text key={xPos} x={xPos} y="89" textAnchor="middle" className="fill-white text-[12px] font-bold">1</text>
            ))}
            <text x="336" y="142" textAnchor="middle" className="fill-[#FDE68A] text-[11px] font-semibold">4 satuan = +4</text>
            <text x="20" y="192" className="fill-white text-[12px] font-semibold">
              Bentuk Total: x² + 3x + 4 → Hanya ubin sejenis yang boleh dijumlahkan!
            </text>
          </svg>
        );

      case 'balance_scale':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi timbangan persamaan linear satu variabel">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Timbangan Kesetaraan PLSV (Ruas Kiri = Ruas Kanan)
            </text>
            <polygon points="220,160 198,195 242,195" fill="#F59E0B" />
            <line x1="95" y1="115" x2="345" y2="115" stroke="#93C5FD" strokeWidth="4" strokeLinecap="round" />
            <line x1="220" y1="115" x2="220" y2="160" stroke="#93C5FD" strokeWidth="4" />
            <rect x="65" y="75" width="44" height="36" rx="6" fill="#2563EB" stroke="#60A5FA" />
            <text x="87" y="98" textAnchor="middle" className="fill-white text-[14px] font-bold">x</text>
            <rect x="115" y="75" width="44" height="36" rx="6" fill="#2563EB" stroke="#60A5FA" />
            <text x="137" y="98" textAnchor="middle" className="fill-white text-[14px] font-bold">x</text>
            <rect x="165" y="83" width="32" height="28" rx="6" fill="#059669" stroke="#34D399" />
            <text x="181" y="102" textAnchor="middle" className="fill-white text-[12px] font-bold">+3</text>

            <rect x="285" y="75" width="66" height="36" rx="6" fill="#059669" stroke="#34D399" />
            <text x="318" y="98" textAnchor="middle" className="fill-white text-[14px] font-bold">11</text>

            <text x="220" y="54" textAnchor="middle" className="fill-[#FDE68A] text-[13px] font-bold">
              2x + 3 = 11 → Ambil 3 di kedua sisi → 2x = 8 → x = 4
            </text>
            <text x="20" y="208" className="fill-[#CBD8F0] text-[11px]">
              Agar timbangan tetap seimbang, operasi pada ruas kiri harus sama dengan ruas kanan.
            </text>
          </svg>
        );

      case 'ratio_scale':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi perbandingan dan skala peta">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Skala Peta & Perbandingan Senilai
            </text>
            <rect x="28" y="52" width="140" height="106" rx="8" fill="#132D5E" stroke="#60A5FA" strokeWidth="1.5" />
            <circle cx="58" cy="126" r="6" fill="#FBBF24" />
            <circle cx="138" cy="82" r="6" fill="#34D399" />
            <line x1="58" y1="126" x2="138" y2="82" stroke="#FBBF24" strokeWidth="2.5" strokeDasharray="4 3" />
            <text x="98" y="72" textAnchor="middle" className="fill-[#FDE68A] text-[11px] font-bold">Peta: 4 cm</text>

            <path d="M 182 105 L 222 105" stroke="#38BDF8" strokeWidth="2.5" />
            <polygon points="228,105 218,100 218,110" fill="#38BDF8" />
            <text x="204" y="94" textAnchor="middle" className="fill-[#38BDF8] text-[11px] font-bold">Skala</text>
            <text x="204" y="124" textAnchor="middle" className="fill-[#CBD8F0] text-[10px]">1 : 500.000</text>

            <rect x="238" y="44" width="176" height="120" rx="10" fill="#0E2954" stroke="#34D399" strokeWidth="1.5" />
            <text x="326" y="72" textAnchor="middle" className="fill-[#6EE7B7] text-[12px] font-bold">Jarak Sebenarnya</text>
            <text x="326" y="102" textAnchor="middle" className="fill-white text-[14px] font-bold">4 × 500.000 cm</text>
            <text x="326" y="128" textAnchor="middle" className="fill-[#FBBF24] text-[15px] font-bold">= 20 km</text>
            <text x="20" y="196" className="fill-[#CBD8F0] text-[11px]">
              1 cm di peta mewakili 500.000 cm (5 km) di permukaan bumi sebenarnya.
            </text>
          </svg>
        );

      case 'angle_triangle':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi sudut garis sejajar dan segitiga">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Sudut Garis Sejajar & Bukti Jumlah Sudut Segitiga = 180°
            </text>
            <line x1="30" y1="68" x2="210" y2="68" stroke="#60A5FA" strokeWidth="2.2" />
            <line x1="30" y1="158" x2="210" y2="158" stroke="#60A5FA" strokeWidth="2.2" />
            <polygon points="120,68 72,158 178,158" fill="#1D4ED8" fillOpacity="0.35" stroke="#FBBF24" strokeWidth="2.2" />
            <text x="118" y="96" textAnchor="middle" className="fill-[#FDE68A] text-[11px] font-bold">c</text>
            <text x="90" y="148" className="fill-[#6EE7B7] text-[11px] font-bold">a</text>
            <text x="155" y="148" className="fill-[#FCA5A5] text-[11px] font-bold">b</text>
            <text x="84" y="62" className="fill-[#6EE7B7] text-[11px] font-bold">a (sehadap/berseberangan)</text>

            <rect x="236" y="54" width="180" height="114" rx="10" fill="#132D5E" stroke="#2D5194" />
            <text x="326" y="84" textAnchor="middle" className="fill-white text-[13px] font-bold">Sudut Berpelurus</text>
            <text x="326" y="112" textAnchor="middle" className="fill-[#FBBF24] text-[16px] font-bold">∠a + ∠b + ∠c = 180°</text>
            <text x="326" y="142" textAnchor="middle" className="fill-[#CBD8F0] text-[11px]">
              Sudut berseberangan dalam sama besar!
            </text>
            <text x="20" y="198" className="fill-[#CBD8F0] text-[11px]">
              Jika sudut segitiga digunting lalu disejajarkan di garis lurus, ketiganya pas membentuk 180°.
            </text>
          </svg>
        );

      case 'chart_pie':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi diagram batang dan diagram lingkaran">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Penyajian Data: Diagram Batang & Diagram Lingkaran (360°)
            </text>
            <line x1="40" y1="160" x2="195" y2="160" stroke="#60A5FA" strokeWidth="2" />
            <line x1="40" y1="54" x2="40" y2="160" stroke="#60A5FA" strokeWidth="2" />
            <rect x="56" y="78" width="28" height="82" rx="4" fill="#3B82F6" />
            <rect x="98" y="106" width="28" height="54" rx="4" fill="#10B981" />
            <rect x="140" y="126" width="28" height="34" rx="4" fill="#F59E0B" />
            <text x="70" y="72" textAnchor="middle" className="fill-white text-[10px] font-bold">50%</text>
            <text x="112" y="100" textAnchor="middle" className="fill-white text-[10px] font-bold">30%</text>
            <text x="154" y="120" textAnchor="middle" className="fill-white text-[10px] font-bold">20%</text>

            <circle cx="315" cy="108" r="56" fill="#3B82F6" stroke="#0B1936" strokeWidth="2" />
            <path d="M 315 108 L 315 52 A 56 56 0 0 1 368 125 Z" fill="#10B981" stroke="#0B1936" strokeWidth="2" />
            <path d="M 315 108 L 368 125 A 56 56 0 0 1 315 164 Z" fill="#F59E0B" stroke="#0B1936" strokeWidth="2" />
            <text x="285" y="114" textAnchor="middle" className="fill-white text-[11px] font-bold">180°</text>
            <text x="342" y="92" textAnchor="middle" className="fill-white text-[10px] font-bold">108°</text>
            <text x="335" y="142" textAnchor="middle" className="fill-[#071124] text-[10px] font-bold">72°</text>
            <text x="20" y="198" className="fill-[#CBD8F0] text-[11px]">
              Sudut Juring = (Frekuensi / Total Data) × 360° (contoh: 50% = 180°, 30% = 108°)
            </text>
          </svg>
        );

      case 'exponent_tree':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi pohon perkalian berulang eksponen">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Pohon Pangkat (2³ = 8) & Kebalikannya Bentuk Akar (√64 = 8)
            </text>
            <circle cx="115" cy="56" r="18" fill="#F59E0B" />
            <text x="115" y="61" textAnchor="middle" className="fill-[#071124] text-[13px] font-bold">2⁰=1</text>
            <line x1="115" y1="74" x2="72" y2="104" stroke="#60A5FA" strokeWidth="2" />
            <line x1="115" y1="74" x2="158" y2="104" stroke="#60A5FA" strokeWidth="2" />
            <circle cx="72" cy="112" r="15" fill="#2563EB" />
            <circle cx="158" cy="112" r="15" fill="#2563EB" />
            <text x="72" y="116" textAnchor="middle" className="fill-white text-[11px] font-bold">×2</text>
            <text x="158" y="116" textAnchor="middle" className="fill-white text-[11px] font-bold">×2</text>
            {[46, 98, 134, 186].map((cx) => (
              <circle key={cx} cx={cx} cy="160" r="13" fill="#059669" />
            ))}
            <text x="115" y="186" textAnchor="middle" className="fill-[#6EE7B7] text-[11px] font-bold">
              Tiap tingkat dikali 2 → 2ⁿ
            </text>

            <rect x="235" y="54" width="180" height="114" rx="10" fill="#132D5E" stroke="#2D5194" />
            <text x="325" y="84" textAnchor="middle" className="fill-[#FBBF24] text-[13px] font-bold">Notasi Ilmiah</text>
            <text x="325" y="112" textAnchor="middle" className="fill-white text-[15px] font-bold">300.000.000 m/s</text>
            <text x="325" y="140" textAnchor="middle" className="fill-[#38BDF8] text-[15px] font-bold">= 3 × 10⁸ m/s</text>
            <text x="20" y="206" className="fill-[#CBD8F0] text-[11px]">
              Pangkat menyederhanakan bilangan raksasa & sangat kecil (10⁻⁶ = 0,000001).
            </text>
          </svg>
        );

      case 'pattern_dots':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi pola bilangan titik">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Pola Konfigurasi Titik → Menemukan Rumus Suku ke-n (Uₙ)
            </text>
            {/* U1 = 1 */}
            <circle cx="52" cy="128" r="7" fill="#FBBF24" />
            <text x="52" y="160" textAnchor="middle" className="fill-white text-[11px] font-bold">U₁ = 1</text>

            {/* U2 = 3 */}
            <circle cx="130" cy="108" r="7" fill="#38BDF8" />
            <circle cx="118" cy="128" r="7" fill="#FBBF24" />
            <circle cx="142" cy="128" r="7" fill="#38BDF8" />
            <text x="130" y="160" textAnchor="middle" className="fill-white text-[11px] font-bold">U₂ = 3 (+2)</text>

            {/* U3 = 6 */}
            <circle cx="230" cy="88" r="7" fill="#34D399" />
            <circle cx="218" cy="108" r="7" fill="#38BDF8" />
            <circle cx="242" cy="108" r="7" fill="#34D399" />
            <circle cx="206" cy="128" r="7" fill="#FBBF24" />
            <circle cx="230" cy="128" r="7" fill="#38BDF8" />
            <circle cx="254" cy="128" r="7" fill="#34D399" />
            <text x="230" y="160" textAnchor="middle" className="fill-white text-[11px] font-bold">U₃ = 6 (+3)</text>

            <rect x="292" y="58" width="126" height="106" rx="10" fill="#132D5E" stroke="#2D5194" />
            <text x="355" y="88" textAnchor="middle" className="fill-[#FBBF24] text-[12px] font-bold">Pola Segitiga</text>
            <text x="355" y="118" textAnchor="middle" className="fill-white text-[14px] font-bold">Uₙ = ½ n(n+1)</text>
            <text x="355" y="144" textAnchor="middle" className="fill-[#93C5FD] text-[11px]">U₁₀ = 55 titik</text>
            <text x="20" y="198" className="fill-[#CBD8F0] text-[11px]">
              Dengan mengamati selisih antar gambar, kita bisa memprediksi suku ke-100 tanpa menggambar semuanya!
            </text>
          </svg>
        );

      case 'function_machine':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi mesin fungsi input dan output">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Mesin Fungsi: Setiap Input (Domain) Punya Tepat Satu Output (Range)
            </text>
            <rect x="30" y="66" width="88" height="84" rx="10" fill="#132D5E" stroke="#60A5FA" />
            <text x="74" y="92" textAnchor="middle" className="fill-[#93C5FD] text-[11px] font-bold">Input x</text>
            <text x="74" y="116" textAnchor="middle" className="fill-white text-[14px] font-bold">x = 4</text>
            <text x="74" y="136" textAnchor="middle" className="fill-[#CBD8F0] text-[10px]">(Domain)</text>

            <line x1="120" y1="108" x2="152" y2="108" stroke="#FBBF24" strokeWidth="3" />
            <polygon points="158,108 148,103 148,113" fill="#FBBF24" />

            <rect x="160" y="54" width="120" height="108" rx="12" fill="#1D4ED8" stroke="#93C5FD" strokeWidth="2" />
            <text x="220" y="88" textAnchor="middle" className="fill-[#FDE68A] text-[12px] font-bold">Aturan Fungsi</text>
            <text x="220" y="116" textAnchor="middle" className="fill-white text-[16px] font-bold">f(x) = 2x + 3</text>
            <text x="220" y="142" textAnchor="middle" className="fill-[#DBEAFE] text-[11px]">2(4) + 3</text>

            <line x1="282" y1="108" x2="314" y2="108" stroke="#34D399" strokeWidth="3" />
            <polygon points="320,108 310,103 310,113" fill="#34D399" />

            <rect x="322" y="66" width="88" height="84" rx="10" fill="#065F46" stroke="#34D399" />
            <text x="366" y="92" textAnchor="middle" className="fill-[#6EE7B7] text-[11px] font-bold">Output y</text>
            <text x="366" y="116" textAnchor="middle" className="fill-white text-[15px] font-bold">y = 11</text>
            <text x="366" y="136" textAnchor="middle" className="fill-[#D1FAE5] text-[10px]">(Range)</text>

            <text x="20" y="198" className="fill-[#CBD8F0] text-[11px]">
              Satu masukan x tidak boleh menghasilkan dua keluaran sekaligus agar fungsi selalu konsisten.
            </text>
          </svg>
        );

      case 'linear_slope':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi gradien garis lurus tangga naik dan mendatar">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Gradien Garis Lurus (m) = Perubahan Tegak (Δy) ÷ Mendatar (Δx)
            </text>
            <line x1="50" y1="168" x2="250" y2="168" stroke="#475569" strokeWidth="1.5" />
            <line x1="70" y1="45" x2="70" y2="180" stroke="#475569" strokeWidth="1.5" />
            <line x1="65" y1="162" x2="225" y2="62" stroke="#38BDF8" strokeWidth="3" />
            <line x1="97" y1="142" x2="193" y2="142" stroke="#FBBF24" strokeWidth="2.5" strokeDasharray="4 3" />
            <line x1="193" y1="142" x2="193" y2="82" stroke="#34D399" strokeWidth="2.5" strokeDasharray="4 3" />
            <circle cx="97" cy="142" r="4.5" fill="#FBBF24" />
            <circle cx="193" cy="82" r="4.5" fill="#34D399" />
            <text x="145" y="156" textAnchor="middle" className="fill-[#FBBF24] text-[11px] font-bold">Δx = 3</text>
            <text x="204" y="114" className="fill-[#34D399] text-[11px] font-bold">Δy = 6</text>

            <rect x="256" y="56" width="160" height="110" rx="10" fill="#132D5E" stroke="#2D5194" />
            <text x="336" y="84" textAnchor="middle" className="fill-[#93C5FD] text-[12px] font-bold">Kemiringan</text>
            <text x="336" y="114" textAnchor="middle" className="fill-white text-[16px] font-bold">m = Δy / Δx = 2</text>
            <text x="336" y="142" textAnchor="middle" className="fill-[#FDE68A] text-[11px]">y = mx + c</text>
            <text x="20" y="200" className="fill-[#CBD8F0] text-[11px]">
              Seperti kemiringan tangga atau jalan menanjak: makin besar m, garis makin curam ke atas.
            </text>
          </svg>
        );

      case 'spldv_intersection':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi perpotongan dua garis SPLDV">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              SPLDV: Titik Potong Dua Garis Adalah Solusi yang Memenuhi Keduanya
            </text>
            <line x1="45" y1="168" x2="235" y2="168" stroke="#475569" strokeWidth="1.5" />
            <line x1="60" y1="45" x2="60" y2="180" stroke="#475569" strokeWidth="1.5" />
            <line x1="70" y1="154" x2="220" y2="64" stroke="#38BDF8" strokeWidth="2.8" />
            <line x1="70" y1="68" x2="220" y2="152" stroke="#F87171" strokeWidth="2.8" />
            <circle cx="145" cy="109" r="7" fill="#FBBF24" stroke="#0B1936" strokeWidth="2" />
            <text x="155" y="102" className="fill-[#FBBF24] text-[12px] font-bold">Solusi (x, y)</text>

            <rect x="255" y="54" width="162" height="114" rx="10" fill="#132D5E" stroke="#2D5194" />
            <text x="336" y="82" textAnchor="middle" className="fill-[#38BDF8] text-[12px] font-bold">Garis 1: x + y = 7</text>
            <text x="336" y="104" textAnchor="middle" className="fill-[#FCA5A5] text-[12px] font-bold">Garis 2: x - y = 1</text>
            <line x1="278" y1="118" x2="394" y2="118" stroke="#2D5194" />
            <text x="336" y="142" textAnchor="middle" className="fill-[#FBBF24] text-[14px] font-bold">Titik Potong: (4, 3)</text>
            <text x="20" y="200" className="fill-[#CBD8F0] text-[11px]">
              Eliminasi & substitusi secara aljabar mencari koordinat perpotongan kedua persamaan secara tepat.
            </text>
          </svg>
        );

      case 'pythagoras_squares':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi visual pembuktian luas persegi Teorema Pythagoras">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Bukti Visual Pythagoras: Luas Persegi a² + Persegi b² = Persegi c²
            </text>
            {/* Square a (3x3 -> 45x45) */}
            <rect x="85" y="75" width="45" height="45" fill="#2563EB" fillOpacity="0.65" stroke="#60A5FA" strokeWidth="1.5" />
            <text x="107" y="102" textAnchor="middle" className="fill-white text-[12px] font-bold">a²=9</text>
            {/* Square b (4x4 -> 60x60) */}
            <rect x="130" y="120" width="60" height="60" fill="#059669" fillOpacity="0.65" stroke="#34D399" strokeWidth="1.5" />
            <text x="160" y="154" textAnchor="middle" className="fill-white text-[12px] font-bold">b²=16</text>
            {/* Right triangle */}
            <polygon points="130,75 130,120 190,120" fill="#FBBF24" fillOpacity="0.85" stroke="white" strokeWidth="1.5" />
            <rect x="130" y="110" width="10" height="10" fill="none" stroke="#0B1936" strokeWidth="1.5" />
            <text x="167" y="92" className="fill-[#FBBF24] text-[12px] font-bold">c = 5</text>

            <rect x="235" y="54" width="182" height="114" rx="10" fill="#132D5E" stroke="#2D5194" />
            <text x="326" y="84" textAnchor="middle" className="fill-white text-[14px] font-bold">a² + b² = c²</text>
            <text x="326" y="112" textAnchor="middle" className="fill-[#6EE7B7] text-[13px] font-bold">3² + 4² = 9 + 16 = 25</text>
            <text x="326" y="140" textAnchor="middle" className="fill-[#FBBF24] text-[14px] font-bold">c = √25 = 5</text>
            <text x="20" y="204" className="fill-[#CBD8F0] text-[11px]">
              Hanya berlaku pada segitiga siku-siku; sisi terpanjang c selalu di depan sudut 90°.
            </text>
          </svg>
        );

      case 'circle_sector':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi unsur lingkaran juring busur dan sudut pusat">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Lingkaran: Juring, Busur, Sudut Pusat (2α) & Sudut Keliling (α)
            </text>
            <circle cx="130" cy="116" r="64" fill="#132D5E" stroke="#60A5FA" strokeWidth="2.5" />
            <path d="M 130 116 L 194 116 A 64 64 0 0 0 130 52 Z" fill="#F59E0B" fillOpacity="0.45" stroke="#FBBF24" strokeWidth="2.5" />
            <circle cx="130" cy="116" r="4" fill="white" />
            <text x="148" y="102" className="fill-[#FDE68A] text-[11px] font-bold">90°</text>
            <text x="162" y="130" className="fill-white text-[11px] font-bold">r</text>
            <text x="180" y="72" className="fill-[#FBBF24] text-[11px] font-bold">Busur</text>

            <rect x="232" y="52" width="184" height="122" rx="10" fill="#132D5E" stroke="#2D5194" />
            <text x="324" y="78" textAnchor="middle" className="fill-[#FBBF24] text-[12px] font-bold">Aturan Bagian</text>
            <text x="324" y="104" textAnchor="middle" className="fill-white text-[12px]">Busur = (θ / 360°) × 2πr</text>
            <text x="324" y="128" textAnchor="middle" className="fill-white text-[12px]">Juring = (θ / 360°) × πr²</text>
            <text x="324" y="154" textAnchor="middle" className="fill-[#6EE7B7] text-[11px] font-bold">∠Pusat = 2 × ∠Keliling</text>
            <text x="20" y="202" className="fill-[#CBD8F0] text-[11px]">
              Seperti sepotong pizza: besar sudut pusat menentukan panjang pinggiran (busur) dan luas potongannya (juring).
            </text>
          </svg>
        );

      case 'prism_net':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi jaring-jaring bangun ruang sisi datar">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Dari Jaring-Jaring Datar Menjadi Bangun Ruang 3D (Luas & Volume)
            </text>
            {/* Unfolded net */}
            <rect x="85" y="48" width="40" height="40" fill="#2563EB" fillOpacity="0.6" stroke="#93C5FD" />
            <rect x="45" y="88" width="40" height="40" fill="#1D4ED8" fillOpacity="0.6" stroke="#93C5FD" />
            <rect x="85" y="88" width="40" height="40" fill="#3B82F6" fillOpacity="0.8" stroke="#FBBF24" strokeWidth="2" />
            <rect x="125" y="88" width="40" height="40" fill="#1D4ED8" fillOpacity="0.6" stroke="#93C5FD" />
            <rect x="165" y="88" width="40" height="40" fill="#1D4ED8" fillOpacity="0.6" stroke="#93C5FD" />
            <rect x="85" y="128" width="40" height="40" fill="#2563EB" fillOpacity="0.6" stroke="#93C5FD" />
            <text x="105" y="112" textAnchor="middle" className="fill-white text-[10px] font-bold">Alas</text>

            <path d="M 222 108 L 252 108" stroke="#FBBF24" strokeWidth="2.5" />
            <polygon points="258,108 248,103 248,113" fill="#FBBF24" />

            {/* 3D prism */}
            <polygon points="282,92 350,92 350,158 282,158" fill="#1D4ED8" fillOpacity="0.6" stroke="#60A5FA" strokeWidth="1.8" />
            <polygon points="282,92 312,66 380,66 350,92" fill="#38BDF8" fillOpacity="0.45" stroke="#93C5FD" strokeWidth="1.8" />
            <polygon points="350,92 380,66 380,132 350,158" fill="#059669" fillOpacity="0.55" stroke="#34D399" strokeWidth="1.8" />
            <text x="331" y="176" textAnchor="middle" className="fill-[#FDE68A] text-[12px] font-bold">
              V = Luas Alas × Tinggi
            </text>
            <text x="20" y="202" className="fill-[#CBD8F0] text-[11px]">
              Luas permukaan = jumlah seluruh sisi pada jaring-jaring; Volume = isi tumpukan alas setinggi t.
            </text>
          </svg>
        );

      case 'stat_boxplot':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi mean median modus dan jangkauan">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Pemusatan & Penyebaran Data Terurut (Mean, Median, Modus, Kuartil)
            </text>
            {[5, 6, 7, 7, 8, 9, 10].map((val, i) => {
              const x = 44 + i * 54;
              const isMed = i === 3;
              return (
                <g key={i}>
                  <rect
                    x={x}
                    y="76"
                    width="40"
                    height="40"
                    rx="8"
                    fill={isMed ? '#F59E0B' : val === 7 ? '#2563EB' : '#132D5E'}
                    stroke={isMed ? '#FDE68A' : '#60A5FA'}
                    strokeWidth="1.8"
                  />
                  <text
                    x={x + 20}
                    y="101"
                    textAnchor="middle"
                    className={`text-[15px] font-bold ${isMed ? 'fill-[#071124]' : 'fill-white'}`}
                  >
                    {val}
                  </text>
                </g>
              );
            })}
            <text x="226" y="64" textAnchor="middle" className="fill-[#FBBF24] text-[11px] font-bold">
              Median (Tengah = 7) & Modus (Paling Sering = 7)
            </text>
            <line x1="64" y1="138" x2="388" y2="138" stroke="#34D399" strokeWidth="2.2" />
            <line x1="64" y1="130" x2="64" y2="146" stroke="#34D399" strokeWidth="2.2" />
            <line x1="388" y1="130" x2="388" y2="146" stroke="#34D399" strokeWidth="2.2" />
            <text x="226" y="156" textAnchor="middle" className="fill-[#6EE7B7] text-[12px] font-bold">
              Jangkauan (Range) = Maks − Min = 10 − 5 = 5 · Mean = 52 ÷ 7 ≈ 7,43
            </text>
            <text x="20" y="198" className="fill-[#CBD8F0] text-[11px]">
              Selalu urutkan data dari terkecil ke terbesar sebelum menentukan median dan kuartil.
            </text>
          </svg>
        );

      case 'parabola_vertex':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi grafik fungsi kuadrat parabola">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Fungsi Kuadrat f(x) = ax² + bx + c: Sumbu Simetri, Akar & Titik Puncak
            </text>
            <line x1="40" y1="128" x2="245" y2="128" stroke="#64748B" strokeWidth="1.5" />
            <line x1="142" y1="44" x2="142" y2="180" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="4 3" />
            <path d="M 68 54 Q 142 238 216 54" fill="none" stroke="#38BDF8" strokeWidth="3" />
            <circle cx="96" cy="128" r="4.5" fill="#34D399" />
            <circle cx="188" cy="128" r="4.5" fill="#34D399" />
            <circle cx="142" cy="146" r="5" fill="#FBBF24" />
            <text x="86" y="144" className="fill-[#6EE7B7] text-[10px] font-bold">x₁</text>
            <text x="193" y="144" className="fill-[#6EE7B7] text-[10px] font-bold">x₂</text>
            <text x="142" y="166" textAnchor="middle" className="fill-[#FBBF24] text-[10px] font-bold">Puncak</text>

            <rect x="256" y="54" width="160" height="114" rx="10" fill="#132D5E" stroke="#2D5194" />
            <text x="336" y="82" textAnchor="middle" className="fill-white text-[12px] font-bold">a &gt; 0: Terbuka ke Atas</text>
            <text x="336" y="106" textAnchor="middle" className="fill-[#38BDF8] text-[12px] font-bold">xₚ = −b / (2a)</text>
            <text x="336" y="130" textAnchor="middle" className="fill-[#FBBF24] text-[12px] font-bold">D = b² − 4ac</text>
            <text x="336" y="152" textAnchor="middle" className="fill-[#CBD8F0] text-[10px]">D &gt; 0 memotong sumbu-x di 2 titik</text>
            <text x="20" y="202" className="fill-[#CBD8F0] text-[11px]">
              Lintasan bola basket & pancuran air mancur alami mengikuti bentuk kurva parabola simetris.
            </text>
          </svg>
        );

      case 'transform_grid':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi transformasi geometri pada bidang koordinat">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              4 Transformasi Geometri: Translasi, Refleksi, Rotasi & Dilatasi
            </text>
            <line x1="35" y1="115" x2="245" y2="115" stroke="#64748B" strokeWidth="1.5" />
            <line x1="140" y1="45" x2="140" y2="180" stroke="#64748B" strokeWidth="1.5" />
            {/* Original triangle in Q2 */}
            <polygon points="75,65 115,65 115,100" fill="#2563EB" fillOpacity="0.8" stroke="#93C5FD" strokeWidth="1.5" />
            <text x="95" y="58" textAnchor="middle" className="fill-white text-[10px] font-bold">Asli A</text>
            {/* Reflected across y-axis in Q1 */}
            <polygon points="205,65 165,65 165,100" fill="#F59E0B" fillOpacity="0.8" stroke="#FDE68A" strokeWidth="1.5" />
            <text x="185" y="58" textAnchor="middle" className="fill-[#FDE68A] text-[10px] font-bold">Refleksi A'</text>
            {/* Translated down in Q3 */}
            <polygon points="75,130 115,130 115,165" fill="#059669" fillOpacity="0.8" stroke="#34D399" strokeWidth="1.5" />
            <text x="95" y="177" textAnchor="middle" className="fill-[#6EE7B7] text-[10px] font-bold">Translasi A''</text>

            <rect x="260" y="50" width="160" height="122" rx="10" fill="#132D5E" stroke="#2D5194" />
            <text x="272" y="76" className="fill-[#93C5FD] text-[11px] font-bold">• Translasi: Geser +(a,b)</text>
            <text x="272" y="98" className="fill-[#FDE68A] text-[11px] font-bold">• Refleksi: Cermin sumbu</text>
            <text x="272" y="120" className="fill-[#6EE7B7] text-[11px] font-bold">• Rotasi: Putar sudut θ</text>
            <text x="272" y="142" className="fill-[#FCA5A5] text-[11px] font-bold">• Dilatasi: Ubah skala k</text>
            <text x="20" y="202" className="fill-[#CBD8F0] text-[11px]">
              Translasi, refleksi, & rotasi menjaga ukuran tetap sama; hanya dilatasi yang mengubah ukuran!
            </text>
          </svg>
        );

      case 'similar_triangles':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi dua segitiga sebangun">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Kesebangunan (~): Sudut Sama Besar & Sisi Bersesuaian Sebanding
            </text>
            <polygon points="45,155 105,155 105,110" fill="#2563EB" fillOpacity="0.7" stroke="#93C5FD" strokeWidth="2" />
            <text x="75" y="170" textAnchor="middle" className="fill-white text-[11px] font-bold">4 cm</text>
            <text x="112" y="136" className="fill-white text-[11px] font-bold">3 cm</text>

            <text x="152" y="132" textAnchor="middle" className="fill-[#FBBF24] text-[18px] font-bold">~</text>

            <polygon points="180,155 300,155 300,65" fill="#059669" fillOpacity="0.6" stroke="#34D399" strokeWidth="2" />
            <text x="240" y="172" textAnchor="middle" className="fill-[#6EE7B7] text-[12px] font-bold">8 cm (2×)</text>
            <text x="308" y="114" className="fill-[#6EE7B7] text-[12px] font-bold">6 cm (2×)</text>

            <text x="342" y="102" className="fill-[#FDE68A] text-[12px] font-bold">Skala 1 : 2</text>
            <text x="342" y="122" className="fill-[#CBD8F0] text-[11px]">3/6 = 4/8 = 5/10</text>
            <text x="20" y="202" className="fill-[#CBD8F0] text-[11px]">
              Kongruen (≅) artinya bentuk & ukuran sama persis; Sebangun (~) bentuk sama tapi ukuran bisa diperbesar.
            </text>
          </svg>
        );

      case 'cylinder_cone_sphere':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi perbandingan volume tabung kerucut dan bola">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Hubungan Ajaib Volume (Jari-jari r & Tinggi t = 2r): Kerucut : Bola : Tabung = 1 : 2 : 3
            </text>
            {/* Cone */}
            <polygon points="75,64 42,146 108,146" fill="#F59E0B" fillOpacity="0.65" stroke="#FBBF24" strokeWidth="2" />
            <ellipse cx="75" cy="146" rx="33" ry="9" fill="#D97706" stroke="#FBBF24" strokeWidth="1.5" />
            <text x="75" y="172" textAnchor="middle" className="fill-[#FDE68A] text-[11px] font-bold">Kerucut = ⅓πr²t</text>

            {/* Sphere */}
            <circle cx="215" cy="105" r="41" fill="#059669" fillOpacity="0.65" stroke="#34D399" strokeWidth="2" />
            <ellipse cx="215" cy="105" rx="41" ry="12" fill="none" stroke="#6EE7B7" strokeDasharray="3 3" />
            <text x="215" y="172" textAnchor="middle" className="fill-[#6EE7B7] text-[11px] font-bold">Bola = ⁴⁄₃πr³</text>

            {/* Cylinder */}
            <rect x="318" y="64" width="66" height="82" fill="#2563EB" fillOpacity="0.6" stroke="#60A5FA" strokeWidth="2" />
            <ellipse cx="351" cy="64" rx="33" ry="9" fill="#3B82F6" stroke="#93C5FD" strokeWidth="1.5" />
            <ellipse cx="351" cy="146" rx="33" ry="9" fill="#1D4ED8" stroke="#60A5FA" strokeWidth="1.5" />
            <text x="351" y="172" textAnchor="middle" className="fill-[#93C5FD] text-[11px] font-bold">Tabung = πr²t</text>

            <text x="20" y="202" className="fill-[#CBD8F0] text-[11px]">
              Mengisi penuh 1 tabung berjari-jari sama membutuhkan tepat 3 kali tuangan air dari kerucut!
            </text>
          </svg>
        );

      case 'dice_sample':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi ruang sampel dadu dan peluang">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Ruang Sampel S = &#123;1, 2, 3, 4, 5, 6&#125; & Peluang Teoretis P(A) = n(A)/n(S)
            </text>
            {[1, 2, 3, 4, 5, 6].map((n, i) => {
              const x = 28 + i * 64;
              const isEven = n % 2 === 0;
              return (
                <g key={n}>
                  <rect
                    x={x}
                    y="62"
                    width="52"
                    height="52"
                    rx="10"
                    fill={isEven ? '#059669' : '#132D5E'}
                    stroke={isEven ? '#34D399' : '#60A5FA'}
                    strokeWidth="2"
                  />
                  <text x={x + 26} y="95" textAnchor="middle" className="fill-white text-[20px] font-bold">
                    {n}
                  </text>
                  <text x={x + 26} y="132" textAnchor="middle" className="fill-[#CBD8F0] text-[10px]">
                    {isEven ? 'Genap ✓' : 'Ganjil'}
                  </text>
                </g>
              );
            })}
            <rect x="28" y="146" width="376" height="36" rx="8" fill="#132D5E" stroke="#2D5194" />
            <text x="216" y="169" textAnchor="middle" className="fill-[#FBBF24] text-[13px] font-bold">
              P(Genap) = n(2,4,6) / n(S) = 3 / 6 = 1 / 2 = 0,5 (50%)
            </text>
            <text x="20" y="204" className="fill-[#CBD8F0] text-[11px]">
              Nilai peluang selalu berada antara 0 (mustahil terjadi) sampai 1 (pasti terjadi).
            </text>
          </svg>
        );

      case 'caliper_measurement':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi pembacaan skala utama dan skala nonius jangka sorong">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Pengukuran Presisi Jangka Sorong (Ketelitian 0,01 cm)
            </text>
            <rect x="35" y="54" width="370" height="44" rx="4" fill="#1E3A6E" stroke="#60A5FA" />
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((tick) => (
              <g key={tick}>
                <line x1={65 + tick * 28} y1="98" x2={65 + tick * 28} y2={tick % 5 === 0 ? 74 : 84} stroke="white" strokeWidth="1.5" />
                {tick % 5 === 0 && (
                  <text x={65 + tick * 28} y="70" textAnchor="middle" className="fill-white text-[11px] font-bold">
                    {2 + tick / 10} cm
                  </text>
                )}
              </g>
            ))}
            <rect x="132" y="102" width="180" height="36" rx="4" fill="#065F46" stroke="#34D399" />
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <g key={n}>
                <line x1={150 + n * 24} y1="102" x2={150 + n * 24} y2="118" stroke={n === 3 ? '#FBBF24' : 'white'} strokeWidth={n === 3 ? 2.5 : 1.3} />
                <text x={150 + n * 24} y="132" textAnchor="middle" className={n === 3 ? 'fill-[#FBBF24] text-[10px] font-bold' : 'fill-white text-[10px]'}>
                  {n}
                </text>
              </g>
            ))}
            <text x="148" y="156" className="fill-[#93C5FD] text-[11px] font-bold">SU = 2,3 cm</text>
            <text x="235" y="156" className="fill-[#FBBF24] text-[11px] font-bold">SN berimpit di 3 → 0,03 cm</text>
            <text x="220" y="182" textAnchor="middle" className="fill-white text-[14px] font-bold">
              Hasil = 2,3 cm + 0,03 cm = 2,33 cm
            </text>
            <text x="20" y="206" className="fill-[#CBD8F0] text-[11px]">
              1) Baca Skala Utama sebelum angka 0 nonius · 2) Cari garis Skala Nonius yang lurus berimpit.
            </text>
          </svg>
        );

      case 'density_float':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi partikel zat dan benda terapung melayang tenggelam">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Massa Jenis ρ = m / V Menentukan Benda Terapung, Melayang, atau Tenggelam
            </text>
            <rect x="35" y="48" width="168" height="128" rx="8" fill="#0E2954" stroke="#38BDF8" strokeWidth="2" />
            <rect x="37" y="74" width="164" height="100" fill="#0284C7" fillOpacity="0.4" />
            {/* Floating */}
            <rect x="52" y="64" width="32" height="24" rx="4" fill="#FBBF24" />
            <text x="68" y="58" textAnchor="middle" className="fill-[#FDE68A] text-[9px] font-bold">ρ &lt; ρ air</text>
            {/* Suspended */}
            <rect x="104" y="106" width="30" height="24" rx="4" fill="#34D399" />
            <text x="119" y="101" textAnchor="middle" className="fill-[#6EE7B7] text-[9px] font-bold">ρ = ρ air</text>
            {/* Sunk */}
            <rect x="152" y="148" width="34" height="24" rx="4" fill="#F87171" />
            <text x="169" y="143" textAnchor="middle" className="fill-[#FCA5A5] text-[9px] font-bold">ρ &gt; ρ air</text>

            <rect x="225" y="52" width="190" height="120" rx="10" fill="#132D5E" stroke="#2D5194" />
            <text x="320" y="80" textAnchor="middle" className="fill-white text-[13px] font-bold">Kerapatan Partikel (ρ)</text>
            <text x="242" y="106" className="fill-[#FDE68A] text-[11px]">• Terapung: es (0,9 g/cm³)</text>
            <text x="242" y="128" className="fill-[#6EE7B7] text-[11px]">• Melayang: selam seimbang</text>
            <text x="242" y="150" className="fill-[#FCA5A5] text-[11px]">• Tenggelam: besi (7,9 g/cm³)</text>
            <text x="20" y="202" className="fill-[#CBD8F0] text-[11px]">
              Air memiliki ρ = 1 g/cm³ (1.000 kg/m³). Kapal besi mengapung karena lambungnya berongga udara!
            </text>
          </svg>
        );

      case 'thermometer_expansion':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi perbandingan 4 skala termometer dan grafik kalor">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Perbandingan 4 Skala Termometer (Titik Beku Air → Titik Didih Air)
            </text>
            {[
              { name: '°C', low: '0', high: '100', ratio: '5', x: 52, col: '#38BDF8' },
              { name: '°R', low: '0', high: '80', ratio: '4', x: 112, col: '#34D399' },
              { name: '°F', low: '32', high: '212', ratio: '9', x: 172, col: '#FBBF24' },
              { name: 'K', low: '273', high: '373', ratio: '5', x: 232, col: '#F87171' },
            ].map((t) => (
              <g key={t.name}>
                <text x={t.x + 14} y="56" textAnchor="middle" className="fill-white text-[13px] font-bold">{t.name}</text>
                <text x={t.x + 14} y="74" textAnchor="middle" className="fill-[#FDE68A] text-[10px] font-bold">{t.high}</text>
                <rect x={t.x + 6} y="80" width="16" height="72" rx="8" fill="#132D5E" stroke="#60A5FA" />
                <rect x={t.x + 9} y="102" width="10" height="46" rx="5" fill={t.col} />
                <text x={t.x + 14} y="168" textAnchor="middle" className="fill-[#93C5FD] text-[10px] font-bold">{t.low}</text>
              </g>
            ))}
            <rect x="280" y="54" width="140" height="118" rx="10" fill="#132D5E" stroke="#2D5194" />
            <text x="350" y="82" textAnchor="middle" className="fill-[#FBBF24] text-[12px] font-bold">Rasio Rentang</text>
            <text x="350" y="108" textAnchor="middle" className="fill-white text-[13px] font-bold">C : R : (F−32) =</text>
            <text x="350" y="130" textAnchor="middle" className="fill-[#38BDF8] text-[15px] font-bold">5 : 4 : 9</text>
            <text x="350" y="156" textAnchor="middle" className="fill-[#FCA5A5] text-[11px] font-bold">K = °C + 273</text>
            <text x="20" y="202" className="fill-[#CBD8F0] text-[11px]">
              Kalor Q = m·c·ΔT menaikkan suhu; kalor Q = m·L mengubah wujud (mencair/menguap) pada suhu tetap.
            </text>
          </svg>
        );

      case 'newton_forces':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi diagram gaya balok dan Hukum II Newton">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Resultan Gaya (ΣF) & Hukum II Newton: Percepatan a = ΣF / m
            </text>
            <line x1="28" y1="146" x2="255" y2="146" stroke="#64748B" strokeWidth="2.5" />
            <rect x="108" y="92" width="70" height="52" rx="6" fill="#2563EB" stroke="#93C5FD" strokeWidth="2" />
            <text x="143" y="123" textAnchor="middle" className="fill-white text-[13px] font-bold">m = 4 kg</text>
            {/* Right force */}
            <line x1="178" y1="118" x2="244" y2="118" stroke="#34D399" strokeWidth="3.5" />
            <polygon points="252,118 240,112 240,124" fill="#34D399" />
            <text x="215" y="106" textAnchor="middle" className="fill-[#6EE7B7] text-[11px] font-bold">F₁ = 20 N</text>
            {/* Left friction */}
            <line x1="108" y1="118" x2="54" y2="118" stroke="#F87171" strokeWidth="3.5" />
            <polygon points="46,118 58,112 58,124" fill="#F87171" />
            <text x="76" y="106" textAnchor="middle" className="fill-[#FCA5A5] text-[11px] font-bold">f = 4 N</text>

            <rect x="268" y="54" width="150" height="114" rx="10" fill="#132D5E" stroke="#2D5194" />
            <text x="343" y="84" textAnchor="middle" className="fill-[#FBBF24] text-[12px] font-bold">Hukum II Newton</text>
            <text x="343" y="110" textAnchor="middle" className="fill-white text-[13px] font-bold">ΣF = 20 − 4 = 16 N</text>
            <text x="343" y="138" textAnchor="middle" className="fill-[#38BDF8] text-[14px] font-bold">a = 16 / 4 = 4 m/s²</text>
            <text x="20" y="200" className="fill-[#CBD8F0] text-[11px]">
              Gaya searah dijumlahkan, gaya berlawanan dikurangkan untuk menentukan arah gerak benda.
            </text>
          </svg>
        );

      case 'solar_orbit':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi orbit planet mengelilingi Matahari dan gaya gravitasi">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Gaya Gravitasi Menjaga Planet Tetap Mengorbit Matahari
            </text>
            <ellipse cx="160" cy="116" rx="116" ry="56" fill="none" stroke="#38BDF8" strokeWidth="1.8" strokeDasharray="5 4" />
            <circle cx="132" cy="116" r="22" fill="#F59E0B" />
            <text x="132" y="120" textAnchor="middle" className="fill-[#071124] text-[10px] font-bold">Matahari</text>
            <circle cx="268" cy="100" r="12" fill="#2563EB" stroke="#93C5FD" strokeWidth="1.5" />
            <text x="268" y="82" textAnchor="middle" className="fill-white text-[10px] font-bold">Bumi</text>
            <line x1="256" y1="102" x2="176" y2="112" stroke="#FBBF24" strokeWidth="2" />
            <polygon points="170,113 180,107 182,116" fill="#FBBF24" />
            <text x="218" y="124" textAnchor="middle" className="fill-[#FDE68A] text-[10px] font-bold">Gravitasi</text>

            <rect x="296" y="54" width="124" height="114" rx="10" fill="#132D5E" stroke="#2D5194" />
            <text x="358" y="80" textAnchor="middle" className="fill-[#FBBF24] text-[11px] font-bold">Gerak Bumi</text>
            <text x="308" y="106" className="fill-white text-[10px]">• Rotasi: 24 jam</text>
            <text x="308" y="124" className="fill-[#93C5FD] text-[10px]">  → siang & malam</text>
            <text x="308" y="144" className="fill-white text-[10px]">• Revolusi: 365 hari</text>
            <text x="308" y="162" className="fill-[#6EE7B7] text-[10px]">  → gerak semu & musim</text>
            <text x="20" y="202" className="fill-[#CBD8F0] text-[11px]">
              Kemiringan sumbu Bumi 23,5° selama revolusi menyebabkan pergantian musim di belahan utara-selatan.
            </text>
          </svg>
        );

      case 'lever_inclined':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi tuas pengungkit dan keuntungan mekanis">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Pesawat Sederhana Tuas: Makin Panjang Lengan Kuasa, Beban Makin Ringan
            </text>
            <polygon points="116,144 98,174 134,174" fill="#F59E0B" />
            <text x="116" y="188" textAnchor="middle" className="fill-[#FDE68A] text-[10px] font-bold">Titik Tumpu</text>
            <line x1="48" y1="158" x2="262" y2="120" stroke="#93C5FD" strokeWidth="5" strokeLinecap="round" />
            <rect x="40" y="124" width="38" height="32" rx="4" fill="#F87171" />
            <text x="59" y="144" textAnchor="middle" className="fill-white text-[11px] font-bold">w=300N</text>
            <line x1="254" y1="74" x2="254" y2="116" stroke="#34D399" strokeWidth="3" />
            <polygon points="254,122 248,112 260,112" fill="#34D399" />
            <text x="254" y="66" textAnchor="middle" className="fill-[#6EE7B7] text-[11px] font-bold">Kuasa F = 100 N</text>

            <rect x="288" y="54" width="132" height="114" rx="10" fill="#132D5E" stroke="#2D5194" />
            <text x="354" y="82" textAnchor="middle" className="fill-[#FBBF24] text-[12px] font-bold">Syarat Setimbang</text>
            <text x="354" y="110" textAnchor="middle" className="fill-white text-[13px] font-bold">w · l_b = F · l_k</text>
            <text x="354" y="138" textAnchor="middle" className="fill-[#38BDF8] text-[12px] font-bold">KM = l_k / l_b = 3</text>
            <text x="20" y="206" className="fill-[#CBD8F0] text-[11px]">
              Dengan lengan kuasa 3× lebih panjang dari lengan beban, gaya yang dibutuhkan hanya 1/3 berat benda!
            </text>
          </svg>
        );

      case 'human_joint_lever':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi kerja lengan manusia sebagai pengungkit jenis ketiga">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Biomekanika Gerak Tubuh: Sendi Siku Bekerja Seperti Tuas Jenis III
            </text>
            {/* Upper arm + forearm */}
            <line x1="78" y1="60" x2="78" y2="146" stroke="#60A5FA" strokeWidth="14" strokeLinecap="round" />
            <line x1="78" y1="146" x2="218" y2="146" stroke="#60A5FA" strokeWidth="12" strokeLinecap="round" />
            {/* Joint fulcrum */}
            <circle cx="78" cy="146" r="10" fill="#F59E0B" />
            <text x="78" y="172" textAnchor="middle" className="fill-[#FDE68A] text-[10px] font-bold">Tumpu (Siku)</text>
            {/* Muscle force */}
            <line x1="118" y1="140" x2="118" y2="92" stroke="#34D399" strokeWidth="3" />
            <polygon points="118,84 112,95 124,95" fill="#34D399" />
            <text x="128" y="108" className="fill-[#6EE7B7] text-[10px] font-bold">Kuasa Otot (F)</text>
            {/* Hand load */}
            <circle cx="222" cy="146" r="14" fill="#F87171" />
            <text x="222" y="150" textAnchor="middle" className="fill-white text-[10px] font-bold">w</text>
            <text x="222" y="174" textAnchor="middle" className="fill-[#FCA5A5] text-[10px] font-bold">Beban</text>

            <rect x="262" y="54" width="156" height="114" rx="10" fill="#132D5E" stroke="#2D5194" />
            <text x="340" y="82" textAnchor="middle" className="fill-white text-[12px] font-bold">Keseimbangan Otot</text>
            <text x="340" y="108" textAnchor="middle" className="fill-[#FBBF24] text-[11px]">Kuasa di antara tumpu</text>
            <text x="340" y="126" textAnchor="middle" className="fill-[#FBBF24] text-[11px]">dan beban (Jenis III)</text>
            <text x="340" y="152" textAnchor="middle" className="fill-[#93C5FD] text-[10px]">Gerak cepat & jangkauan luas</text>
            <text x="20" y="204" className="fill-[#CBD8F0] text-[11px]">
              Hukum tuas dan Hukum III Newton (aksi-reaksi) juga bekerja saat otot dan tulang tubuh bergerak.
            </text>
          </svg>
        );

      case 'transverse_wave':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi gelombang transversal amplitudo dan panjang gelombang">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Gelombang Transversal: 1 Gelombang (λ) = 1 Bukit + 1 Lembah
            </text>
            <line x1="28" y1="116" x2="292" y2="116" stroke="#64748B" strokeWidth="1.5" strokeDasharray="4 3" />
            <path d="M 35 116 Q 68 50 101 116 T 167 116 T 233 116 T 290 116" fill="none" stroke="#38BDF8" strokeWidth="3.2" />
            {/* Amplitude */}
            <line x1="68" y1="116" x2="68" y2="83" stroke="#FBBF24" strokeWidth="2.2" />
            <text x="74" y="104" className="fill-[#FBBF24] text-[11px] font-bold">A</text>
            {/* Wavelength */}
            <line x1="68" y1="68" x2="200" y2="68" stroke="#34D399" strokeWidth="2.2" />
            <line x1="68" y1="62" x2="68" y2="74" stroke="#34D399" strokeWidth="2" />
            <line x1="200" y1="62" x2="200" y2="74" stroke="#34D399" strokeWidth="2" />
            <text x="134" y="60" textAnchor="middle" className="fill-[#6EE7B7] text-[12px] font-bold">1 λ (panjang gelombang)</text>

            <rect x="302" y="54" width="118" height="114" rx="10" fill="#132D5E" stroke="#2D5194" />
            <text x="361" y="82" textAnchor="middle" className="fill-[#FBBF24] text-[12px] font-bold">Cepat Rambat</text>
            <text x="361" y="110" textAnchor="middle" className="fill-white text-[14px] font-bold">v = λ · f = λ / T</text>
            <text x="361" y="140" textAnchor="middle" className="fill-[#93C5FD] text-[11px]">f = n / t (Hz)</text>
            <text x="20" y="200" className="fill-[#CBD8F0] text-[11px]">
              Frekuensi (f) = jumlah getaran tiap detik; Amplitudo (A) menentukan kuat lemahnya bunyi/energi.
            </text>
          </svg>
        );

      case 'optics_ray':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi pembentukan bayangan pada lensa cembung">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Pembentukan Bayangan Lensa Cembung (+) & Rumus Fokus 1/f = 1/s + 1/s'
            </text>
            <line x1="24" y1="120" x2="416" y2="120" stroke="#64748B" strokeWidth="1.5" />
            <ellipse cx="215" cy="120" rx="12" ry="58" fill="#38BDF8" fillOpacity="0.35" stroke="#38BDF8" strokeWidth="2" />
            {/* Focal points */}
            <circle cx="155" cy="120" r="3.5" fill="#FBBF24" />
            <circle cx="275" cy="120" r="3.5" fill="#FBBF24" />
            <text x="155" y="136" textAnchor="middle" className="fill-[#FBBF24] text-[10px] font-bold">F</text>
            <text x="275" y="136" textAnchor="middle" className="fill-[#FBBF24] text-[10px] font-bold">F'</text>
            {/* Object arrow */}
            <line x1="92" y1="120" x2="92" y2="82" stroke="#34D399" strokeWidth="3" />
            <polygon points="92,75 87,84 97,84" fill="#34D399" />
            <text x="92" y="68" textAnchor="middle" className="fill-[#6EE7B7] text-[10px] font-bold">Benda (s)</text>
            {/* Principal rays */}
            <polyline points="92,78 215,78 338,162" fill="none" stroke="#FBBF24" strokeWidth="1.8" />
            <line x1="92" y1="78" x2="338" y2="162" stroke="#93C5FD" strokeWidth="1.8" />
            {/* Inverted real image */}
            <line x1="338" y1="120" x2="338" y2="156" stroke="#F87171" strokeWidth="3" />
            <polygon points="338,164 333,154 343,154" fill="#F87171" />
            <text x="348" y="176" className="fill-[#FCA5A5] text-[10px] font-bold">Bayangan Nyata Terbalik (s')</text>
            <text x="20" y="204" className="fill-[#CBD8F0] text-[11px]">
              Prinsip lensa cembung dipakai pada mata manusia, kamera, lup (kaca pembesar), dan mikroskop.
            </text>
          </svg>
        );

      case 'hydraulic_pascal':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi dongkrak hidrolik Hukum Pascal">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Hukum Pascal pada Dongkrak Hidrolik: P₁ = P₂ → F₁ / A₁ = F₂ / A₂
            </text>
            {/* U-pipe fluid */}
            <path d="M 60 88 L 60 154 L 228 154 L 228 88 L 172 88 L 172 132 L 94 132 L 94 88 Z" fill="#0284C7" fillOpacity="0.6" stroke="#38BDF8" strokeWidth="2" />
            <rect x="60" y="76" width="34" height="12" fill="#FBBF24" />
            <rect x="172" y="76" width="56" height="12" fill="#34D399" />
            <line x1="77" y1="48" x2="77" y2="72" stroke="#FBBF24" strokeWidth="2.5" />
            <polygon points="77,77 72,68 82,68" fill="#FBBF24" />
            <text x="77" y="42" textAnchor="middle" className="fill-[#FDE68A] text-[11px] font-bold">F₁ kecil (A₁)</text>

            <line x1="200" y1="74" x2="200" y2="48" stroke="#34D399" strokeWidth="3.5" />
            <polygon points="200,42 194,52 206,52" fill="#34D399" />
            <text x="200" y="38" textAnchor="middle" className="fill-[#6EE7B7] text-[11px] font-bold">F₂ besar (A₂)</text>

            <rect x="260" y="54" width="158" height="114" rx="10" fill="#132D5E" stroke="#2D5194" />
            <text x="339" y="84" textAnchor="middle" className="fill-white text-[13px] font-bold">Tekanan Merata</text>
            <text x="339" y="110" textAnchor="middle" className="fill-[#FBBF24] text-[13px] font-bold">Jika A₂ = 20 × A₁</text>
            <text x="339" y="138" textAnchor="middle" className="fill-[#6EE7B7] text-[13px] font-bold">Maka F₂ = 20 × F₁</text>
            <text x="20" y="202" className="fill-[#CBD8F0] text-[11px]">
              Tekanan pada zat cair dalam ruang tertutup diteruskan sama besar ke segala arah (rem & dongkrak hidrolik).
            </text>
          </svg>
        );

      case 'coulomb_charges':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi interaksi muatan listrik dan gaya Coulomb">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Listrik Statis: Muatan Berlawanan Tarik-Menarik (Hukum Coulomb)
            </text>
            <circle cx="88" cy="108" r="24" fill="#DC2626" stroke="#FCA5A5" strokeWidth="2" />
            <text x="88" y="115" textAnchor="middle" className="fill-white text-[20px] font-bold">+q₁</text>

            <circle cx="218" cy="108" r="24" fill="#2563EB" stroke="#93C5FD" strokeWidth="2" />
            <text x="218" y="115" textAnchor="middle" className="fill-white text-[20px] font-bold">−q₂</text>

            <line x1="116" y1="108" x2="146" y2="108" stroke="#FBBF24" strokeWidth="2.8" />
            <polygon points="150,108 142,103 142,113" fill="#FBBF24" />
            <line x1="190" y1="108" x2="160" y2="108" stroke="#FBBF24" strokeWidth="2.8" />
            <polygon points="156,108 164,103 164,113" fill="#FBBF24" />
            <text x="153" y="152" textAnchor="middle" className="fill-[#FDE68A] text-[11px] font-bold">Jarak r</text>

            <rect x="266" y="54" width="152" height="114" rx="10" fill="#132D5E" stroke="#2D5194" />
            <text x="342" y="82" textAnchor="middle" className="fill-[#FBBF24] text-[12px] font-bold">Hukum Coulomb</text>
            <text x="342" y="110" textAnchor="middle" className="fill-white text-[13px] font-bold">F = k · q₁·q₂ / r²</text>
            <text x="342" y="140" textAnchor="middle" className="fill-[#93C5FD] text-[11px]">r menjadi 2× → F jadi ¼×</text>
            <text x="20" y="202" className="fill-[#CBD8F0] text-[11px]">
              Penggaris plastik digosok wol bermuatan negatif lalu dapat menarik potongan kertas kecil yang ringan.
            </text>
          </svg>
        );

      case 'ohm_circuit':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi rangkaian listrik tertutup Hukum Ohm">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Listrik Dinamis: Tegangan (V), Arus (I) & Hambatan (R) dalam Rangkaian Tertutup
            </text>
            <rect x="64" y="64" width="174" height="96" rx="10" fill="none" stroke="#38BDF8" strokeWidth="2.8" />
            {/* Battery on left */}
            <rect x="44" y="96" width="40" height="32" rx="6" fill="#0B1936" />
            <line x1="50" y1="106" x2="78" y2="106" stroke="#FBBF24" strokeWidth="3.5" />
            <line x1="56" y1="118" x2="72" y2="118" stroke="#F87171" strokeWidth="3.5" />
            <text x="24" y="116" className="fill-[#FDE68A] text-[11px] font-bold">12V</text>
            {/* Resistor on top */}
            <rect x="118" y="50" width="66" height="28" rx="6" fill="#059669" stroke="#34D399" strokeWidth="1.8" />
            <text x="151" y="68" textAnchor="middle" className="fill-white text-[11px] font-bold">R = 4 Ω</text>
            {/* Current arrow */}
            <polygon points="158,160 144,154 144,166" fill="#FBBF24" />
            <text x="151" y="178" textAnchor="middle" className="fill-[#FBBF24] text-[11px] font-bold">Arus I = 3 A</text>

            <rect x="262" y="54" width="156" height="114" rx="10" fill="#132D5E" stroke="#2D5194" />
            <text x="340" y="82" textAnchor="middle" className="fill-[#FBBF24] text-[12px] font-bold">Hukum Ohm</text>
            <text x="340" y="110" textAnchor="middle" className="fill-white text-[15px] font-bold">V = I · R</text>
            <text x="340" y="138" textAnchor="middle" className="fill-[#6EE7B7] text-[12px] font-bold">Daya P = V · I = 36 W</text>
            <text x="20" y="204" className="fill-[#CBD8F0] text-[11px]">
              Lampu rumah dipasang paralel agar jika satu mati yang lain tetap menyala dengan tegangan sama (220 V).
            </text>
          </svg>
        );

      case 'magnet_transformer':
        return (
          <svg viewBox="0 0 440 220" className="w-full h-auto" role="img" aria-label="Ilustrasi transformator dan induksi elektromagnetik">
            <rect x="0" y="0" width="440" height="220" rx="14" className="fill-[#0B1936]" />
            <text x="20" y="26" className="fill-[#93C5FD] text-[11px] font-semibold">
              Induksi Elektromagnetik & Transformator: Nₚ / Nₛ = Vₚ / Vₛ
            </text>
            {/* Iron core */}
            <rect x="92" y="64" width="136" height="96" rx="8" fill="none" stroke="#94A3B8" strokeWidth="14" />
            {/* Primary coil */}
            {[78, 92, 106, 120, 134, 148].map((y) => (
              <line key={y} x1="78" y1={y} x2="106" y2={y} stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round" />
            ))}
            <text x="52" y="116" textAnchor="middle" className="fill-[#FDE68A] text-[11px] font-bold">Nₚ</text>
            {/* Secondary coil */}
            {[86, 112, 138].map((y) => (
              <line key={y} x1="214" y1={y} x2="242" y2={y} stroke="#34D399" strokeWidth="3.5" strokeLinecap="round" />
            ))}
            <text x="256" y="116" className="fill-[#6EE7B7] text-[11px] font-bold">Nₛ</text>

            <rect x="278" y="54" width="140" height="114" rx="10" fill="#132D5E" stroke="#2D5194" />
            <text x="348" y="82" textAnchor="middle" className="fill-[#FBBF24] text-[12px] font-bold">Trafo Step-Down</text>
            <text x="348" y="108" textAnchor="middle" className="fill-white text-[13px] font-bold">Nₚ &gt; Nₛ → Vₛ &lt; Vₚ</text>
            <text x="348" y="138" textAnchor="middle" className="fill-[#93C5FD] text-[11px]">220 V → Charger 5 V</text>
            <text x="20" y="202" className="fill-[#CBD8F0] text-[11px]">
              Perubahan medan magnet pada kumparan menghasilkan arus listrik induksi (Faraday) pada generator & trafo.
            </text>
          </svg>
        );
    }
  };

  return (
    <div className="w-full rounded-xl overflow-hidden border border-[#1E3A6E]">
      {renderDiagram()}
    </div>
  );
};
