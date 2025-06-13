import React from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({
  label,
  error,
  className,
  ...props
}: InputProps) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-semibold text-text-primary">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          className={cn(
            'w-full bg-background-secondary text-text-primary',
            'border border-border-primary',
            'before:absolute before:inset-0 before:border before:border-border-primary before:-m-[2px]',
            'relative px-4 py-3',
            'placeholder:text-text-muted',
            'focus:outline-none focus:ring-0',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            error && 'border-accent-error',
            className
          )}
          {...props}
        />
      </div>
      {error && (
        <p className="text-sm text-accent-error">{error}</p>
      )}
    </div>
  );
} 