import { useId, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
import { Label } from './label';

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  description?: string;
  error?: string;
}

export function Checkbox({
  id,
  label,
  description,
  error,
  className,
  ...props
}: CheckboxProps) {
  const generatedId = useId();
  const checkboxId = id ?? generatedId;

  const descriptionId = description ? `${checkboxId}-description` : undefined;
  const errorId = error ? `${checkboxId}-error` : undefined;
  const ariaDescribedBy =
    [descriptionId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className='flex flex-col gap-1'>
      <div className='flex items-start gap-3'>
        <input
          id={checkboxId}
          type='checkbox'
          aria-invalid={!!error}
          aria-describedby={ariaDescribedBy}
          className={cn(
            'mt-0.5 size-4 shrink-0 rounded border-slate-300 accent-slate-900',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400',
            'focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
            error && 'ring-2 ring-red-200',
            className,
          )}
          {...props}
        />

        <div className='min-w-0'>
          <Label htmlFor={checkboxId} className='cursor-pointer'>
            {label}
          </Label>

          {description && (
            <p
              id={descriptionId}
              className='mt-1 text-xs leading-5 text-slate-500'
            >
              {description}
            </p>
          )}
        </div>
      </div>

      {error && (
        <p id={errorId} className='pl-7 text-xs text-red-500'>
          {error}
        </p>
      )}
    </div>
  );
}
