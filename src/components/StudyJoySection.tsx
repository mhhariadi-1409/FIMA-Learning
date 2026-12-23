import React, { useState } from 'react';
import { ArrowRight, BookOpen, FlaskConical, Heart, Lightbulb, Smile, Sparkles } from 'lucide-react';

interface StudyJoySectionProps {
  onStartLearning: () => void;
}

type JoyTabId = 'anti-bosan' | 'soal-cerita' | 'praktikum-lokal';

interface JoyTipItem {
  number: string;
  title: string;
  description: string;
  example: string;
}

const JOY_CONTENT: Record<
  JoyTabId,
  {
    heading: string;
    subtitle: string;
    items: JoyTipItem[];
  }
> = {
  'anti-bosan': {
    heading: '5 Rahasia Belajar Matematika & Fisika Tanpa Stres',
    subtitle:
      'Matematika dan Fisika bukan soal siapa yang paling cepat menghafal rumus, tapi siapa yang paling paham ceritanya.',
    items: [
      {
        number: '01',
        title: 'Bayangkan Ceritanya Dulu, Jangan Langsung Rumusnya',
        description:
          'Sebelum melihat huruf seperti x, y, v, atau F, bayangkan benda nyatanya dulu—kantong kelereng, tangga rumah, botol air, atau naik sepeda.',
        example: 'Contoh: Kecepatan bukan sekadar v = s/t, melainkan seberapa jauh kamu melaju dalam 1 detik.',
      },
      {
        number: '02',
        title: 'Mulai dari Angka Kecil (Jangan Takut Angka Ribuan)',
        description:
          'Kalau soal memakai angka besar atau pecahan rumit, coba ganti sebentar dengan angka kecil seperti 2 atau 10 agar logikanya terlihat jelas.',
        example: 'Contoh: Bingung 3/4 dari 240? Coba dulu 1/2 dari 10, polanya sama persis!',
      },
      {
        number: '03',
        title: 'Salah Itu Tanda Otak Sedang Membangun Jalan Baru',
        description:
          'Ilmuwan sekelas Einstein dan Ibnu al-Haytham pun ratusan kali salah hitung. Tidak apa-apa salah saat latihan—cukup cek langkah ke berapa yang meleset.',
        example: 'Setiap soal di FIMA Learning ID punya 5 langkah runut dari Konsep Inti hingga Kesimpulan.',
      },
      {
        number: '04',
        title: 'Belajar 15 Menit Rutin Lebih Hebat daripada 3 Jam Sekaligus',
        description:
          'Otak lebih gampang menyerap 1 bab kecil dengan santai setiap hari daripada dipaksa belajar semalam suntuk menjelang ulangan.',
        example: 'Coba 1 animasi praktikum + 3 soal latihan hari ini, lalu istirahat dengan tenang.',
      },
      {
        number: '05',
        title: 'Coret-Coret & Gambar Sendiri di Kertas',
        description:
          'Jangan mencoba menghitung semua hal di kepala. Menggambar kotak, panah, atau gelas membuat masalah rumit langsung terasa ringan.',
        example: 'Menggambar timbangan membuat soal Aljabar dan PLSV langsung bisa ditebak jawabannya.',
      },
    ],
  },
  'soal-cerita': {
    heading: 'Trik 4 Langkah Mengubah Soal Cerita Panjang Jadi Mudah',
    subtitle:
      'Banyak murid bingung bukan karena tidak bisa berhitung, melainkan bingung menerjemahkan kalimat cerita ke hitungan.',
    items: [
      {
        number: '01',
        title: 'Garis Bawahi Angka & Satuan Pentingnya',
        description:
          'Baca pelan satu kalimat sekali jalan. Lingkari semua angka beserta satuannya (cm, kg, menit, rupiah) agar informasinya tidak terlewat.',
        example: 'Pisahkan "Diketahui" dengan bahasa sendiri, tidak perlu kalimat panjang.',
      },
      {
        number: '02',
        title: 'Tanya pada Diri Sendiri: "Apa yang Sedang Dicari?"',
        description:
          'Selalu baca kalimat terakhir soal lebih dulu untuk mengetahui tujuan akhirnya—apakah mencari harga, luas, waktu, atau gaya.',
        example: 'Tulis singkat: "Dicari = tinggi air setelah 5 menit".',
      },
      {
        number: '03',
        title: 'Hubungkan Langkah demi Langkah Tanpa Loncat',
        description:
          'Pastikan semua satuan sudah seragam (misal menit dengan menit, cm dengan cm) sebelum mulai memasukkan angka ke rumus.',
        example: 'Kalau jarak masih km dan waktu masih detik, samakan dulu ke meter dan detik.',
      },
      {
        number: '04',
        title: 'Uji Masuk Akal Tidaknya Jawaban Akhir',
        description:
          'Sebelum memilih jawaban, tanya dirimu: "Masuk akal nggak hasilnya?". Misalnya kecepatan sepeda anak tidak mungkin 5.000 km/jam!',
        example: 'Kebiasaan mengecek kewajaran angka menyelamatkanmu dari salah hitung seketika.',
      },
    ],
  },
  'praktikum-lokal': {
    heading: 'Ubah Meja Belajar Jadi Lab Seru dengan Barang di Rumah',
    subtitle:
      'Semua 35 bab di FIMA Learning ID dilengkapi animasi praktikum interaktif memakai alat sederhana di sekitar kita.',
    items: [
      {
        number: '01',
        title: 'Botol Air Mineral, Gelas & Garam Dapur',
        description:
          'Cukup dengan botol plastik dilubangi dan gelas air garam, kamu bisa melihat langsung hukum Tekanan Hidrostatis, Massa Jenis, dan Pembiasan Cahaya.',
        example: 'Coba di bab Zat & Perubahannya, Tekanan Zat, serta Cahaya & Optik.',
      },
      {
        number: '02',
        title: 'Koin Rp500, Tutup Botol, Lidi & Penggaris Sekolah',
        description:
          'Barang kecil di kotak pensil bisa dipakai membuktikan Garis Bilangan, Peluang Koin, Tuas Jungkat-Jungkit, hingga Getaran Nada.',
        example: 'Geser penggaris di tepi meja dan dengarkan suaranya berubah tinggi-rendah!',
      },
      {
        number: '03',
        title: 'Kertas Origami, Kardus Bekas & Senter HP',
        description:
          'Kertas lipat menjelaskan Pecahan, Lipatan Pangkat 2ⁿ, Transformasi Geometri, sedangkan senter HP + bola jeruk menjelaskan Siang-Malam Bumi.',
        example: 'Setiap bab di menu Materi sudah memiliki tombol Play/Jeda animasi praktikum.',
      },
    ],
  },
};

export const StudyJoySection: React.FC<StudyJoySectionProps> = ({ onStartLearning }) => {
  const [activeTab, setActiveTab] = useState<JoyTabId>('anti-bosan');
  const current = JOY_CONTENT[activeTab];

  return (
    <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 md:p-8 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#B45309] dark:text-[#FBBF24]">
            <Smile className="w-4 h-4" />
            <span>Sahabat Belajar Tanpa Takut Matematika &amp; Fisika</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-[#0B1730] dark:text-white">
            Tips Belajar Mudah, Runtut &amp; Menyenangkan
          </h2>
          <p className="text-sm text-[#4A5B7C] dark:text-[#CBD8F0] leading-relaxed">
            Tidak ada materi yang melompat! Setiap bab diawali analogi sederhana sehari-hari, alur konsep langkah demi langkah, dan animasi praktikum bahan lokal.
          </p>
        </div>

        <button
          type="button"
          onClick={onStartLearning}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1936] hover:bg-[#132D5E] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer"
        >
          <BookOpen className="w-4 h-4" />
          Coba Praktikum &amp; Materi Sekarang
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Interactive Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#EBF0F7] dark:border-[#1E335A] pb-3">
        <button
          type="button"
          onClick={() => setActiveTab('anti-bosan')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
            activeTab === 'anti-bosan'
              ? 'bg-[#F59E0B] text-[#071124]'
              : 'bg-[#F1F5FB] dark:bg-[#0B162C] text-[#354B73] dark:text-[#CBD8F0] hover:bg-[#E2EAF7] dark:hover:bg-[#172C54]'
          }`}
        >
          <Heart className="w-4 h-4" />
          Tips Anti-Bosan &amp; Anti-Takut
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('soal-cerita')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
            activeTab === 'soal-cerita'
              ? 'bg-[#F59E0B] text-[#071124]'
              : 'bg-[#F1F5FB] dark:bg-[#0B162C] text-[#354B73] dark:text-[#CBD8F0] hover:bg-[#E2EAF7] dark:hover:bg-[#172C54]'
          }`}
        >
          <Lightbulb className="w-4 h-4" />
          Cara Pahami Soal Cerita
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('praktikum-lokal')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
            activeTab === 'praktikum-lokal'
              ? 'bg-[#F59E0B] text-[#071124]'
              : 'bg-[#F1F5FB] dark:bg-[#0B162C] text-[#354B73] dark:text-[#CBD8F0] hover:bg-[#E2EAF7] dark:hover:bg-[#172C54]'
          }`}
        >
          <FlaskConical className="w-4 h-4" />
          Praktikum Sederhana di Rumah
        </button>
      </div>

      {/* Tab Body */}
      <div className="space-y-4">
        <div>
          <h3 className="text-base md:text-lg font-bold text-[#0B1730] dark:text-white">
            {current.heading}
          </h3>
          <p className="text-xs md:text-sm text-[#4A5B7C] dark:text-[#9CB0D4]">
            {current.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {current.items.map((item) => (
            <div
              key={item.number}
              className="rounded-xl bg-[#F8FAFC] dark:bg-[#0B162C] border border-[#DCE4F0] dark:border-[#1E335A] p-4 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono-num text-xs font-bold px-2 py-0.5 rounded-md bg-[#DBEAFE] dark:bg-[#1E3A6E] text-[#1E40AF] dark:text-[#93C5FD]">
                    {item.number}
                  </span>
                  <h4 className="text-sm font-bold text-[#0B1730] dark:text-white leading-snug">
                    {item.title}
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-[#334155] dark:text-[#CBD8F0] leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="pt-2 border-t border-[#E2E8F0] dark:border-[#1E335A] flex items-start gap-1.5 text-xs text-[#0F766E] dark:text-[#5EEAD4]">
                <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>{item.example}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
