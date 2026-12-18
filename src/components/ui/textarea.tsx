import { useId, type ComponentProps } from 'react';
import { cn } from '@/lib/cn';
import { Label } from './label';

interface TextareaProps extends ComponentProps<'textarea'> {
  label?: string;
  hint?: string;
  error?: string;
}

export function Textarea({
  id,
  label,
  hint,
  error,
  className,
  rows = 4,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id || generatedId;

  const hintId = hint ? `${textareaId}-hint` : undefined;
  const errorId = error ? `${textareaId}-error` : undefined;
  const ariaDescribedBy =
    [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className='flex flex-col gap-1.5'>
      {label && <Label htmlFor={textareaId}>{label}</Label>}

      <textarea
        id={textareaId}
        rows={rows}
        aria-describedby={ariaDescribedBy}
        aria-invalid={!!error}
        className={cn(
          'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900',
          'placeholder:text-slate-400 focus:border-slate-400 focus:ring-2 focus:ring-slate-200 focus:outline-none',
          'disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-50',
          error && 'border-red-500 focus:border-red-500 focus:ring-red-100',
          className,
        )}
        {...props}
      />

      {hint && !error && (
        <p id={hintId} className='text-xs text-slate-500'>
          {hint}
        </p>
      )}

      {error && (
        <p id={errorId} className='text-xs text-red-500'>
          {error}
        </p>
      )}
    </div>
  );
}
