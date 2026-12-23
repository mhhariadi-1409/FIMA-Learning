import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  ChevronLeft,
  ChevronRight,
  Compass,
  Grid2X2,
  Pause,
  Play,
  Sparkles,
  X,
} from 'lucide-react';

export interface ScientistProfile {
  id: string;
  name: string;
  era: string;
  field: 'matematika' | 'fisika';
  isMuslimScholar?: boolean;
  roleTitle: string;
  photoUrl: string;
  discovery: string;
  everydayUse: string;
  inspiration: string;
  source: string;
  relatedTopicId: string;
  relatedTopicLabel: string;
}

const SCIENTIST_PROFILES: ScientistProfile[] = [
  {
    id: 'alkhawarizmi',
    name: 'Muhammad ibn Musa al-Khwarizmi',
    era: '± 780–850 M',
    field: 'matematika',
    isMuslimScholar: true,
    roleTitle: 'Ilmuwan Muslim · Bapak Aljabar & Algoritma',
    photoUrl: '/assets/scientists/alkhawarizmi.jpg',
    discovery:
      'Menyusun kitab Al-Jabr wal-Muqabalah di Baitul Hikmah Baghdad yang merumuskan metode sistematis menyelesaikan persamaan linear serta kuadrat, sekaligus mempopulerkan angka desimal Hindu-Arab.',
    everydayUse:
      'Menjadi pondasi algoritma pemrograman komputer, mesin pencari internet, kalkulator, navigasi GPS, serta sistem hitungan keuangan dan dagang modern.',
    inspiration:
      'Dari namanya lahir istilah "Algoritma": langkah logis dan terstruktur mampu menyederhanakan persoalan tersulit sekalipun.',
    source: 'MacTutor History of Mathematics Archive & Encyclopaedia Britannica',
    relatedTopicId: 'mtk-vii-aljabar',
    relatedTopicLabel: 'Bentuk Aljabar & Operasinya',
  },
  {
    id: 'ibnalhaytham',
    name: 'Ibnu al-Haitsam (Alhazen)',
    era: '± 965–1040 M',
    field: 'fisika',
    isMuslimScholar: true,
    roleTitle: 'Ilmuwan Muslim · Bapak Optika & Metode Ilmiah',
    photoUrl: '/assets/scientists/ibnalhaytham.jpg',
    discovery:
      'Dalam Kitab al-Manazir, ia membuktikan lewat eksperimen kamar gelap (kamera obscura) bahwa mata melihat karena cahaya yang dipantulkan benda masuk ke mata, sekaligus merintis metode ilmiah berbasis pembuktian eksperimen.',
    everydayUse:
      'Mendasari teknologi kamera ponsel, lensa kacamata, mikroskop laboratorium, teleskop, dan standar eksperimen sains di sekolah maupun riset dunia.',
    inspiration:
      'Jangan hanya menerima pendapat begitu saja—uji hipotesis dengan pengamatan dan eksperimen yang jujur.',
    source: 'UNESCO & Encyclopaedia Britannica',
    relatedTopicId: 'fis-smp-5-cahaya-optik',
    relatedTopicLabel: 'Cahaya, Cermin & Alat Optik',
  },
  {
    id: 'albiruni',
    name: 'Abu Rayhan al-Biruni',
    era: '973–± 1050 M',
    field: 'fisika',
    isMuslimScholar: true,
    roleTitle: 'Ilmuwan Muslim · Ahli Massa Jenis & Geodesi',
    photoUrl: '/assets/scientists/albiruni.png',
    discovery:
      'Merancang piknometer hidrostatis untuk mengukur massa jenis berbagai logam dan batu permata dengan akurasi tinggi, serta menghitung jari-jari Bumi memakai trigonometri puncak gunung.',
    everydayUse:
      'Digunakan untuk menguji kemurnian emas dan logam mulia, pemetaan wilayah (geodesi), teknik pengukuran benda padat/cair, dan kalibrasi alat ukur modern.',
    inspiration:
      'Berbekal rasa ingin tahu dan pengamatan cermat atas gunung dan bayangan, ukuran planet Bumi dapat dihitung dengan pena dan trigonometri.',
    source: 'Encyclopaedia Britannica & MacTutor History of Mathematics Archive',
    relatedTopicId: 'fis-vii-2-zat-perubahannya',
    relatedTopicLabel: 'Zat, Wujud & Massa Jenis',
  },
  {
    id: 'omarkhayyam',
    name: 'Umar Khayyam',
    era: '1048–1131 M',
    field: 'matematika',
    isMuslimScholar: true,
    roleTitle: 'Ilmuwan Muslim · Ahli Aljabar Kubik & Geometri',
    photoUrl: '/assets/scientists/omarkhayyam.jpg',
    discovery:
      'Berhasil mengklasifikasikan dan memecahkan persamaan pangkat tiga (kubik) secara geometris menggunakan perpotongan kurva parabola dan lingkaran, serta menyusun kalender matahari Jalali yang sangat presisi.',
    everydayUse:
      'Membantu pemodelan kurva grafis 3D komputer, desain lengkung jembatan dan kubah arsitektur, serta sistem penanggalan astronomis yang akurat.',
    inspiration:
      'Menggabungkan aljabar dan gambar geometri membuat konsep abstrak mudah dilihat dengan mata.',
    source: 'MacTutor History of Mathematics Archive & Encyclopaedia Britannica',
    relatedTopicId: 'mtk-ix-3-fungsi-kuadrat',
    relatedTopicLabel: 'Eksponen & Fungsi Kuadrat',
  },
  {
    id: 'alkindi',
    name: 'Al-Kindi (Abu Yusuf Yaqub)',
    era: '± 801–873 M',
    field: 'matematika',
    isMuslimScholar: true,
    roleTitle: 'Ilmuwan Muslim · Pelopor Kriptanalisis & Statistika Awal',
    photoUrl: '/assets/scientists/alkindi.jpg',
    discovery:
      'Menulis risalah kriptanalisis pertama di dunia dengan menghitung frekuensi kemunculan huruf untuk memecahkan sandi rahasia, serta meneliti optika geometris dan harmoni akustik.',
    everydayUse:
      'Menjadi cikal bakal analisis data statistik, enkripsi keamanan pesan WhatsApp/perbankan digital, dan kompresi file komputer.',
    inspiration:
      'Pola data dan frekuensi angka tersembunyi di balik hal-hal yang tampak acak bagi mata biasa.',
    source: 'Encyclopaedia Britannica & Muslim Heritage / Royal Society',
    relatedTopicId: 'mtk-vii-penyajian-data',
    relatedTopicLabel: 'Penyajian Data & Statistika',
  },
  {
    id: 'aljazari',
    name: 'Ismail al-Jazari',
    era: '1136–1206 M',
    field: 'fisika',
    isMuslimScholar: true,
    roleTitle: 'Ilmuwan Muslim · Perintis Mekanika & Pesawat Sederhana',
    photoUrl: '/assets/scientists/aljazari.png',
    discovery:
      'Merancang mekanisme poros engkol (crankshaft) pengubah gerak lurus menjadi gerak putar, roda gigi segmentasi, pompa air bertenaga aliran sungai, dan jam gajah otomatis.',
    everydayUse:
      'Diterapkan di mesin mobil dan sepeda motor (piston & poros engkol), transmisi gigi sepeda, pompa air bersih, hingga robotika industri modern.',
    inspiration:
      'Setiap gagasan besar berawal dari kesabaran memadukan tuas, katrol, dan roda gigi sederhana.',
    source: 'Encyclopaedia Britannica & Science Museum London',
    relatedTopicId: 'fis-smp-3-usaha-pesawat',
    relatedTopicLabel: 'Usaha, Energi & Pesawat Sederhana',
  },
  {
    id: 'newton',
    name: 'Sir Isaac Newton',
    era: '1642–1727',
    field: 'fisika',
    roleTitle: 'Pelopor Mekanika Klasik, Gravitasi & Optik',
    photoUrl: '/assets/scientists/newton.jpg',
    discovery:
      'Merumuskan Tiga Hukum Gerak Newton, Hukum Gravitasi Universal, kalkulus, serta eksperimen prisma yang membuktikan cahaya putih tersusun atas spektrum warna pelangi.',
    everydayUse:
      'Mendasari sabuk pengaman kendaraan (Hukum I Newton), gerak roket & satelit komunikasi (Hukum III Newton), serta desain lensa kamera modern.',
    inspiration:
      'Pertanyaan sederhana tentang mengapa apel jatuh ke tanah mengantar pada pemahaman orbit planet.',
    source: 'Encyclopaedia Britannica & The Royal Society Archive',
    relatedTopicId: 'fis-smp-2-gerak-newton',
    relatedTopicLabel: 'Gerak Lurus & Hukum Newton',
  },
  {
    id: 'einstein',
    name: 'Albert Einstein',
    era: '1879–1955',
    field: 'fisika',
    roleTitle: 'Peraih Nobel Fisika · Teori Relativitas & Foton',
    photoUrl: '/assets/scientists/einstein.jpg',
    discovery:
      'Menjelaskan Efek Fotolistrik (kuantum cahaya) yang memberinya Hadiah Nobel 1921, kesetaraan massa-energi (E = mc²), serta Teori Relativitas tentang ruang, waktu, dan gravitasi.',
    everydayUse:
      'Dipakai pada panel surya pembangkit listrik (efek fotolistrik), koreksi waktu superakurat satelit GPS di HP, kamera digital, dan laser medis.',
    inspiration:
      'Imajinasi dan keberanian bertanya "bagaimana jika" lebih berharga daripada sekadar menghafal.',
    source: 'NobelPrize.org & Encyclopaedia Britannica',
    relatedTopicId: 'fis-vii-bumi-tata-surya',
    relatedTopicLabel: 'Gerak, Bumi & Tata Surya',
  },
  {
    id: 'mariecurie',
    name: 'Marie Skłodowska Curie',
    era: '1867–1934',
    field: 'fisika',
    roleTitle: 'Peraih 2 Nobel (Fisika & Kimia) · Peneliti Radioaktivitas',
    photoUrl: '/assets/scientists/mariecurie.jpg',
    discovery:
      'Menemukan unsur polonium dan radium serta merumuskan konsep radioaktivitas—bahwa energi dapat terpancar langsung dari inti atom; wanita pertama peraih Hadiah Nobel dan satu-satunya peraih Nobel di dua bidang sains berbeda.',
    everydayUse:
      'Mendasari alat rontgen medis (unit X-ray portabel), terapi penyembuhan kanker (radioterapi), serta pemindaian organ tubuh di rumah sakit.',
    inspiration:
      'Ketekunan belajar meski menghadapi keterbatasan membuat satu peneliti mampu menyelamatkan jutaan nyawa.',
    source: 'NobelPrize.org & Institut Curie Paris',
    relatedTopicId: 'fis-vii-2-zat-perubahannya',
    relatedTopicLabel: 'Zat & Perubahan Fisika/Kimia',
  },
  {
    id: 'galileo',
    name: 'Galileo Galilei',
    era: '1564–1642',
    field: 'fisika',
    roleTitle: 'Bapak Sains Observasional & Astronomi Teleskopik',
    photoUrl: '/assets/scientists/galileo.jpg',
    discovery:
      'Membuktikan semua benda jatuh dengan percepatan gravitasi sama tanpa bergantung massa (di ruang hampa), menemukan periode ayunan pendulum (bandul), serta mengamati 4 satelit Jupiter memakai teleskop.',
    everydayUse:
      'Menjadi dasar jam bandul mekanik, perhitungan gerak jatuh benda, termometer awal (termoskop), dan teleskop observatorium astronomi.',
    inspiration:
      'Mengamati gerakan berulang secara teliti mengungkap hukum alam yang tersembunyi.',
    source: 'NASA History & Encyclopaedia Britannica',
    relatedTopicId: 'fis-smp-4-tekanan-gelombang',
    relatedTopicLabel: 'Getaran, Gelombang & Bunyi',
  },
  {
    id: 'faraday',
    name: 'Michael Faraday',
    era: '1791–1867',
    field: 'fisika',
    roleTitle: 'Penemu Induksi Elektromagnetik & Generator',
    photoUrl: '/assets/scientists/faraday.jpg',
    discovery:
      'Walau belajar secara otodidak sebagai pekerja penjilid buku, ia menemukan Hukum Induksi Faraday: perubahan medan magnet membangkitkan arus listrik.',
    everydayUse:
      'Menggerakkan seluruh generator PLTA/PLTU/PLTB, dinamo sepeda, transformator pengisi daya ponsel, dan kompor induksi.',
    inspiration:
      'Latar belakang ekonomi sederhana bukan penghalang untuk mengubah dunia lewat rasa ingin tahu.',
    source: 'The Royal Institution & Encyclopaedia Britannica',
    relatedTopicId: 'fis-ix-kemagnetan',
    relatedTopicLabel: 'Kemagnetan & Induksi Elektromagnetik',
  },
  {
    id: 'tesla',
    name: 'Nikola Tesla',
    era: '1856–1943',
    field: 'fisika',
    roleTitle: 'Pelopor Sistem Listrik Arus Bolak-Balik (AC)',
    photoUrl: '/assets/scientists/tesla.jpg',
    discovery:
      'Merancang motor induksi medan magnet putar dan sistem distribusi listrik arus bolak-balik (AC) jarak jauh yang efisien menggunakan transformator.',
    everydayUse:
      'Menyalurkan listrik dari pembangkit jauh ke rumah dan sekolah kita hari ini, serta menggerakkan kipas angin, mesin cuci, dan pompa listrik.',
    inspiration:
      'Visualisasi rancangan secara matang di dalam pikiran sebelum merakitnya menjadikan solusi jauh lebih rapi.',
    source: 'Encyclopaedia Britannica & IEEE History Center',
    relatedTopicId: 'fis-ix-kemagnetan',
    relatedTopicLabel: 'Kemagnetan & Transformator',
  },
  {
    id: 'ohm',
    name: 'Georg Simon Ohm',
    era: '1789–1854',
    field: 'fisika',
    roleTitle: 'Perumus Hukum Rangkaian Listrik (V = I · R)',
    photoUrl: '/assets/scientists/ohm.jpg',
    discovery:
      'Membuktikan lewat pengukuran cermat bahwa kuat arus listrik (I) dalam konduktor berbanding lurus dengan tegangan (V) dan berbanding terbalik dengan hambatannya (R).',
    everydayUse:
      'Menentukan pengaman listrik rumah (MCB/sekering), memilih resistor pelindung lampu LED, serta menghitung kebutuhan daya perangkat elektronik.',
    inspiration:
      'Ketelitian mengukur hal kecil dengan sabar menghasilkan satuan Ohm (Ω) yang dipakai di seluruh dunia.',
    source: 'Encyclopaedia Britannica & German Physical Society',
    relatedTopicId: 'fis-smp-6-listrik',
    relatedTopicLabel: 'Listrik Dinamis & Hukum Ohm',
  },
  {
    id: 'archimedes',
    name: 'Archimedes dari Syracuse',
    era: '± 287–212 SM',
    field: 'fisika',
    roleTitle: 'Ilmuwan Hidrostatika, Tuas & Penaksir Presisi π',
    photoUrl: '/assets/scientists/archimedes.jpg',
    discovery:
      'Merumuskan Hukum Archimedes tentang gaya apung benda di dalam zat cair, prinsip keseimbangan tuas/katrol, sekrup pengangkat air, dan mengapit nilai π antara 223/71 dan 22/7.',
    everydayUse:
      'Perancangan kapal laut dan kapal selam agar mengapung seimbang, kapal keruk, derek konstruksi, hingga rumus keliling & luas lingkaran.',
    inspiration:
      'Ilmu yang dipahami mendalam mampu mengubah benda seberat apa pun menjadi ringan digerakkan.',
    source: 'Encyclopaedia Britannica & MacTutor History of Mathematics',
    relatedTopicId: 'fis-ix-tekanan-zat',
    relatedTopicLabel: 'Tekanan Zat & Hukum Archimedes',
  },
  {
    id: 'pythagoras',
    name: 'Pythagoras dari Samos',
    era: '± 570–495 SM',
    field: 'matematika',
    roleTitle: 'Ahli Geometri Segitiga & Rasio Harmoni Nada',
    photoUrl: '/assets/scientists/pythagoras.jpg',
    discovery:
      'Mempopulerkan Teorema Pythagoras (a² + b² = c²) untuk segitiga siku-siku serta menemukan bahwa panjang senar dengan perbandingan bilangan bulat menghasilkan nada musik yang harmonis.',
    everydayUse:
      'Memastikan sudut bangunan tepat 90° oleh arsitek dan tukang, menghitung jarak diagonal peta GPS, serta penalaan tangga nada musik.',
    inspiration:
      'Angka-angka bekerja diam-diam di balik keindahan bangunan kokoh dan harmoni musik.',
    source: 'Encyclopaedia Britannica & Stanford Encyclopedia of Philosophy',
    relatedTopicId: 'mtk-viii-2-pythagoras',
    relatedTopicLabel: 'Teorema Pythagoras',
  },
  {
    id: 'euclid',
    name: 'Euclid dari Alexandria',
    era: '± 300 SM',
    field: 'matematika',
    roleTitle: 'Bapak Geometri Deduktif & Algoritma FPB',
    photoUrl: '/assets/scientists/euclid.jpg',
    discovery:
      'Menyusun buku The Elements (13 jilid) yang membangun geometri bidang dan ruang secara runut dari aksioma sederhana, serta Algoritma Euclid untuk mencari Faktor Persekutuan Terbesar (FPB).',
    everydayUse:
      'Menjadi acuan gambar teknik dan arsitektur, grafika game/animasi 3D, pemetaan lahan, serta keamanan enkripsi perbankan digital (Algoritma Euclid).',
    inspiration:
      'Tidak ada "jalan pintas kerajaan" dalam belajar—mulai dari langkah dasar yang kokoh agar penguasaanmu tahan lama.',
    source: 'MacTutor History of Mathematics Archive & Encyclopaedia Britannica',
    relatedTopicId: 'mtk-ix-kesebangunan',
    relatedTopicLabel: 'Kekongruenan & Kesebangunan',
  },
  {
    id: 'pascal',
    name: 'Blaise Pascal',
    era: '1623–1662',
    field: 'matematika',
    roleTitle: 'Ahli Teori Peluang, Kalkulator Awal & Hidrolika',
    photoUrl: '/assets/scientists/pascal.jpg',
    discovery:
      'Menciptakan mesin hitung mekanis Pascaline di usia 19 tahun, menyusun Segitiga Pascal & teori peluang (bersama Fermat), serta membuktikan Hukum Pascal pada tekanan zat cair tertutup.',
    everydayUse:
      'Sistem rem hidrolik mobil/motor, dongkrak bengkel, satuan tekanan udara (Pascal/hPa) dalam prakiraan cuaca, serta analisis peluang.',
    inspiration:
      'Usia muda tidak membatasi kecerdasan—belajar membantu orang lain memicu penemuan besar.',
    source: 'Encyclopaedia Britannica & MacTutor History of Mathematics',
    relatedTopicId: 'mtk-smp-6-statistika-peluang',
    relatedTopicLabel: 'Peluang & Statistika',
  },
  {
    id: 'gauss',
    name: 'Carl Friedrich Gauss',
    era: '1777–1855',
    field: 'matematika',
    roleTitle: 'Pangeran Para Matematikawan · Deret, Statistika & Medan Magnet',
    photoUrl: '/assets/scientists/gauss.jpg',
    discovery:
      'Menemukan trik cepat penjumlahan deret aritmetika sejak kecil (1+2+…+100 = 5.050), kurva distribusi normal (kurva lonceng) statistika, serta hukum medan magnet dan listrik.',
    everydayUse:
      'Analisis nilai rata-rata dan sebaran hasil ujian, pemrosesan sinyal kamera, teknologi MRI rumah sakit, serta perancangan sistem navigasi.',
    inspiration:
      'Daripada menghitung lambat satu per satu, cari pola pintar yang membuat hitungan rumit selesai dalam hitungan detik.',
    source: 'MacTutor History of Mathematics Archive & Encyclopaedia Britannica',
    relatedTopicId: 'mtk-viii-statistika',
    relatedTopicLabel: 'Statistika & Pemusatan Data',
  },
];

interface ScientistCompassCardProps {
  onOpenTopic: (topicId: string) => void;
}

export const ScientistCompassCard: React.FC<ScientistCompassCardProps> = ({
  onOpenTopic,
}) => {
  const [filter, setFilter] = useState<'all' | 'muslim' | 'fisika' | 'matematika'>('all');
  const [index, setIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [showGalleryModal, setShowGalleryModal] = useState(false);

  const filteredProfiles = useMemo(() => {
    if (filter === 'all') return SCIENTIST_PROFILES;
    if (filter === 'muslim') return SCIENTIST_PROFILES.filter((p) => p.isMuslimScholar);
    return SCIENTIST_PROFILES.filter((p) => p.field === filter);
  }, [filter]);

  const safeIndex = index % Math.max(1, filteredProfiles.length);
  const active = filteredProfiles[safeIndex] || SCIENTIST_PROFILES[0];

  useEffect(() => {
    if (!autoPlay || hovered || showGalleryModal) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % filteredProfiles.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [autoPlay, hovered, showGalleryModal, filteredProfiles.length]);

  const handleSelectFilter = (next: 'all' | 'muslim' | 'fisika' | 'matematika') => {
    setFilter(next);
    setIndex(0);
  };

  return (
    <>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative rounded-2xl overflow-hidden border border-[#24447E] bg-[#071124] text-white min-h-[300px] flex flex-col justify-between shadow-lg"
        aria-label="Profil Ilmuwan Fisika, Matematika, dan Ilmuwan Muslim"
      >
        {/* Compass, glowing parabola & rainbow prism artwork backdrop */}
        <img
          src="/assets/aistudio/image_49027962.png"
          alt="Ilustrasi jangka matematika, kurva parabola, dan prisma cahaya FIMA Learning ID"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Balanced navy scrim keeps the brass compass visible while ensuring portrait & biography remain crisp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050C1C] via-[#071124]/82 to-[#071124]/42"
        />

        {/* Top Controls Row over the Jangka illustration */}
        <div className="relative z-10 px-4 sm:px-6 pt-4 pb-2 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#060F24]/85 backdrop-blur-sm border border-white/15 px-3 py-1.5 text-xs font-bold text-[#FDE68A]">
              <Compass className="w-3.5 h-3.5 text-[#FBBF24]" />
              <span>Profil &amp; Inspirasi Ilmuwan ({SCIENTIST_PROFILES.length})</span>
            </div>

            <div className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#060F24]/82 backdrop-blur-sm border border-white/15 p-0.5 text-[11px]">
              {(
                [
                  { id: 'all', label: `Semua (${SCIENTIST_PROFILES.length})` },
                  { id: 'muslim', label: 'Ilmuwan Muslim (6)' },
                  { id: 'fisika', label: 'Fisika' },
                  { id: 'matematika', label: 'Matematika' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectFilter(tab.id)}
                  className={`px-2.5 py-1 rounded-md font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    filter === tab.id
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#CBD8F0] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setAutoPlay((v) => !v)}
                aria-label={autoPlay ? 'Jeda rotasi profil' : 'Putar rotasi profil'}
                className="p-1.5 rounded-lg bg-[#060F24]/80 hover:bg-white/20 border border-white/15 text-white cursor-pointer"
              >
                {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={() =>
                  setIndex(
                    (prev) => (prev - 1 + filteredProfiles.length) % filteredProfiles.length
                  )
                }
                aria-label="Ilmuwan sebelumnya"
                className="p-1.5 rounded-lg bg-[#060F24]/80 hover:bg-white/20 border border-white/15 text-white cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setIndex((prev) => (prev + 1) % filteredProfiles.length)
                }
                aria-label="Ilmuwan berikutnya"
                className="p-1.5 rounded-lg bg-[#060F24]/80 hover:bg-white/20 border border-white/15 text-white cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowGalleryModal(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#060F24]/85 hover:bg-[#132D5E] backdrop-blur-sm border border-white/20 px-3 py-1.5 text-[11px] font-semibold text-[#93C5FD] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              <Grid2X2 className="w-3.5 h-3.5" />
              Galeri {SCIENTIST_PROFILES.length} Foto
            </button>
          </div>
        </div>

        {/* Wide Interactive Scientist Profile Sheet with Larger Portrait */}
        <div className="relative z-10 px-4 sm:px-6 pb-4 pt-2 space-y-3">
          <div className="rounded-xl bg-[#060F24]/90 backdrop-blur-md border border-[#2D5194]/85 p-4 sm:p-5 space-y-3.5">
            <div className="grid md:grid-cols-12 gap-4 items-center">
              {/* Left: Scientist Identity + Larger Framed Portrait */}
              <div className="md:col-span-5 xl:col-span-4 flex items-start gap-3.5 min-w-0">
                <div className="w-20 h-24 sm:w-24 sm:h-28 rounded-xl overflow-hidden border-2 border-[#FBBF24]/65 bg-[#0E2044] shrink-0 shadow-md">
                  <img
                    src={active.photoUrl}
                    alt={`Foto atau lukisan bersejarah ${active.name}`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="min-w-0 space-y-1">
                  <div className="text-[11px] font-semibold text-[#93C5FD] flex flex-wrap items-center gap-x-1.5">
                    <span>{active.field === 'fisika' ? 'Fisika' : 'Matematika'}</span>
                    {active.isMuslimScholar && (
                      <span className="text-[#34D399] font-bold">· Ilmuwan Muslim</span>
                    )}
                  </div>
                  <h2 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                    {active.name}
                  </h2>
                  <div className="text-[11px] font-mono-num font-semibold text-[#FDE68A]">
                    {active.era}
                  </div>
                  <div className="text-xs text-[#CBD8F0] font-medium leading-snug">
                    {active.roleTitle}
                  </div>
                </div>
              </div>

              {/* Right: Discovery + Everyday Application (2-col on md+) + Student Inspiration */}
              <div className="md:col-span-7 xl:col-span-8 space-y-2 text-xs leading-relaxed">
                <div className="grid sm:grid-cols-2 gap-2">
                  <div className="rounded-lg bg-[#0B1936]/90 border border-[#1E3A6E] px-3 py-2.5 text-[#E2E8F0]">
                    <strong className="text-[#38BDF8] block mb-0.5">Temuan Kunci</strong>
                    {active.discovery}
                  </div>
                  <div className="rounded-lg bg-[#0B1936]/90 border border-[#1E3A6E] px-3 py-2.5 text-[#E2E8F0]">
                    <strong className="text-[#FBBF24] block mb-0.5">Pemanfaatan Sehari-hari</strong>
                    {active.everydayUse}
                  </div>
                </div>
                <div className="rounded-lg bg-[#0F243A]/90 border border-[#244E78] px-3 py-2 text-[#BAE6FD] flex items-start gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#FBBF24] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Inspirasi Belajar: </strong>
                    {active.inspiration}
                  </span>
                </div>
              </div>
            </div>

            {/* Trusted Source + Link to Related Curriculum Module */}
            <div className="pt-2 border-t border-[#1E3A6E]/70 flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <div className="inline-flex items-start gap-1.5 text-[#9CB0D4]">
                <BookOpenCheck className="w-3.5 h-3.5 text-[#34D399] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#CBD8F0]">Sumber:</strong> {active.source}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onOpenTopic(active.relatedTopicId)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#071124] text-[11px] font-bold whitespace-nowrap cursor-pointer transition-colors"
              >
                <span>Pelajari: {active.relatedTopicLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Horizontal Scrollable Portrait Avatar Selector Strip */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {filteredProfiles.map((prof, idx) => {
              const isCurrent = idx === safeIndex;
              return (
                <button
                  key={prof.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  title={prof.name}
                  className={`flex items-center gap-1.5 pr-2.5 pl-1 py-1 rounded-lg border shrink-0 transition-all cursor-pointer ${
                    isCurrent
                      ? 'bg-[#F59E0B] border-[#FDE68A] text-[#071124] font-bold'
                      : 'bg-[#060F24]/80 border-white/15 text-[#CBD8F0] hover:border-[#38BDF8]'
                  }`}
                >
                  <img
                    src={prof.photoUrl}
                    alt=""
                    aria-hidden="true"
                    className="w-5 h-5 rounded object-cover object-top shrink-0"
                  />
                  <span className="text-[11px] whitespace-nowrap">
                    {prof.name.split(' ').slice(-1)[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Expandable Full 18-Scientist Gallery Modal */}
      {showGalleryModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Galeri Lengkap Profil Ilmuwan Fisika, Matematika, dan Ilmuwan Muslim"
        >
          <div className="w-full max-w-5xl rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] overflow-hidden shadow-2xl my-auto">
            <div className="px-6 py-4 bg-[#0B1936] text-white border-b border-[#1E3A6E] flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg md:text-xl font-bold">
                  Galeri {SCIENTIST_PROFILES.length} Ilmuwan Fisika, Matematika &amp; Ilmuwan Muslim
                </h2>
                <p className="text-xs text-[#93C5FD]">
                  Klik salah satu profil untuk melihatnya pada kartu utama atau langsung membuka bab kurikulum terkait.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGalleryModal(false)}
                aria-label="Tutup galeri ilmuwan"
                className="w-9 h-9 rounded-xl bg-[#173263] hover:bg-[#1E4080] text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6 max-h-[76vh] overflow-y-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SCIENTIST_PROFILES.map((prof) => (
                <div
                  key={prof.id}
                  className="rounded-xl bg-[#F8FAFC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] p-4 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-16 h-20 rounded-xl overflow-hidden border border-[#CBD5E1] dark:border-[#2D5194] bg-[#0B1936] shrink-0">
                        <img
                          src={prof.photoUrl}
                          alt={`Foto ${prof.name}`}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0 space-y-0.5">
                        <div className="text-[11px] font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
                          {prof.field === 'fisika' ? 'Fisika' : 'Matematika'}
                          {prof.isMuslimScholar ? ' · Ilmuwan Muslim' : ''}
                        </div>
                        <h3 className="text-sm font-bold text-[#0B1730] dark:text-white leading-snug">
                          {prof.name}
                        </h3>
                        <div className="text-[11px] font-mono-num text-[#64748B] dark:text-[#9CB0D4]">
                          {prof.era}
                        </div>
                        <div className="text-[11px] text-[#354B73] dark:text-[#CBD8F0]">
                          {prof.roleTitle}
                        </div>
                      </div>
                    </div>

                    <div className="text-xs text-[#334155] dark:text-[#CBD8F0] leading-relaxed space-y-1.5">
                      <p>
                        <strong className="text-[#0B1730] dark:text-white">Temuan: </strong>
                        {prof.discovery}
                      </p>
                      <p>
                        <strong className="text-[#B45309] dark:text-[#FBBF24]">Manfaat: </strong>
                        {prof.everydayUse}
                      </p>
                      <p className="text-[#1D4ED8] dark:text-[#93C5FD]">
                        <strong>Inspirasi: </strong>
                        {prof.inspiration}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#E2E8F0] dark:border-[#1A2D4F] space-y-2">
                    <div className="text-[10.5px] text-[#64748B] dark:text-[#7E96BF]">
                      Sumber: {prof.source}
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setFilter('all');
                          setIndex(SCIENTIST_PROFILES.findIndex((p) => p.id === prof.id));
                          setShowGalleryModal(false);
                        }}
                        className="text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8] hover:underline cursor-pointer"
                      >
                        Sorot di Beranda
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowGalleryModal(false);
                          onOpenTopic(prof.relatedTopicId);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#B45309] dark:text-[#FBBF24] hover:underline cursor-pointer"
                      >
                        Buka Bab
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
