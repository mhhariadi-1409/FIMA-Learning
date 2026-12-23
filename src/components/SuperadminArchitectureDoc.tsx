import React from 'react';
import {
  Award,
  BookOpen,
  Cpu,
  Database,
  Layers,
  Network,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { LEARNING_TOPICS } from '../data/curriculum';

export const SuperadminArchitectureDoc: React.FC = () => {
  const mathCount = LEARNING_TOPICS.filter((t) => t.subject === 'matematika').length;
  const physicsCount = LEARNING_TOPICS.filter((t) => t.subject === 'fisika').length;
  const totalQuestions = LEARNING_TOPICS.reduce((sum, t) => sum + t.questions.length, 0);

  return (
    <div className="space-y-7">
      {/* Header Banner */}
      <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 md:p-7 space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#B45309] dark:text-[#FBBF24]">
          <ShieldCheck className="w-4 h-4" />
          <span>Dokumen Eksklusif Superadmin · Cetak Biru Website FIMA Learning ID</span>
        </div>
        <h2 className="text-xl md:text-2xl font-extrabold text-[#0B1730] dark:text-white">
          Konstruksi Website, Fitur Lengkap, Keunggulan Belajar &amp; Peta Konsep
        </h2>
        <p className="text-sm text-[#4A5B7C] dark:text-[#9CB0D4] leading-relaxed">
          Ringkasan menyeluruh mengenai arsitektur teknis, inventaris modul dan fitur, nilai tambah pedagogis bagi peserta didik dan santri, serta peta konsep ekosistem FIMA Learning ID. Bagian ini dikunci khusus bagi Superadmin.
        </p>
      </section>

      {/* 1. Ringkasan Konstruksi Website */}
      <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-5">
        <div className="flex items-center gap-2 text-sm font-bold text-[#0B1730] dark:text-white">
          <Cpu className="w-4 h-4 text-[#1D4ED8] dark:text-[#38BDF8]" />
          <span>01. Konstruksi &amp; Arsitektur Teknis Website</span>
        </div>

        <div className="grid md:grid-cols-3 gap-4 text-xs">
          <div className="rounded-xl bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] p-4 space-y-2">
            <div className="font-bold text-[#0B1730] dark:text-white flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-[#38BDF8]" />
              Lapisan Antarmuka (Frontend SPA)
            </div>
            <p className="text-[#4A5B7C] dark:text-[#CBD8F0] leading-relaxed">
              Dibangun dengan <strong>React 19, TypeScript, Vite, &amp; Tailwind CSS v4</strong> (mode terang/gelap penuh). Notasi matematika &amp; fisika dirender presisi memakai <strong>KaTeX</strong>, didukung simulasi interaktif kanvas/SVG tanpa dependensi berat serta PWA Workbox Service Worker agar berjalan penuh saat offline.
            </p>
          </div>

          <div className="rounded-xl bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] p-4 space-y-2">
            <div className="font-bold text-[#0B1730] dark:text-white flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-[#B45309] dark:text-[#FBBF24]" />
              Lapisan Server &amp; Layanan API
            </div>
            <p className="text-[#4A5B7C] dark:text-[#CBD8F0] leading-relaxed">
              <strong>Express Server (Node.js / tsx)</strong> di port 3000 melayani endpoint aman <code>/api/tts</code> (suara guru neural Gemini TTS), <code>/api/prayer-times</code> (jadwal shalat otomatis seluruh kabupaten/kota Indonesia standar Kemenag RI), <code>/api/visitor-geo</code> (deteksi negara bebas PII), serta <code>/robots.txt</code> &amp; <code>/sitemap.xml</code> dinamis untuk indeks Google.
            </p>
          </div>

          <div className="rounded-xl bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] p-4 space-y-2">
            <div className="font-bold text-[#0B1730] dark:text-white flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              Lapisan Cloud &amp; Keamanan Data
            </div>
            <p className="text-[#4A5B7C] dark:text-[#CBD8F0] leading-relaxed">
              <strong>Firebase Auth (Google) &amp; Cloud Firestore</strong> terstruktur dalam koleksi beraturan ketat 8 pilar: <code>users</code> (beserta subkoleksi <code>attempts</code> &amp; <code>topicMastery</code>), <code>participantAccounts</code>, <code>leaderboard</code>, <code>materialReviews</code>, <code>esurveyResponses</code>, <code>siteConfig</code>, <code>greetingBanners</code>, dan <code>visitorCountryStats</code>.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Inventaris Fitur Website */}
      <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-5">
        <div className="flex items-center gap-2 text-sm font-bold text-[#0B1730] dark:text-white">
          <BookOpen className="w-4 h-4 text-[#1D4ED8] dark:text-[#38BDF8]" />
          <span>02. Fitur Utama yang Tersedia di FIMA Learning ID</span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          {[
            {
              title: `Kurikulum Runut (${mathCount} Bab MTK + ${physicsCount} Bab Fisika)`,
              desc: 'Mulai dari Pengantar Konsep Dasar SD (15 soal bertingkat) hingga SMP Kelas 7–9 secara runut per Bab sesuai Buku Kurikulum Merdeka Kemendikdasmen (tanpa pembagian semester).',
            },
            {
              title: `${totalQuestions} Soal, Kuis, Tryout TKA & Video Pembahasan`,
              desc: 'Latihan terbimbing, kuis penilaian, paket Tryout TKA SMP, animasi papan pembahasan langkah demi langkah, serta narasi suara guru neural.',
            },
            {
              title: '5 Laboratorium Simulasi Interaktif Offline',
              desc: 'Simulasi Grafik Parabola, Gerak Peluru, Hukum Ohm & Rangkaian Listrik, Gelombang & Trigonometri, serta Praktikum Massa Jenis & Kalor.',
            },
            {
              title: 'Relasi Kehidupan Nyata & Glosarium A–Z',
              desc: 'Menghubungkan rumus Matematika dan Fisika dengan fenomena nyata (arsitektur, transportasi, energi, alam Lombok) serta kamus istilah ilmiah A–Z.',
            },
            {
              title: 'Analitik Adaptif & Gamifikasi Peringkat',
              desc: 'Pelacakan penguasaan per bab (Dasar, Berkembang, Mahir), identifikasi subtopik lemah otomatis, XP, Level, Streak harian, Lencana, dan Papan Peringkat.',
            },
            {
              title: 'E-Survey Santri & Kendali Terpusat Superadmin',
              desc: 'E-Survey anonim studi kasus Ponpes Ar-Robbani Wanasaba + analisis statistik otomatis, Manajemen Akun Peserta Berkode, Penilaian Guru, Donasi OVO, Banner Ucapan Selamat, Jadwal Shalat Indonesia, & Statistik Negara.',
            },
          ].map((feat) => (
            <div
              key={feat.title}
              className="rounded-xl bg-[#F8FAFC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] p-4 space-y-1.5"
            >
              <div className="font-bold text-[#0B1730] dark:text-white">{feat.title}</div>
              <p className="text-[#4A5B7C] dark:text-[#CBD8F0] leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Keunggulan Belajar melalui Website Ini */}
      <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-4">
        <div className="flex items-center gap-2 text-sm font-bold text-[#0B1730] dark:text-white">
          <Award className="w-4 h-4 text-[#D97706] dark:text-[#FBBF24]" />
          <span>03. Keunggulan Belajar Melalui FIMA Learning ID</span>
        </div>

        <div className="grid md:grid-cols-2 gap-4 text-xs">
          {[
            {
              head: '100% Gratis, Ringan & Siap Offline (PWA)',
              body: 'Siswa dan santri tetap bisa membuka seluruh bab, latihan, video pembahasan lokal, dan simulasi tanpa kuota internet, lalu tersinkron otomatis saat online.',
            },
            {
              head: 'Menjembatani Konsep SD ke SMP secara Bertahap',
              body: 'Siswa yang lupa materi prasyarat SD tidak tertinggal karena tersedia modul Pengantar SD dan tautan konsep dasar-lanjutan pada setiap soal.',
            },
            {
              head: 'Meningkatkan HOTS, Literasi Numerasi & Sains',
              body: 'Setiap pembahasan tidak sekadar memberi kunci jawaban, melainkan menuntun alur nalar langkah demi langkah untuk melatih berpikir kritis dan kreatif.',
            },
            {
              head: 'Dukungan Ekosistem Pesantren & Kontrol Mutu Guru',
              body: 'Dilengkapi jadwal shalat otomatis seluruh Indonesia, akun peserta terkendali Superadmin, penilaian kesesuaian materi oleh Guru, serta evaluasi dampak melalui E-Survey.',
            },
          ].map((adv) => (
            <div
              key={adv.head}
              className="rounded-xl bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] p-4 space-y-1"
            >
              <div className="flex items-center gap-1.5 font-bold text-[#0B1730] dark:text-white">
                <Sparkles className="w-3.5 h-3.5 text-[#D97706] dark:text-[#FBBF24] shrink-0" />
                <span>{adv.head}</span>
              </div>
              <p className="text-[#4A5B7C] dark:text-[#CBD8F0] leading-relaxed">{adv.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Peta Konsep Website (Visual Concept Map) */}
      <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-4">
        <div className="flex items-center gap-2 text-sm font-bold text-[#0B1730] dark:text-white">
          <Network className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>04. Peta Konsep Ekosistem Website FIMA Learning ID</span>
        </div>

        <div className="rounded-xl bg-[#071124] border border-[#1E3A6E] p-4 overflow-x-auto">
          <svg
            viewBox="0 0 920 460"
            className="w-full min-w-[680px] h-auto"
            role="img"
            aria-label="Peta Konsep Website FIMA Learning ID"
          >
            {/* Connector Lines from Central Hub (460, 230) */}
            <g stroke="#38BDF8" strokeWidth="2" strokeOpacity="0.55" fill="none">
              <path d="M 460 195 C 460 130, 220 155, 195 105" />
              <path d="M 460 195 C 460 130, 700 155, 725 105" />
              <path d="M 460 265 C 460 330, 220 305, 195 355" />
              <path d="M 460 265 C 460 330, 700 305, 725 355" />
              {/* Outer sub-links */}
              <line x1="195" y1="62" x2="195" y2="38" />
              <line x1="725" y1="62" x2="725" y2="38" />
              <line x1="195" y1="398" x2="195" y2="422" />
              <line x1="725" y1="398" x2="725" y2="422" />
            </g>

            {/* Central Node */}
            <rect
              x="345"
              y="190"
              width="230"
              height="80"
              rx="16"
              fill="#F59E0B"
              stroke="#FDE68A"
              strokeWidth="2"
            />
            <text
              x="460"
              y="224"
              textAnchor="middle"
              fill="#071124"
              fontSize="16"
              fontWeight="800"
            >
              FIMA LEARNING
            </text>
            <text
              x="460"
              y="246"
              textAnchor="middle"
              fill="#0B1936"
              fontSize="11"
              fontWeight="700"
            >
              Ekosistem Belajar SD–SMP Offline &amp; Cloud
            </text>

            {/* Top-Left Branch: Kurikulum & Evaluasi */}
            <rect
              x="45"
              y="58"
              width="300"
              height="82"
              rx="14"
              fill="#132D5E"
              stroke="#38BDF8"
              strokeWidth="1.5"
            />
            <text x="195" y="84" textAnchor="middle" fill="#FBBF24" fontSize="13" fontWeight="700">
              1. Kurikulum &amp; Evaluasi Belajar
            </text>
            <text x="195" y="104" textAnchor="middle" fill="#E2E8F0" fontSize="11">
              Matematika SD–IX · IPA Fisika VII–IX
            </text>
            <text x="195" y="122" textAnchor="middle" fill="#93C5FD" fontSize="10.5">
              Latihan · Kuis · Tryout TKA · Video &amp; Suara Guru
            </text>
            <text x="195" y="28" textAnchor="middle" fill="#93C5FD" fontSize="10" fontWeight="700">
              Fondasi Konsep &amp; Pemecahan Masalah
            </text>

            {/* Top-Right Branch: Eksplorasi & Kontekstual */}
            <rect
              x="575"
              y="58"
              width="300"
              height="82"
              rx="14"
              fill="#132D5E"
              stroke="#38BDF8"
              strokeWidth="1.5"
            />
            <text x="725" y="84" textAnchor="middle" fill="#FBBF24" fontSize="13" fontWeight="700">
              2. Laboratorium &amp; Literasi Sains
            </text>
            <text x="725" y="104" textAnchor="middle" fill="#E2E8F0" fontSize="11">
              5 Simulasi Interaktif (Parabola, Listrik, Gelombang)
            </text>
            <text x="725" y="122" textAnchor="middle" fill="#93C5FD" fontSize="10.5">
              Relasi Kehidupan Nyata · Glosarium A–Z
            </text>
            <text x="725" y="28" textAnchor="middle" fill="#93C5FD" fontSize="10" fontWeight="700">
              Berpikir Kritis, Kreatif &amp; Numerasi
            </text>

            {/* Bottom-Left Branch: Analitik & Dampak */}
            <rect
              x="45"
              y="320"
              width="300"
              height="82"
              rx="14"
              fill="#132D5E"
              stroke="#34D399"
              strokeWidth="1.5"
            />
            <text x="195" y="346" textAnchor="middle" fill="#6EE7B7" fontSize="13" fontWeight="700">
              3. Analitik, Gamifikasi &amp; Riset
            </text>
            <text x="195" y="366" textAnchor="middle" fill="#E2E8F0" fontSize="11">
              Peta Penguasaan Topik · Rekomendasi Adaptif
            </text>
            <text x="195" y="384" textAnchor="middle" fill="#CBD8F0" fontSize="10.5">
              XP, Level, Peringkat · E-Survey Ponpes Ar-Robbani
            </text>
            <text x="195" y="438" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontWeight="700">
              Evaluasi Belajar &amp; Statistik Dampak
            </text>

            {/* Bottom-Right Branch: Akses, Tata Kelola & Layanan */}
            <rect
              x="575"
              y="320"
              width="300"
              height="82"
              rx="14"
              fill="#132D5E"
              stroke="#FBBF24"
              strokeWidth="1.5"
            />
            <text x="725" y="346" textAnchor="middle" fill="#FBBF24" fontSize="13" fontWeight="700">
              4. Tata Kelola &amp; Layanan Publik
            </text>
            <text x="725" y="366" textAnchor="middle" fill="#E2E8F0" fontSize="11">
              Login Tamu / Kode Peserta / Google · Kendali Superadmin
            </text>
            <text x="725" y="384" textAnchor="middle" fill="#CBD8F0" fontSize="10.5">
              Banner Ucapan · Jadwal Shalat · Statistik Negara · Donasi
            </text>
            <text x="725" y="438" textAnchor="middle" fill="#FBBF24" fontSize="10" fontWeight="700">
              Keamanan 8 Pilar &amp; Akses Multi-Perangkat
            </text>
          </svg>
        </div>
      </section>
    </div>
  );
};
