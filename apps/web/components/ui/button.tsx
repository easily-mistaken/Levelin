import React from 'react';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  size?: 'small' | 'medium' | 'large';
  fullWidth?: boolean;
  loading?: boolean;
  children: React.ReactNode;
}

const sizeMap = {
  small: 'px-3 py-2 text-sm',
  medium: 'px-4 py-2.5 text-base',
  large: 'px-6 py-3 text-lg',
};

export function Button({
  variant = 'primary',
  size = 'medium',
  fullWidth = false,
  loading = false,
  className,
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'relative font-semibold transition-colors duration-200',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variant === 'primary' && [
          'bg-text-primary text-background-primary',
          'hover:bg-text-primary/90',
          'active:bg-text-primary/80',
        ],
        variant === 'secondary' && [
          'bg-background-secondary text-text-primary',
          'border border-border-primary',
          'hover:bg-background-secondary/80',
          'active:bg-background-secondary/70',
        ],
        sizeMap[size],
        fullWidth && 'w-full',
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <Loader2 className="h-5 w-5 animate-spin" />
        </div>
      ) : null}
      <span className={cn(loading && 'invisible')}>{children}</span>
    </button>
  );
} 