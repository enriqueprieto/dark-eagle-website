import { cn } from '@/utils/cn';

interface EyebrowLabelProps {
  children: string;
  className?: string;
  theme?: 'dark' | 'light';
  accent?: 'brand' | 'black';
}

export function EyebrowLabel({
  children,
  className,
  theme = 'dark',
  accent = 'brand',
}: EyebrowLabelProps) {
  return (
    <p
      className={cn(
        'inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest',
        theme === 'light' ? 'text-gray-600' : 'text-gray-400',
        className,
      )}
    >
      <span
        className={cn(
          'inline-block h-2 w-2 shrink-0',
          accent === 'black' ? 'bg-black' : 'bg-brand-500',
        )}
        aria-hidden="true"
      />
      {children}
    </p>
  );
}
