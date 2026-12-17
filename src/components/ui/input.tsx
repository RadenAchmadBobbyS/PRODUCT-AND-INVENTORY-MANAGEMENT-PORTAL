import { useId, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
import { Label } from './label';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export function Input({
  id,
  label,
  hint,
  error,
  className,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id || generatedId;

  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  const ariaDescribedBy =
    [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className='flex flex-col gap-1.5'>
      {label && <Label htmlFor={inputId}>{label}</Label>}

      <input
        id={inputId}
        aria-describedby={ariaDescribedBy}
        aria-invalid={!!error}
        className={cn(
          'w-full rounded-lg border border-slate-200 px-3 py-2 text-sm',
          'placeholder:text-slate-400 focus:outline-none focus:ring-2',
          'focus:border-slate-400 focus:ring-slate-200',
          'disabled:cursor-not-allowed disabled:opacity-50',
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
