import React, { useId } from 'react';

interface FimaCircleMarkProps {
  className?: string;
  showLearningSubtitle?: boolean;
}

export const FimaCircleMark: React.FC<FimaCircleMarkProps> = ({
  className = 'w-10 h-10',
  showLearningSubtitle = false,
}) => {
  const uid = useId().replace(/:/g, '');
  const bgId = `fimaCircleBg_${uid}`;
  const glowId = `fimaLightGlow_${uid}`;
  const rayGradId = `fimaRayGrad_${uid}`;
  const ringId = `fimaRingGrad_${uid}`;
  const clipId = `fimaCircleClip_${uid}`;

  // 16 radiating light beams spreading from the center outward
  const rayAngles = Array.from({ length: 16 }, (_, i) => i * 22.5);

  return (
    <svg
      viewBox="0 0 128 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={bgId} cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#173873" />
          <stop offset="62%" stopColor="#0B1B3B" />
          <stop offset="100%" stopColor="#060F24" />
        </radialGradient>

        {/* Spreading warm-gold & sky-blue light aura from FIMA */}
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF7D6" stopOpacity="0.62" />
          <stop offset="32%" stopColor="#FBBF24" stopOpacity="0.38" />
          <stop offset="68%" stopColor="#38BDF8" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#0B1936" stopOpacity="0" />
        </radialGradient>

        {/* Radial fade for light rays */}
        <radialGradient id={rayGradId} cx="64" cy="64" r="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.55" />
          <stop offset="48%" stopColor="#FBBF24" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={ringId} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>

        <clipPath id={clipId}>
          <circle cx="64" cy="64" r="57" />
        </clipPath>
      </defs>

      {/* Outer Navy Circle */}
      <circle cx="64" cy="64" r="60" fill={`url(#${bgId})`} />

      {/* Spreading Light & Rays Clipped Inside Circle */}
      <g clipPath={`url(#${clipId})`}>
        {/* Soft luminous radial aura */}
        <circle cx="64" cy="64" r="56" fill={`url(#${glowId})`} />

        {/* Radiating light beams spreading outward (gentle moving 50% opacity layer) */}
        <g
          className="animate-fima-light opacity-50"
          style={{ transformOrigin: '64px 64px' }}
        >
          {rayAngles.map((deg, idx) => {
            const rad = (deg * Math.PI) / 180;
            const x2 = 64 + 58 * Math.cos(rad);
            const y2 = 64 + 58 * Math.sin(rad);
            const isMajor = idx % 2 === 0;
            return (
              <line
                key={deg}
                x1="64"
                y1="64"
                x2={x2.toFixed(1)}
                y2={y2.toFixed(1)}
                stroke={`url(#${rayGradId})`}
                strokeWidth={isMajor ? '3.4' : '1.6'}
                strokeLinecap="round"
              />
            );
          })}
        </g>
      </g>

      {/* Subtle Luminous Outer Circle Ring */}
      <circle
        cx="64"
        cy="64"
        r="57.5"
        stroke={`url(#${ringId})`}
        strokeWidth="2.8"
        strokeOpacity="0.88"
      />

      {/* Custom Geometric Letterforms "FIMA" centered in the light */}
      <g
        transform={
          showLearningSubtitle
            ? 'translate(16, 44) scale(0.94)'
            : 'translate(16, 50) scale(0.94)'
        }
      >
        {/* Subtle luminous halo behind FIMA */}
        <g opacity="0.35">
          <path d="M2 28V7.5L5.5 4H23V8.8H7.2V28H2Z" fill="#FEF08A" />
          <path d="M28.5 4H33.7V28H28.5V4Z" fill="#FEF08A" />
          <path
            d="M40.5 28V4H46.2L54.5 16L62.8 4H68.5V28H63.3V11.8L54.5 24.2L45.7 11.8V28H40.5Z"
            fill="#FEF08A"
          />
          <path d="M74.5 28L84.2 4H90.3L100 28H94.4L87.25 9.6L80.1 28H74.5Z" fill="#FEF08A" />
        </g>

        {/* Crisp FIMA Letters */}
        <path d="M2 28V7.5L5.5 4H23V8.8H7.2V28H2Z" fill="#FFFFFF" />
        <path d="M7.2 14.2H20.5L18.2 18.8H7.2V14.2Z" fill="#FBBF24" />
        <path d="M28.5 4H33.7V28H28.5V4Z" fill="#FFFFFF" />
        <path
          d="M40.5 28V4H46.2L54.5 16L62.8 4H68.5V28H63.3V11.8L54.5 24.2L45.7 11.8V28H40.5Z"
          fill="#FFFFFF"
        />
        <path d="M74.5 28L84.2 4H90.3L100 28H94.4L87.25 9.6L80.1 28H74.5Z" fill="#FFFFFF" />
        <path d="M82.8 19.2H91.7L93.4 23.4H81.1L82.8 19.2Z" fill="#FBBF24" />
      </g>

      {showLearningSubtitle && (
        <text
          x="64"
          y="93"
          textAnchor="middle"
          fill="#E0F2FE"
          fontSize="10.2"
          fontWeight="600"
          fontFamily="Fredoka, Nunito, sans-serif"
          letterSpacing="1.2"
        >
          Learning ID
        </text>
      )}
    </svg>
  );
};

interface FimaLogoProps {
  size?: 'sm' | 'md' | 'lg';
  tone?: 'auto' | 'light';
  animated?: boolean;
  className?: string;
  showPartnerLogos?: boolean;
}

export const FimaLogo: React.FC<FimaLogoProps> = ({
  size = 'md',
  tone = 'auto',
  animated = true,
  className = '',
  showPartnerLogos = false,
}) => {
  const emblemSize =
    size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-14 h-14' : 'w-11 h-11';
  const partnerHeight =
    size === 'sm' ? 'h-6' : size === 'lg' ? 'h-9' : 'h-7 sm:h-8';
  const textSize =
    size === 'sm'
      ? 'text-sm sm:text-base'
      : size === 'lg'
      ? 'text-xl md:text-2xl'
      : 'text-base md:text-lg';
  const sloganSize =
    size === 'sm'
      ? 'text-[9.5px] sm:text-[10.5px]'
      : size === 'lg'
      ? 'text-xs'
      : 'text-[10px] sm:text-[11px]';

  const fimaColor =
    tone === 'light' ? 'text-white' : 'text-[#0B1936] dark:text-white';
  const learningColor =
    tone === 'light'
      ? 'text-[#7DD3FC]'
      : 'text-[#1D4ED8] dark:text-[#38BDF8]';
  const sloganColor =
    tone === 'light'
      ? 'text-[#FDE68A]'
      : 'text-[#354B73] dark:text-[#93C5FD]';

  return (
    <span
      className={`group inline-flex items-center gap-3 sm:gap-3.5 whitespace-nowrap shrink-0 select-none ${className}`}
    >
      <span
        className={`inline-flex shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3 ${
          animated ? 'animate-fima-emblem' : ''
        }`}
      >
        <FimaCircleMark className={`${emblemSize} drop-shadow-[0_2px_10px_rgba(56,189,248,0.3)]`} />
      </span>

      <span className="flex flex-col items-start text-left leading-none">
        <span
          className={`font-display ${textSize} font-bold leading-tight inline-flex items-baseline gap-2 whitespace-nowrap ${
            animated ? 'animate-fima-title' : ''
          }`}
        >
          <span className={`${fimaColor} tracking-[0.09em]`}>FIMA</span>
          <span className={`${learningColor} tracking-[0.04em]`}>Learning</span>
          <span
            className={`tracking-[0.08em] ${
              tone === 'light' ? 'text-[#FBBF24]' : 'text-[#B45309] dark:text-[#FBBF24]'
            }`}
          >
            ID
          </span>
        </span>

        {/* Synchronized luminous beam bar separating FIMA Learning ID and motto */}
        <span
          aria-hidden="true"
          className="relative w-full h-[2px] mt-1 rounded-full overflow-hidden bg-white/15"
        >
          <span
            className={`block h-full w-2/3 rounded-full bg-gradient-to-r from-[#38BDF8] via-[#FBBF24] to-[#38BDF8] ${
              animated ? 'animate-fima-underline' : ''
            }`}
          />
        </span>

        <span
          className={`${sloganSize} ${sloganColor} font-semibold tracking-[0.03em] leading-tight whitespace-nowrap mt-1 ${
            animated ? 'animate-fima-slogan' : ''
          }`}
        >
          Belajar dan Berkarya untuk Indonesia
        </span>
      </span>
      {showPartnerLogos && (
        <>
          <span
            aria-hidden="true"
            className="h-5 w-px bg-[#DCE4F0] dark:bg-[#244073] mx-0.5 shrink-0"
          />
          <img
            src="/assets/aistudio/logo-mhh-transparent.png"
            alt="Logo MHH"
            className={`${partnerHeight} w-auto object-contain shrink-0 opacity-50 hover:opacity-100 transition-opacity duration-300 animate-logo-float-1 dark:drop-shadow-[0_0_2px_rgba(255,255,255,0.45)]`}
          />
          <img
            src="/assets/aistudio/logo-emi-transparent.png"
            alt="Logo Edukasi Motivasi Inspirasi"
            className={`${partnerHeight} w-auto object-contain shrink-0 opacity-50 hover:opacity-100 transition-opacity duration-300 animate-logo-float-2 dark:brightness-150 dark:drop-shadow-[0_0_3px_rgba(255,255,255,0.85)]`}
          />
          <img
            src="/assets/aistudio/logo-fisika-transparent.png"
            alt="Logo Fisika Menyapamu"
            className={`${partnerHeight} w-auto object-contain shrink-0 opacity-50 hover:opacity-100 transition-opacity duration-300 animate-logo-float-3 dark:drop-shadow-[0_0_2px_rgba(255,255,255,0.35)]`}
          />
        </>
      )}
    </span>
  );
};

interface SupportingLogosBarProps {
  variant?: 'card' | 'footer' | 'header';
  className?: string;
}

const WaterWaveBackdrop: React.FC<{ darkSupport?: boolean }> = ({ darkSupport = false }) => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 overflow-hidden"
  >
    {/* Back water wave crest */}
    <svg
      viewBox="0 0 400 48"
      preserveAspectRatio="none"
      className="absolute inset-x-0 bottom-0 w-[200%] h-[82%] animate-water-wave-a"
    >
      <path
        d="M 0 22 Q 50 8, 100 22 T 200 22 T 300 22 T 400 22 L 400 48 L 0 48 Z"
        fill={darkSupport ? 'rgba(56, 189, 248, 0.22)' : 'rgba(125, 211, 252, 0.45)'}
      />
      <path
        d="M 0 22 Q 50 8, 100 22 T 200 22 T 300 22 T 400 22"
        fill="none"
        stroke={darkSupport ? 'rgba(125, 211, 252, 0.4)' : 'rgba(14, 165, 233, 0.38)'}
        strokeWidth="1.4"
      />
    </svg>

    {/* Front water wave crest flowing in opposite direction */}
    <svg
      viewBox="0 0 400 48"
      preserveAspectRatio="none"
      className="absolute inset-x-0 bottom-0 w-[200%] h-[72%] animate-water-wave-b"
    >
      <path
        d="M 0 28 Q 50 38, 100 28 T 200 28 T 300 28 T 400 28 L 400 48 L 0 48 Z"
        fill={darkSupport ? 'rgba(14, 165, 233, 0.26)' : 'rgba(56, 189, 248, 0.36)'}
      />
      <path
        d="M 0 28 Q 50 38, 100 28 T 200 28 T 300 28 T 400 28"
        fill="none"
        stroke={darkSupport ? 'rgba(186, 230, 253, 0.45)' : 'rgba(2, 132, 199, 0.32)'}
        strokeWidth="1.2"
      />
    </svg>
  </div>
);

export const SupportingLogosBar: React.FC<SupportingLogosBarProps> = ({
  variant = 'card',
  className = '',
}) => {
  const logoHeight =
    variant === 'header'
      ? 'h-5 sm:h-6'
      : variant === 'footer'
      ? 'h-7 sm:h-8'
      : 'h-10 sm:h-12';

  if (variant === 'header') {
    return (
      <div
        aria-label="Supporting Partners"
        className={`relative overflow-hidden inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-[#FFFFFF] via-[#F0F9FF] to-[#E0F2FE] border border-[#BAE6FD]/90 px-3 py-1.5 shadow-sm shrink-0 select-none ${className}`}
      >
        <WaterWaveBackdrop />
        <span className="relative z-10 text-[10px] font-bold uppercase tracking-wider text-[#1E3A5F] whitespace-nowrap">
          Supporting:
        </span>
        <div className="relative z-10 flex items-center gap-2.5">
          <img
            src="/assets/aistudio/logo-mhh-transparent.png"
            alt="Supporting Logo MHH"
            className={`${logoHeight} w-auto object-contain shrink-0 block`}
          />
          <img
            src="/assets/aistudio/logo-emi-transparent.png"
            alt="Supporting Logo Edukasi Motivasi Inspirasi"
            className={`${logoHeight} w-auto object-contain shrink-0 block`}
          />
          <img
            src="/assets/aistudio/logo-fisika-transparent.png"
            alt="Supporting Logo Fisika Menyapamu"
            className={`${logoHeight} w-auto object-contain shrink-0 block`}
          />
        </div>
      </div>
    );
  }

  const logos = (
    <div className="relative z-10 flex flex-wrap items-center justify-center sm:justify-start gap-5 sm:gap-7">
      <img
        src="/assets/aistudio/logo-mhh-transparent.png"
        alt="Supporting Logo MHH"
        className={`${logoHeight} w-auto object-contain shrink-0 block dark:drop-shadow-[0_0_2px_rgba(255,255,255,0.45)]`}
      />
      <img
        src="/assets/aistudio/logo-emi-transparent.png"
        alt="Supporting Logo Edukasi Motivasi Inspirasi"
        className={`${logoHeight} w-auto object-contain shrink-0 block dark:brightness-150 dark:drop-shadow-[0_0_3px_rgba(255,255,255,0.85)]`}
      />
      <img
        src="/assets/aistudio/logo-fisika-transparent.png"
        alt="Supporting Logo Fisika Menyapamu"
        className={`${logoHeight} w-auto object-contain shrink-0 block dark:drop-shadow-[0_0_2px_rgba(255,255,255,0.35)]`}
      />
    </div>
  );

  if (variant === 'footer') {
    return (
      <div
        className={`relative overflow-hidden inline-flex flex-wrap items-center gap-3 sm:gap-4 rounded-xl bg-gradient-to-b from-[#FFFFFF] via-[#F0F9FF] to-[#E0F2FE] dark:from-[#0B1936] dark:via-[#0D2147] dark:to-[#0F2957] border border-[#BAE6FD]/90 dark:border-[#1E3A6E] px-4 py-2 ${className}`}
      >
        <WaterWaveBackdrop darkSupport />
        <span className="relative z-10 text-[11px] font-bold uppercase tracking-wider text-[#1E3A5F] dark:text-[#BAE6FD] whitespace-nowrap">
          Supporting:
        </span>
        {logos}
      </div>
    );
  }

  return (
    <section
      aria-label="Supporting Partners"
      className={`rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] px-6 py-4 space-y-3 ${className}`}
    >
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xs font-bold uppercase tracking-widest text-[#4A5B7C] dark:text-[#93C5FD] whitespace-nowrap">
            Supporting
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:inline-block h-6 w-px bg-[#DCE4F0] dark:bg-[#244073]"
          />
        </div>
        <div className="flex-1 flex items-center justify-center sm:justify-start">
          {logos}
        </div>
      </div>

      {/* Subtle Continuous Gliding Logo Track (50% Transparency) */}
      <div
        aria-hidden="true"
        className="overflow-hidden pt-3 border-t border-[#EBF0F7] dark:border-[#1A2D4F]"
      >
        <div className="flex w-max items-center gap-10 animate-logo-marquee opacity-50">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-10 shrink-0 pr-10">
              <FimaCircleMark className="w-7 h-7 shrink-0" />
              <img
                src="/assets/aistudio/logo-mhh-transparent.png"
                alt=""
                className="h-6 w-auto object-contain shrink-0 dark:drop-shadow-[0_0_2px_rgba(255,255,255,0.45)]"
              />
              <img
                src="/assets/aistudio/logo-emi-transparent.png"
                alt=""
                className="h-6 w-auto object-contain shrink-0 dark:brightness-150 dark:drop-shadow-[0_0_3px_rgba(255,255,255,0.85)]"
              />
              <img
                src="/assets/aistudio/logo-fisika-transparent.png"
                alt=""
                className="h-6 w-auto object-contain shrink-0 dark:drop-shadow-[0_0_2px_rgba(255,255,255,0.35)]"
              />
              <FimaCircleMark className="w-7 h-7 shrink-0" />
              <img
                src="/assets/aistudio/logo-mhh-transparent.png"
                alt=""
                className="h-6 w-auto object-contain shrink-0 dark:drop-shadow-[0_0_2px_rgba(255,255,255,0.45)]"
              />
              <img
                src="/assets/aistudio/logo-emi-transparent.png"
                alt=""
                className="h-6 w-auto object-contain shrink-0 dark:brightness-150 dark:drop-shadow-[0_0_3px_rgba(255,255,255,0.85)]"
              />
              <img
                src="/assets/aistudio/logo-fisika-transparent.png"
                alt=""
                className="h-6 w-auto object-contain shrink-0 dark:drop-shadow-[0_0_2px_rgba(255,255,255,0.35)]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface FimaBadgeMarkProps {
  className?: string;
}

export const FimaBadgeMark: React.FC<FimaBadgeMarkProps> = ({ className = 'w-32 h-32' }) => {
  return (
    <div className={`flex items-center justify-center select-none ${className}`} aria-label="Logo FIMA Learning ID">
      <FimaCircleMark className="w-full h-full" showLearningSubtitle />
    </div>
  );
};
