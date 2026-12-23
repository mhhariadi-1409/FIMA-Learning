import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { GreetingBannerItem } from '../types';

interface GreetingCarouselBannerProps {
  banners: GreetingBannerItem[];
  onStartLearning?: () => void;
}

export const GreetingCarouselBanner: React.FC<GreetingCarouselBannerProps> = ({
  banners,
  onStartLearning,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const safeBanners = banners.length > 0 ? banners : [];
  const count = safeBanners.length;
  const clampedIndex = count > 0 ? activeIndex % count : 0;

  useEffect(() => {
    if (count <= 1 || isPaused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [count, isPaused]);

  if (count === 0) return null;

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + count) % count);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % count);

  return (
    <section
      aria-label="Ucapan Selamat FIMA Learning ID"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative rounded-2xl overflow-hidden border border-[#DCE4F0] dark:border-[#1E335A] bg-[#0B1936]"
    >
      <div className="relative overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${clampedIndex * 100}%)` }}
        >
          {safeBanners.map((banner, idx) => {
            const isBroken = !!failedImages[banner.id];
            return (
              <div
                key={banner.id}
                className="w-full shrink-0 relative h-56 sm:h-64 md:h-72 bg-gradient-to-br from-[#0F2347] via-[#132D5E] to-[#071124]"
              >
                {!isBroken ? (
                  <img
                    src={banner.imageUrl}
                    alt={banner.title}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [banner.id]: true }))
                    }
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#132D5E] to-[#071124]">
                    <Sparkles className="w-12 h-12 text-[#FBBF24]/50" />
                  </div>
                )}

                <div
                  className={`absolute inset-0 bg-gradient-to-t from-[#060E20]/95 via-[#071124]/55 to-[#071124]/15 flex flex-col justify-end py-5 sm:py-7 md:py-8 ${
                    count > 1 ? 'px-14 sm:px-16' : 'px-5 sm:px-7 md:px-8'
                  }`}
                >
                  <div className="max-w-3xl space-y-2 text-white">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#FBBF24]">
                      <span>{banner.categoryLabel || 'Ucapan Selamat'}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num text-[#CBD8F0]">
                        {idx + 1} / {count}
                      </span>
                    </div>

                    <h2 className="text-lg sm:text-2xl md:text-3xl font-extrabold leading-snug text-balance">
                      {banner.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-[#E2E8F0] leading-relaxed line-clamp-2 max-w-2xl">
                      {banner.message}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Ucapan sebelumnya"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-xl bg-[#071124]/70 hover:bg-[#071124]/90 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Ucapan berikutnya"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-xl bg-[#071124]/70 hover:bg-[#071124]/90 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {/* Bottom Slide Dots & Optional Action Bar */}
      <div className="bg-[#081329] border-t border-[#1E3A6E] px-5 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {safeBanners.map((b, i) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setActiveIndex(i)}
              aria-label={`Lihat ucapan ${i + 1}: ${b.title}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                i === clampedIndex
                  ? 'w-7 bg-[#F59E0B]'
                  : 'w-2.5 bg-[#334E82] hover:bg-[#5B7EC2]'
              }`}
            />
          ))}
        </div>

        {onStartLearning && (
          <button
            type="button"
            onClick={onStartLearning}
            className="text-xs font-semibold text-[#93C5FD] hover:text-white whitespace-nowrap cursor-pointer"
          >
            Lanjutkan Belajar Materi →
          </button>
        )}
      </div>
    </section>
  );
};
