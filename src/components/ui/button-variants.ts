import { cn } from '@/utils/cn';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-brand-600 text-white hover:bg-brand-500 focus-visible:ring-brand-500',
  secondary: 'bg-surface-muted text-white hover:bg-gray-700',
  ghost: 'text-gray-300 hover:bg-surface-muted hover:text-white',
  outline: 'border border-gray-700 text-gray-200 hover:border-brand-500 hover:text-white',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-base',
};

export type { ButtonVariant, ButtonSize };

export function buttonStyles(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
) {
  return cn(
    'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:pointer-events-none disabled:opacity-50',
    variantStyles[variant],
    sizeStyles[size],
  );
}
