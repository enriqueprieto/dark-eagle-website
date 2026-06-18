import { forwardRef, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  theme?: 'dark' | 'light';
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, id, theme = 'dark', ...props }, ref) => {
    const textareaId = id ?? props.name;
    const isLight = theme === 'light';

    return (
      <div className="space-y-2">
        <label
          htmlFor={textareaId}
          className={cn(
            'block text-sm font-medium',
            isLight ? 'text-gray-700' : 'text-gray-300',
          )}
        >
          {label}
        </label>
        <textarea
          ref={ref}
          id={textareaId}
          className={cn(
            'min-h-[120px] w-full resize-y rounded-lg border px-4 py-3 text-sm focus:outline-none focus:ring-1',
            isLight
              ? 'border-gray-300 bg-white text-gray-900 placeholder:text-gray-400 focus:border-brand-500 focus:ring-brand-500'
              : 'border-gray-700 bg-surface-muted text-white placeholder:text-gray-500 focus:border-brand-500 focus:ring-brand-500',
            error && 'border-red-500 focus:border-red-500 focus:ring-red-500',
            className,
          )}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${textareaId}-error` : undefined}
          {...props}
        />
        {error && (
          <p id={`${textareaId}-error`} className="text-sm text-red-400" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  },
);

Textarea.displayName = 'Textarea';
