import { useId, type SelectHTMLAttributes } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Label } from './label';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  error?: string;
  options?: readonly SelectOption[];
  placeholder?: string;
}

export function Select({
  id,
  label,
  hint,
  error,
  options,
  placeholder,
  className,
  children,
  ...props
}: SelectProps) {
  const generatedId = useId();
  const selectId = id || generatedId;

  const hintId = hint ? `${selectId}-hint` : undefined;
  const errorId = error ? `${selectId}-error` : undefined;
  const ariaDescribedBy =
    [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className='flex flex-col gap-1.5'>
      {label && <Label htmlFor={selectId}>{label}</Label>}

      <div className='relative'>
        <select
          id={selectId}
          aria-describedby={ariaDescribedBy}
          aria-invalid={!!error}
          className={cn(
            'w-full appearance-none rounded-lg border border-slate-200 bg-white py-2 pr-9 pl-3 text-sm text-slate-900',
            'focus:border-slate-400 focus:ring-2 focus:ring-slate-200 focus:outline-none',
            'disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-50',
            error && 'border-red-500 focus:border-red-500 focus:ring-red-100',
            className,
          )}
          {...props}
        >
          {placeholder !== undefined && <option value=''>{placeholder}</option>}

          {options
            ? options.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                >
                  {option.label}
                </option>
              ))
            : children}
        </select>

        <ChevronDown
          size={16}
          aria-hidden='true'
          className='pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-slate-400'
        />
      </div>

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
