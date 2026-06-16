import { forwardRef, type ButtonHTMLAttributes } from 'react';
import {
  buttonStyles,
  type ButtonSize,
  type ButtonVariant,
} from '@/components/ui/button-variants';
import { cn } from '@/utils/cn';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', type = 'button', ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(buttonStyles(variant, size), className)}
        {...props}
      />
    );
  },
);

Button.displayName = 'Button';
