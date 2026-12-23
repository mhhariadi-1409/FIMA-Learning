import React from 'react';
import {
  Activity,
  Atom,
  AudioWaveform,
  BarChart3,
  Box,
  Compass,
  Cpu,
  Dices,
  Divide,
  Droplets,
  Gauge,
  Magnet,
  Mountain,
  Orbit,
  Percent,
  Ruler,
  Scale,
  Shapes,
  Sigma,
  Thermometer,
  TrendingUp,
  TriangleRight,
  Zap,
} from 'lucide-react';
import { SubjectId } from '../types';

interface TopicIconProps {
  topicId: string;
  subject: SubjectId;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'card' | 'hero';
  className?: string;
}

/**
 * Custom recognizable Math & Physics SVG symbols where Lucide does not provide
 * an exact textbook glyph (e.g., Pi, Square Root, Parabola, Prism, Pulley).
 */
const MathPiSvg: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M5 7h14" />
    <path d="M9 7v11" />
    <path d="M15 7v8a3 3 0 0 0 3 2.5" />
  </svg>
);

const MathSqrtSvg: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M4 13l2.5 5L11 6h9" />
    <path d="M14.5 11.5l4 5" />
    <path d="M18.5 11.5l-4 5" />
  </svg>
);

const MathParabolaSvg: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M3 19h18" opacity="0.45" />
    <path d="M12 4v17" opacity="0.45" />
    <path d="M5 6c2 11.5 12 11.5 14 0" />
    <circle cx="12" cy="14.6" r="1.4" fill="currentColor" />
  </svg>
);

const MathFxSvg: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M10 6.5c0-1.5 1-2.5 2.4-2.5h1.1" />
    <path d="M10 6.5L8.2 18c-.2 1.2-1 2-2.2 2" />
    <path d="M6.8 11h5.2" />
    <path d="M14.5 11.5l4 5" />
    <path d="M18.5 11.5l-4 5" />
  </svg>
);

const MathPlusMinusSvg: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M12 5v8" />
    <path d="M8 9h8" />
    <path d="M8 18h8" />
  </svg>
);

const MathIntersectLinesSvg: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M4 18L19 6" />
    <path d="M5 6l14 12" />
    <circle cx="11.7" cy="11.8" r="2.2" fill="currentColor" />
  </svg>
);

const MathCylinderSvg: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <ellipse cx="12" cy="6.5" rx="6.5" ry="2.5" />
    <path d="M5.5 6.5v11c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5v-11" />
    <path d="M5.5 17.5c0-1.4 2.9-2.5 6.5-2.5s6.5 1.1 6.5 2.5" strokeDasharray="2 2" opacity="0.6" />
  </svg>
);

const MathSimilarTrianglesSvg: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polygon points="3,18 9,6 15,18" />
    <polygon points="14,18 17.5,10 21,18" />
  </svg>
);

const PhysicsPrismSvg: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M2 13l6.5-1.5" />
    <polygon points="12,4 5.5,18 18.5,18" />
    <path d="M15.8 12.2l6-2.2" stroke="#38BDF8" />
    <path d="M16.5 13.8l5.5 0.5" stroke="#FBBF24" />
    <path d="M17.2 15.4l4.8 2.6" stroke="#FB7185" />
  </svg>
);

const PhysicsPulleySvg: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="12" cy="8" r="4.5" />
    <circle cx="12" cy="8" r="1.2" fill="currentColor" />
    <path d="M7.5 8v10" />
    <path d="M16.5 8v7" />
    <rect x="5" y="18" width="5" height="3" rx="0.8" />
    <path d="M16.5 15l-1.5 2.5h3L16.5 15z" />
  </svg>
);

const renderIconGlyph = (topicId: string, subject: SubjectId, iconClass: string) => {
  switch (topicId) {
    // Matematika SD & SMP
    case 'mtk-sd-0-dasar':
      return <Divide className={iconClass} />;
    case 'mtk-vii-1-bilangan-bulat':
      return <MathPlusMinusSvg className={iconClass} />;
    case 'mtk-vii-2-bilangan-rasional':
      return <Percent className={iconClass} />;
    case 'mtk-vii-aljabar':
      return <Sigma className={iconClass} />;
    case 'mtk-viii-3-plsv-ptlsv':
      return <Scale className={iconClass} />;
    case 'mtk-vii-3-rasio':
      return <Compass className={iconClass} />;
    case 'mtk-vii-garis-sudut-bangun':
      return <Shapes className={iconClass} />;
    case 'mtk-vii-penyajian-data':
      return <BarChart3 className={iconClass} />;
    case 'mtk-viii-1-pangkat-akar':
      return <MathSqrtSvg className={iconClass} />;
    case 'mtk-viii-pola-barisan':
      return <Sigma className={iconClass} />;
    case 'mtk-viii-relasi-fungsi':
      return <MathFxSvg className={iconClass} />;
    case 'mtk-viii-garis-lurus':
      return <TrendingUp className={iconClass} />;
    case 'mtk-ix-1-spldv':
      return <MathIntersectLinesSvg className={iconClass} />;
    case 'mtk-viii-2-pythagoras':
      return <TriangleRight className={iconClass} />;
    case 'mtk-viii-lingkaran':
      return <MathPiSvg className={iconClass} />;
    case 'mtk-viii-bangun-ruang-datar':
      return <Box className={iconClass} />;
    case 'mtk-viii-statistika':
      return <BarChart3 className={iconClass} />;
    case 'mtk-ix-3-fungsi-kuadrat':
      return <MathParabolaSvg className={iconClass} />;
    case 'mtk-ix-transformasi':
      return <Compass className={iconClass} />;
    case 'mtk-ix-kesebangunan':
      return <MathSimilarTrianglesSvg className={iconClass} />;
    case 'mtk-ix-2-bangun-ruang':
      return <MathCylinderSvg className={iconClass} />;
    case 'mtk-smp-6-statistika-peluang':
      return <Dices className={iconClass} />;

    // Fisika SMP
    case 'fis-vii-1-sains-pengukuran':
      return <Ruler className={iconClass} />;
    case 'fis-vii-2-zat-perubahannya':
      return <Atom className={iconClass} />;
    case 'fis-smp-1-pengukuran-kalor':
      return <Thermometer className={iconClass} />;
    case 'fis-smp-2-gerak-newton':
      return <Gauge className={iconClass} />;
    case 'fis-vii-bumi-tata-surya':
      return <Orbit className={iconClass} />;
    case 'fis-smp-3-usaha-pesawat':
      return <PhysicsPulleySvg className={iconClass} />;
    case 'fis-viii-gerak-sistem-tubuh':
      return <Activity className={iconClass} />;
    case 'fis-smp-4-tekanan-gelombang':
      return <AudioWaveform className={iconClass} />;
    case 'fis-smp-5-cahaya-optik':
      return <PhysicsPrismSvg className={iconClass} />;
    case 'fis-viii-6-struktur-bumi':
      return <Mountain className={iconClass} />;
    case 'fis-ix-tekanan-zat':
      return <Droplets className={iconClass} />;
    case 'fis-ix-listrik-statis':
      return <Zap className={iconClass} />;
    case 'fis-smp-6-listrik':
      return <Cpu className={iconClass} />;
    case 'fis-ix-kemagnetan':
      return <Magnet className={iconClass} />;

    default:
      return subject === 'matematika' ? (
        <MathPiSvg className={iconClass} />
      ) : (
        <Atom className={iconClass} />
      );
  }
};

export const TopicIcon: React.FC<TopicIconProps> = ({
  topicId,
  subject,
  size = 'md',
  variant = 'card',
  className = '',
}) => {
  const containerSize =
    size === 'sm'
      ? 'w-9 h-9 rounded-lg'
      : size === 'lg'
      ? 'w-12 h-12 rounded-xl'
      : 'w-11 h-11 rounded-xl';
  const iconSize =
    size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-6 h-6' : 'w-5 h-5';

  const palette =
    variant === 'hero'
      ? subject === 'matematika'
        ? 'bg-[#132D5E] border border-[#38BDF8]/45 text-[#38BDF8]'
        : 'bg-[#2A2110] border border-[#FBBF24]/45 text-[#FBBF24]'
      : subject === 'matematika'
      ? 'bg-[#EEF4FF] dark:bg-[#10264C] border border-[#C7DAFA] dark:border-[#244A85] text-[#1D4ED8] dark:text-[#38BDF8]'
      : 'bg-[#FFFBEB] dark:bg-[#241B0D] border border-[#FDE68A] dark:border-[#5C4415] text-[#B45309] dark:text-[#FBBF24]';

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 ${containerSize} ${palette} ${className}`}
      aria-hidden="true"
    >
      {renderIconGlyph(topicId, subject, iconSize)}
    </span>
  );
};

/**
 * Animated recognizable Mathematics & Physics symbols layered delicately inside
 * the header background so the scientific theme comes alive without cluttering navigation.
 */
export const HeaderMathPhysicsBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Left-center Math Pi & Sigma */}
      <div className="hidden sm:flex items-center justify-center absolute left-[24%] top-2 text-[#38BDF8] animate-header-drift-a">
        <MathPiSvg className="w-5 h-5" />
      </div>

      <div className="hidden lg:flex items-center justify-center absolute left-[34%] bottom-1.5 text-[#7DD3FC] animate-header-drift-b">
        <Sigma className="w-4 h-4" />
      </div>

      {/* Center Parabola & Right Triangle (Pythagoras) */}
      <div className="hidden md:flex items-center justify-center absolute left-[46%] top-1.5 text-[#38BDF8] animate-header-drift-b">
        <MathParabolaSvg className="w-5 h-5" />
      </div>

      <div className="hidden xl:flex items-center justify-center absolute left-[57%] bottom-2 text-[#FBBF24] animate-header-drift-a">
        <TriangleRight className="w-4 h-4" />
      </div>

      {/* Physics Atom, Magnet, Wave & Prism Icons */}
      <div className="hidden md:flex items-center justify-center absolute right-[28%] top-2 text-[#38BDF8] animate-header-orbit">
        <Atom className="w-5 h-5 opacity-45" />
      </div>

      <div className="hidden lg:flex items-center justify-center absolute right-[19%] bottom-1.5 text-[#FBBF24] animate-header-drift-a">
        <Magnet className="w-4 h-4" />
      </div>

      <div className="hidden sm:flex items-center justify-center absolute right-[11%] top-2 text-[#FDE68A] animate-header-drift-b">
        <PhysicsPrismSvg className="w-5 h-5" />
      </div>

      <div className="hidden xl:flex items-center justify-center absolute right-[4%] bottom-2 text-[#38BDF8] animate-header-drift-a">
        <AudioWaveform className="w-4 h-4" />
      </div>
    </div>
  );
};
