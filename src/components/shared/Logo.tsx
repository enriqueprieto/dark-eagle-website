import logoSrc from '@/assets/logo_dark_eagle.png';
import { cn } from '@/utils/cn';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeStyles = {
  sm: 'h-8',
  md: 'h-10',
  lg: 'h-12',
} as const;

export function Logo({ className, size = 'md' }: LogoProps) {
  return (
    <img
      src={logoSrc}
      alt="Dark Eagle Cyber"
      className={cn('w-auto object-contain', sizeStyles[size], className)}
      width={120}
      height={48}
      decoding="async"
    />
  );
}
