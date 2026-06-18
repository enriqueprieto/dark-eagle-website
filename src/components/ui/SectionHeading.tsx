import { EyebrowLabel } from '@/components/ui/EyebrowLabel';
import { cn } from '@/utils/cn';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'dark' | 'light';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  theme = 'dark',
  className,
}: SectionHeadingProps) {
  const isLight = theme === 'light';

  return (
    <div
      className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}
    >
      {eyebrow && (
        <div className={cn('mb-4', align === 'center' && 'flex justify-center')}>
          <EyebrowLabel theme={theme}>{eyebrow}</EyebrowLabel>
        </div>
      )}
      <h2
        className={cn(
          'text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl',
          isLight ? 'text-gray-900' : 'text-white',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-4 text-balance text-lg leading-relaxed',
            isLight ? 'text-gray-600' : 'text-gray-400',
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
