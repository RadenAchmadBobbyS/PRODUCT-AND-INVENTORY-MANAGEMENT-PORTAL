'use client';

import { useEffect, useId } from 'react';
import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  loading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !loading) {
        onCancel();
      }
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, loading, onCancel]);

  if (!open) return null;

  return (
    <div
      className='fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-[2px]'
      onClick={() => {
        if (!loading) onCancel();
      }}
    >
      <section
        role='alertdialog'
        aria-modal='true'
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className='w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl'
        onClick={(event) => event.stopPropagation()}
      >
        <div className='flex size-11 items-center justify-center rounded-xl bg-red-50 text-red-600'>
          <AlertTriangle size={22} />
        </div>

        <h2
          id={titleId}
          className='mt-4 text-lg font-semibold text-slate-900'
        >
          {title}
        </h2>

        <p
          id={descriptionId}
          className='mt-2 text-sm leading-6 text-slate-500'
        >
          {description}
        </p>

        <div className='mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end'>
          <Button variant='outline' onClick={onCancel} disabled={loading}>
            {cancelLabel}
          </Button>

          <Button variant='danger' onClick={onConfirm} disabled={loading}>
            {loading ? 'Processing...' : confirmLabel}
          </Button>
        </div>
      </section>
    </div>
  );
}
