import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'outlined';
  padding?: 'none' | 'small' | 'medium' | 'large';
  children: React.ReactNode;
}

const paddingMap = {
  none: 'p-0',
  small: 'p-3',
  medium: 'p-4',
  large: 'p-6',
};

export function Card({
  variant = 'default',
  padding = 'medium',
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'bg-background-secondary',
        variant === 'default' && [
          'border border-border-primary',
        ],
        variant === 'outlined' && [
          'border border-border-primary',
          'before:absolute before:inset-0 before:border before:border-border-primary before:-m-[2px]',
          'relative',
        ],
        paddingMap[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
} 