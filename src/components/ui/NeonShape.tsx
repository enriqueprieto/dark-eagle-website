import { cn } from '@/utils/cn';

interface NeonShapeProps {
  variant?: 'l-shape' | 'grid' | 'orb';
  className?: string;
}

export function NeonShape({ variant = 'l-shape', className }: NeonShapeProps) {
  if (variant === 'orb') {
    return (
      <div className={cn('pointer-events-none absolute', className)} aria-hidden="true">
        <div className="h-32 w-32 rounded-full bg-gradient-brand opacity-40 blur-3xl" />
      </div>
    );
  }

  if (variant === 'grid') {
    return (
      <div
        className={cn('pointer-events-none absolute inset-0 opacity-30', className)}
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(rgba(76,110,250,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.25) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
    );
  }

  return (
    <svg
      className={cn('pointer-events-none absolute', className)}
      width="120"
      height="120"
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10 110 L10 30 L90 30"
        stroke="url(#neon-gradient)"
        strokeWidth="3"
        strokeLinecap="round"
        filter="url(#glow)"
      />
      <defs>
        <linearGradient id="neon-gradient" x1="10" y1="110" x2="90" y2="30">
          <stop stopColor="#4c6ef5" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  );
}
