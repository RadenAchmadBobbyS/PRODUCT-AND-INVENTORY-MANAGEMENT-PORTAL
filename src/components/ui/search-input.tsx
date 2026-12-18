'use client';

import type { InputHTMLAttributes } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Button } from './button';
import { Input } from './input';

interface SearchInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> {
  value: string;
  onChange: (value: string) => void;
  onClear?: () => void;
  containerClassName?: string;
}

export function SearchInput({
  value,
  onChange,
  onClear,
  containerClassName,
  className,
  placeholder = 'Search...',
  'aria-label': ariaLabel = 'Search',
  ...props
}: SearchInputProps) {
  const handleClear = () => {
    if (onClear) {
      onClear();
      return;
    }
    onChange('');
  };

  return (
    <div className={cn('relative', containerClassName)}>
      <Search
        size={16}
        aria-hidden='true'
        className='pointer-events-none absolute top-1/2 left-3 z-10 -translate-y-1/2 text-slate-400'
      />

      <Input
        type='text'
        role='searchbox'
        aria-label={ariaLabel}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={cn('pr-9 pl-9', className)}
        {...props}
      />

      {value && (
        <Button
          variant='ghost'
          size='icon'
          aria-label='Clear search'
          onClick={handleClear}
          className='absolute top-1/2 right-1 -translate-y-1/2 p-1.5 text-slate-400'
        >
          <X size={15} />
        </Button>
      )}
    </div>
  );
}
