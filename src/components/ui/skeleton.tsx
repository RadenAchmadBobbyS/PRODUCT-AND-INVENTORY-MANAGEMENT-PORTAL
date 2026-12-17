import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'circular' | 'rectangular';
}

const variantStyles: Record<NonNullable<SkeletonProps['variant']>, string> = {
  text: 'h-4 w-full rounded-md',
  circular: 'size-10 rounded-full',
  rectangular: 'min-h-20 w-full rounded-xl',
};

export function Skeleton({
  variant = 'rectangular',
  className,
  ...props
}: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-pulse bg-slate-200',
        variantStyles[variant],
        className,
      )}
      {...props}
    />
  );
}
