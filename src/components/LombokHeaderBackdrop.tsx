import React from 'react';

/**
 * Animated panoramic backdrop showcasing the natural beauty of Lombok:
 * Gunung Rinjani rising behind drifting mountain mist, golden sunrise aura,
 * coastal hills, swaying coconut palms, golden beach sand with lapping seafoam,
 * layered turquoise ocean waves, and a gentle traditional Perahu Jukung.
 */
export const LombokHeaderBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Tropical Lombok dawn-to-deep-sky gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #051128 0%, #0A2044 46%, #133A63 78%, #16516E 100%)',
        }}
      />

      {/* Warm sunrise horizon halo behind Mount Rinjani */}
      <div
        className="absolute left-[32%] -bottom-6 w-72 h-36 rounded-full animate-lombok-sun"
        style={{
          background:
            'radial-gradient(circle at 50% 72%, rgba(253, 224, 71, 0.42) 0%, rgba(245, 158, 11, 0.24) 42%, rgba(56, 189, 248, 0) 75%)',
        }}
      />

      {/* Panoramic SVG Landscape: Gunung Rinjani, Coastal Hills, Beach, Palms & Ocean */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          <linearGradient id="rinjaniGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1E4B6E" stopOpacity="0.96" />
            <stop offset="55%" stopColor="#123855" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#0B243B" stopOpacity="1" />
          </linearGradient>

          <linearGradient id="lombokHillGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0F5257" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#082D3B" stopOpacity="0.98" />
          </linearGradient>

          <linearGradient id="lombokSunDisc" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.65" />
          </linearGradient>

          <linearGradient id="lombokSandGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E6B87D" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#F5D09B" stopOpacity="0.94" />
            <stop offset="100%" stopColor="#D9A066" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* Subtle twinkling stars in upper sky */}
        <g fill="#E0F2FE" opacity="0.55">
          <circle cx="145" cy="18" r="1.1" />
          <circle cx="290" cy="12" r="1.4" />
          <circle cx="480" cy="20" r="1" />
          <circle cx="740" cy="14" r="1.3" />
          <circle cx="965" cy="19" r="1.1" />
          <circle cx="1180" cy="13" r="1.4" />
          <circle cx="1340" cy="22" r="1" />
        </g>

        {/* Rising morning sun peeking beside Mount Rinjani */}
        <g className="animate-lombok-sun" style={{ transformOrigin: '565px 62px' }}>
          <circle cx="565" cy="64" r="22" fill="#FDE047" opacity="0.16" />
          <circle cx="565" cy="64" r="13" fill="url(#lombokSunDisc)" />
        </g>

        {/* Distant Lombok Mountain Ridge & Gunung Rinjani (Caldera + Summit Cone) */}
        <path
          d="M 0 88 L 95 66 L 195 74 L 300 48 L 368 58 L 442 20 L 468 25 L 494 14 L 525 32 L 595 58 L 680 42 L 775 64 L 885 52 L 980 72 L 1090 60 L 1210 74 L 1350 62 L 1440 76 L 1440 120 L 0 120 Z"
          fill="url(#rinjaniGrad)"
        />

        {/* Subtle sunlit ridge highlight on Rinjani slopes */}
        <path
          d="M 494 14 L 525 32 L 595 58 L 548 56 L 510 34 Z"
          fill="#FBBF24"
          opacity="0.22"
        />
        <path
          d="M 442 20 L 468 25 L 494 14 L 478 38 L 452 34 Z"
          fill="#7DD3FC"
          opacity="0.18"
        />

        {/* Drifting soft clouds around Gunung Rinjani */}
        <g className="animate-lombok-cloud-a">
          <ellipse cx="425" cy="40" rx="52" ry="7.5" fill="#E0F2FE" opacity="0.24" />
          <ellipse cx="458" cy="37" rx="34" ry="6" fill="#FFFFFF" opacity="0.2" />
          <ellipse cx="920" cy="44" rx="48" ry="6.5" fill="#E0F2FE" opacity="0.2" />
        </g>
        <g className="animate-lombok-cloud-b">
          <ellipse cx="635" cy="34" rx="58" ry="7" fill="#FEF3C7" opacity="0.22" />
          <ellipse cx="220" cy="46" rx="44" ry="6" fill="#BAE6FD" opacity="0.18" />
          <ellipse cx="1160" cy="42" rx="54" ry="6.5" fill="#E0F2FE" opacity="0.18" />
        </g>

        {/* Mid-ground Lush Tropical Headland & Bukit Merese Silhouettes */}
        <path
          d="M 0 94 Q 110 72, 235 86 T 465 88 Q 575 76, 690 92 L 690 120 L 0 120 Z"
          fill="url(#lombokHillGrad)"
        />
        <path
          d="M 1030 92 Q 1140 72, 1265 82 Q 1365 70, 1440 84 L 1440 120 L 1030 120 Z"
          fill="url(#lombokHillGrad)"
        />

        {/* Golden Sandy Beach Cove (right-center & far left shore) */}
        <path
          d="M 1080 100 Q 1230 90, 1440 96 L 1440 120 L 1045 120 Z"
          fill="url(#lombokSandGrad)"
        />
        <path
          d="M 0 102 Q 115 95, 225 104 L 250 120 L 0 120 Z"
          fill="url(#lombokSandGrad)"
          opacity="0.88"
        />

        {/* Gently Swaying Coconut Palm Trees on Left & Right Lombok Coastlines */}
        {/* Left Palm Cluster */}
        <g transform="translate(150, 99)">
          <path d="M 0 2 Q -4 -18, -10 -34" stroke="#06222E" strokeWidth="3" fill="none" strokeLinecap="round" />
          <g className="animate-lombok-palm" style={{ transformOrigin: '-10px -34px' }}>
            <path d="M -10 -34 Q -28 -40, -34 -28" stroke="#0B3B36" strokeWidth="2.4" fill="none" />
            <path d="M -10 -34 Q -24 -48, -12 -52" stroke="#115E59" strokeWidth="2.2" fill="none" />
            <path d="M -10 -34 Q 8 -46, 16 -34" stroke="#0B3B36" strokeWidth="2.4" fill="none" />
            <path d="M -10 -34 Q 10 -38, 12 -25" stroke="#115E59" strokeWidth="2.2" fill="none" />
            <path d="M -10 -34 Q -22 -28, -26 -18" stroke="#0F766E" strokeWidth="2" fill="none" />
          </g>
        </g>

        {/* Right Palm Cluster */}
        <g transform="translate(1315, 97)">
          <path d="M 0 4 Q 5 -18, 11 -36" stroke="#06222E" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <g className="animate-lombok-palm" style={{ transformOrigin: '11px -36px' }}>
            <path d="M 11 -36 Q 28 -44, 35 -31" stroke="#0B3B36" strokeWidth="2.4" fill="none" />
            <path d="M 11 -36 Q 22 -52, 8 -54" stroke="#115E59" strokeWidth="2.2" fill="none" />
            <path d="M 11 -36 Q -7 -47, -15 -34" stroke="#0B3B36" strokeWidth="2.4" fill="none" />
            <path d="M 11 -36 Q -9 -37, -11 -24" stroke="#115E59" strokeWidth="2.2" fill="none" />
            <path d="M 11 -36 Q 24 -30, 26 -19" stroke="#0F766E" strokeWidth="2" fill="none" />
          </g>
        </g>

        {/* Traditional Lombok Perahu Jukung bobbing peacefully on the bay */}
        <g className="animate-lombok-boat" style={{ transformOrigin: '835px 96px' }}>
          <g transform="translate(820, 88)">
            {/* Outrigger & hull */}
            <path d="M 0 10 Q 16 15, 34 9 L 30 6 L 4 6 Z" fill="#06182C" />
            <line x1="17" y1="7" x2="17" y2="-7" stroke="#FDE68A" strokeWidth="1.2" />
            {/* Triangular lateen sail */}
            <path d="M 17 -7 L 31 6 L 17 5 Z" fill="#FEF3C7" opacity="0.88" />
            <path d="M 17 -5 L 8 5 L 17 5 Z" fill="#F59E0B" opacity="0.8" />
          </g>
        </g>
      </svg>

      {/* Animated Layered Lombok Sea Waves & White Beach Foam */}
      <svg
        viewBox="0 0 1440 42"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 w-[200%] h-[38%] animate-water-wave-a"
      >
        <path
          d="M 0 18 Q 90 6, 180 18 T 360 18 T 540 18 T 720 18 T 900 18 T 1080 18 T 1260 18 T 1440 18 L 1440 42 L 0 42 Z"
          fill="rgba(14, 165, 233, 0.42)"
        />
        <path
          d="M 0 18 Q 90 6, 180 18 T 360 18 T 540 18 T 720 18 T 900 18 T 1080 18 T 1260 18 T 1440 18"
          fill="none"
          stroke="rgba(186, 230, 253, 0.52)"
          strokeWidth="1.5"
        />
      </svg>

      <svg
        viewBox="0 0 1440 42"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 w-[200%] h-[30%] animate-water-wave-b"
      >
        <path
          d="M 0 22 Q 90 32, 180 22 T 360 22 T 540 22 T 720 22 T 900 22 T 1080 22 T 1260 22 T 1440 22 L 1440 42 L 0 42 Z"
          fill="rgba(6, 182, 212, 0.38)"
        />
        <path
          d="M 0 22 Q 90 32, 180 22 T 360 22 T 540 22 T 720 22 T 900 22 T 1080 22 T 1260 22 T 1440 22"
          fill="none"
          stroke="rgba(224, 242, 254, 0.55)"
          strokeWidth="1.4"
          className="animate-lombok-foam"
        />
      </svg>

      {/* Subtle top-left & center readability scrim so header text & nav remain razor-sharp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(5,14,34,0.62) 0%, rgba(7,22,48,0.28) 48%, rgba(5,14,34,0.34) 100%)',
        }}
      />
    </div>
  );
};
