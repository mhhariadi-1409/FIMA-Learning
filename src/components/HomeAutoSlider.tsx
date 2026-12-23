import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  Pause,
  Play,
  QrCode,
  Quote,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

interface HomeAutoSliderProps {
  onOpenDonation: () => void;
  onStartLearning: () => void;
}

interface SliderCardItem {
  id: 'motivasi' | 'video-simulasi' | 'donasi-ovo';
  tag: string;
  title: string;
  description: string;
  highlightNote: string;
  ctaLabel: string;
  actionType: 'materi' | 'donasi';
  accentBg: string;
}

const SLIDE_ITEMS: SliderCardItem[] = [
  {
    id: 'motivasi',
    tag: 'Penyemangat Belajar Mandiri',
    title: 'Pahami Konsep Dasar Hari Ini, Taklukkan Soal TKA dengan Percaya Diri.',
    description:
      'Setiap soal Matematika dan IPA Fisika memiliki alur yang jelas bila dikerjakan bertahap. Mulai dari Pengantar SD, ikuti langkah penyelesaian berurutan, dan latih terus pemahamanmu kapan saja.',
    highlightNote: 'Belajar runut dari konsep dasar hingga aplikasi nyata.',
    ctaLabel: 'Mulai Pelajari Materi',
    actionType: 'materi',
    accentBg: 'from-[#0B1936] via-[#132D5E] to-[#1D4ED8]',
  },
  {
    id: 'video-simulasi',
    tag: 'Pembahasan Bertahap & Lab Simulasi',
    title: 'Ingat Kembali Konsep Kunci Sebelum Menghitung di Setiap Langkah.',
    description:
      'Setiap soal dilengkapi pengingat konsep yang perlu diingat, rumus acuan, suara narasi standar berbahasa Indonesia yang jelas, serta simulasi visual interaktif Matematika dan Fisika.',
    highlightNote: 'Lengkap untuk pengantar SD hingga SMP Kelas VII–IX.',
    ctaLabel: 'Lihat Daftar Materi',
    actionType: 'materi',
    accentBg: 'from-[#0B1936] via-[#153A5B] to-[#0284C7]',
  },
  {
    id: 'donasi-ovo',
    tag: 'Donasi Sukarela · Akun OVO / QRIS',
    title: 'Dukung FIMA Learning ID Tetap Gratis & Bebas Iklan Melalui Donasi OVO.',
    description:
      'Donasi bersifat 100% sukarela tanpa paksaan. Kontribusi Anda membantu menjaga server pembelajaran, video pembahasan bertahap, serta simulasi interaktif tetap terbuka bagi pelajar di seluruh pelosok.',
    highlightNote: 'Bisa scan QR Code langsung atau unggah QR OVO.',
    ctaLabel: 'Donasi via OVO Sekarang',
    actionType: 'donasi',
    accentBg: 'from-[#0B1936] via-[#271C54] to-[#4C1D95]',
  },
];

const MOTIVATIONAL_QUOTES: { quote: string; author: string }[] = [
  {
    quote:
      'Tidak ada soal yang terlalu sulit ketika dipecah menjadi langkah-langkah kecil yang jelas dan runut.',
    author: 'Pesan Belajar FIMA Learning ID',
  },
  {
    quote:
      'Matematika melatih ketelitian bernalar; Fisika mengajarkan cara alam semesta bekerja. Keduanya adalah kunci masa depanmu.',
    author: 'Sahabat Edukasi · Motivasi · Inspirasi',
  },
  {
    quote:
      'Belajar mandiri 20 menit setiap hari dengan konsisten jauh lebih kuat daripada belajar tergesa-gesa semalam.',
    author: 'Fisika Menyapamu · FIMA',
  },
  {
    quote:
      'Ketika kamu memahami konsep dasarnya, ribuan variasi soal ujian TKA akan terasa jauh lebih mudah.',
    author: 'Komunitas Guru & Pembelajar FIMA',
  },
  {
    quote:
      'Ilmu yang dipelajari dengan sabar dan dibagikan dengan ikhlas menjadi cahaya bagi diri sendiri dan sesama.',
    author: 'Semangat Pelajar Indonesia',
  },
];

const AUTO_SLIDE_INTERVAL_MS = 5500;

export const HomeAutoSlider: React.FC<HomeAutoSliderProps> = ({
  onOpenDonation,
  onStartLearning,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!isAutoPlay || isHovered) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDE_ITEMS.length);
      setQuoteIndex((prev) => (prev + 1) % MOTIVATIONAL_QUOTES.length);
    }, AUTO_SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isAutoPlay, isHovered]);

  const activeSlide = SLIDE_ITEMS[activeIndex];
  const activeQuote = MOTIVATIONAL_QUOTES[quoteIndex];

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + SLIDE_ITEMS.length) % SLIDE_ITEMS.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % SLIDE_ITEMS.length);
  };

  const handleSlideCta = (slide: SliderCardItem) => {
    if (slide.actionType === 'materi') {
      onStartLearning();
    } else {
      onOpenDonation();
    }
  };

  return (
    <section
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="rounded-2xl overflow-hidden border border-[#DCE4F0] dark:border-[#1E335A] bg-white dark:bg-[#0E1B33] shadow-sm"
      aria-label="Sorotan Motivasi Belajar dan Donasi Sukarela OVO"
    >
      {/* Top Auto-Sliding Showcase */}
      <div
        className={`relative bg-gradient-to-br ${activeSlide.accentBg} text-white p-6 md:p-8 transition-colors duration-500`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#FDE68A]">
            {activeSlide.actionType === 'materi' ? (
              <Sparkles className="w-4 h-4 text-[#FBBF24]" />
            ) : (
              <QrCode className="w-4 h-4 text-[#FBBF24]" />
            )}
            <span>{activeSlide.tag}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono-num text-[11px] text-[#CBD8F0]">
              {activeIndex + 1} / {SLIDE_ITEMS.length}
            </span>
            <button
              type="button"
              onClick={() => setIsAutoPlay((v) => !v)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-white transition-colors cursor-pointer"
              title={isAutoPlay ? 'Jeda geser otomatis' : 'Aktifkan geser otomatis'}
            >
              {isAutoPlay ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              {isAutoPlay ? 'Geser Otomatis' : 'Dijeda'}
            </button>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Tampilan sebelumnya"
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Tampilan berikutnya"
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-2.5">
            <h2 className="text-xl md:text-2xl font-extrabold leading-snug text-white">
              {activeSlide.title}
            </h2>
            <p className="text-sm text-[#DCE7FA] leading-relaxed">
              {activeSlide.description}
            </p>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FDE68A] pt-1">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>{activeSlide.highlightNote}</span>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-end gap-2.5">
            <button
              type="button"
              onClick={() => handleSlideCta(activeSlide)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#071124] text-xs md:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors"
            >
              {activeSlide.actionType === 'materi' ? (
                <BookOpen className="w-4 h-4" />
              ) : (
                <HeartHandshake className="w-4 h-4" />
              )}
              <span>{activeSlide.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Slide Selector Tabs */}
        <div className="mt-5 pt-4 border-t border-white/15 flex flex-wrap items-center gap-1.5">
          {SLIDE_ITEMS.map((item, idx) => {
            const isCurrent = idx === activeIndex;
            const shortLabel =
              item.id === 'motivasi'
                ? 'Semangat Belajar'
                : item.id === 'video-simulasi'
                ? 'Pembahasan & Simulasi'
                : 'Donasi OVO';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  isCurrent
                    ? 'bg-white text-[#0B1936]'
                    : 'bg-white/10 text-[#DCE7FA] hover:bg-white/20'
                }`}
              >
                {shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Persistent Motivational Study Quote Strip */}
      <div className="px-6 py-4 bg-[#F8FAFC] dark:bg-[#091428] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <Quote className="w-5 h-5 text-[#D97706] dark:text-[#FBBF24] shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <p className="text-xs sm:text-sm font-semibold text-[#0B1730] dark:text-white leading-relaxed">
              &ldquo;{activeQuote.quote}&rdquo;
            </p>
            <p className="text-[11px] text-[#4A5B7C] dark:text-[#9CB0D4]">
              {activeQuote.author}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setQuoteIndex((prev) => (prev + 1) % MOTIVATIONAL_QUOTES.length)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#132544] border border-[#DCE4F0] dark:border-[#244073] text-[11px] font-semibold text-[#354B73] dark:text-[#CBD8F0] hover:border-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RefreshCw className="w-3 h-3" />
          Kalimat Penyemangat Lain
        </button>
      </div>
    </section>
  );
};
