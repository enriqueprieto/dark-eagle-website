import { cn } from '@/utils/cn';

type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'ghost'
  | 'outline'
  | 'white'
  | 'black'
  | 'gradient';
type ButtonSize = 'sm' | 'md' | 'lg';

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-gradient-brand text-white hover:opacity-90 focus-visible:ring-brand-500',
  gradient: 'bg-gradient-brand text-white hover:opacity-90 focus-visible:ring-brand-500',
  secondary: 'bg-surface-muted text-white hover:bg-white/10',
  ghost: 'text-gray-300 hover:bg-white/5 hover:text-white',
  outline: 'border border-white/30 text-white hover:border-white hover:bg-white/5',
  white: 'bg-white text-black hover:bg-gray-100 focus-visible:ring-white',
  black: 'bg-black text-white hover:bg-gray-900 focus-visible:ring-black',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-9 px-5 text-sm',
  md: 'h-11 px-6 text-sm',
  lg: 'h-12 px-8 text-sm font-semibold',
};

export type { ButtonVariant, ButtonSize };

export function buttonStyles(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
) {
  return cn(
    'inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:pointer-events-none disabled:opacity-50',
    variantStyles[variant],
    sizeStyles[size],
  );
}
