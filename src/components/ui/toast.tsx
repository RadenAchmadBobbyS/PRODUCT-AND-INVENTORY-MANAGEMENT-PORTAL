'use client';

import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Info, RotateCcw, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/cn';
import type { ToastItem } from '@/types/common';

interface ToastCardProps<TRetry> {
  toast: ToastItem<TRetry>;
  onDismiss: (id: string) => void;
  onRetry?: (toast: ToastItem<TRetry>) => void;
}

interface ToastViewportProps<TRetry> {
  toasts: readonly ToastItem<TRetry>[];
  onDismiss: (id: string) => void;
  onRetry?: (toast: ToastItem<TRetry>) => void;
}

const VARIANT_CONFIG: Record<
  ToastItem['variant'],
  {
    container: string;
    iconWrapper: string;
    icon: typeof Info;
  }
> = {
  success: {
    container: 'border-emerald-200 bg-white',
    iconWrapper: 'bg-emerald-50 text-emerald-600',
    icon: CheckCircle2,
  },
  error: {
    container: 'border-red-200 bg-white',
    iconWrapper: 'bg-red-50 text-red-600',
    icon: AlertCircle,
  },
  info: {
    container: 'border-slate-200 bg-white',
    iconWrapper: 'bg-blue-50 text-blue-600',
    icon: Info,
  },
};

function ToastCard<TRetry>({
  toast,
  onDismiss,
  onRetry,
}: ToastCardProps<TRetry>) {
  const [paused, setPaused] = useState(false);
  const config = VARIANT_CONFIG[toast.variant];
  const Icon = config.icon;
  const durationMs = toast.variant === 'error' ? 9000 : 4500;

  useEffect(() => {
    if (paused) {
      return;
    }

    const timer = window.setTimeout(() => {
      onDismiss(toast.id);
    }, durationMs);

    return () => window.clearTimeout(timer);
  }, [durationMs, onDismiss, paused, toast.id]);

  return (
    <section
      role={toast.variant === 'error' ? 'alert' : 'status'}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={cn(
        'pointer-events-auto flex items-start gap-3 rounded-xl border p-3.5 shadow-lg transition-all',
        config.container,
      )}
    >
      <div
        className={cn(
          'flex size-8 shrink-0 items-center justify-center rounded-lg',
          config.iconWrapper,
        )}
      >
        <Icon size={17} aria-hidden='true' />
      </div>

      <div className='min-w-0 flex-1'>
        <p className='text-sm font-semibold text-slate-900'>{toast.title}</p>

        {toast.description && (
          <p className='mt-0.5 text-xs leading-5 text-slate-500'>
            {toast.description}
          </p>
        )}

        {toast.retryAction && onRetry && (
          <div className='mt-2.5'>
            <Button variant='danger' size='sm' onClick={() => onRetry(toast)}>
              <RotateCcw size={13} aria-hidden='true' />
              <span>Retry</span>
            </Button>
          </div>
        )}
      </div>

      <Button
        variant='ghost'
        size='icon'
        aria-label='Dismiss notification'
        onClick={() => onDismiss(toast.id)}
        className='shrink-0 p-1 text-slate-400'
      >
        <X size={15} aria-hidden='true' />
      </Button>
    </section>
  );
}

export function ToastViewport<TRetry>({
  toasts,
  onDismiss,
  onRetry,
}: ToastViewportProps<TRetry>) {
  if (toasts.length === 0) {
    return null;
  }

  return (
    <div
      aria-live='polite'
      aria-label='Notifications'
      className='pointer-events-none fixed right-4 bottom-4 z-[70] flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2.5'
    >
      {toasts.map((toast) => (
        <ToastCard
          key={toast.id}
          toast={toast}
          onDismiss={onDismiss}
          onRetry={onRetry}
        />
      ))}
    </div>
  );
}
