'use client';

import { useEffect, useId, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/cn';

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  side?: 'left' | 'right';
  children: ReactNode;
  footer?: ReactNode;
}

export function Drawer({
  open,
  onClose,
  title,
  description,
  side = 'right',
  children,
  footer,
}: DrawerProps) {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className='fixed inset-0 z-50'>
      <button
        type='button'
        aria-label='Close drawer'
        className='absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]'
        onClick={onClose}
      />

      <section
        role='dialog'
        aria-modal='true'
        aria-labelledby={titleId}
        className={cn(
          'absolute top-0 flex h-full w-[min(20rem,calc(100vw-2rem))]',
          'flex-col bg-white shadow-2xl',
          'animate-in duration-200',
          side === 'left' ? 'left-0' : 'right-0',
        )}
        onClick={(event) => event.stopPropagation()}
      >
        <header className='flex items-start justify-between border-b border-slate-200 px-5 py-4'>
          <div>
            <h2 id={titleId} className='text-base font-semibold text-slate-900'>
              {title}
            </h2>

            {description && (
              <p className='mt-1 text-sm text-slate-500'>{description}</p>
            )}
          </div>

          <Button
            variant='ghost'
            size='icon'
            aria-label='Close drawer'
            onClick={onClose}
          >
            <X size={19} />
          </Button>
        </header>

        <div className='min-h-0 flex-1 overflow-y-auto'>{children}</div>

        {footer && (
          <footer className='border-t border-slate-200 p-4'>{footer}</footer>
        )}
      </section>
    </div>
  );
}
