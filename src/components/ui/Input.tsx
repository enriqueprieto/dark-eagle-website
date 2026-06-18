import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  theme?: 'dark' | 'light';
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, theme = 'dark', ...props }, ref) => {
    const inputId = id ?? props.name;
    const isLight = theme === 'light';

    return (
      <div className="space-y-2">
        <label
          htmlFor={inputId}
          className={cn(
            'block text-sm font-medium',
            isLight ? 'text-gray-700' : 'text-gray-300',
          )}
        >
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'w-full rounded-lg border px-4 py-3 text-sm focus:outline-none focus:ring-1',
            isLight
              ? 'border-gray-300 bg-white text-gray-900 placeholder:text-gray-400 focus:border-brand-500 focus:ring-brand-500'
              : 'border-gray-700 bg-surface-muted text-white placeholder:text-gray-500 focus:border-brand-500 focus:ring-brand-500',
            error && 'border-red-500 focus:border-red-500 focus:ring-red-500',
            className,
          )}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...props}
        />
        {error && (
          <p id={`${inputId}-error`} className="text-sm text-red-400" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';
