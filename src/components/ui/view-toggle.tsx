import { LayoutGrid, List } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { ViewMode } from '@/types/common';

interface ViewToggleProps {
  value: ViewMode;
  onChange: (mode: ViewMode) => void;
}

const options: readonly { mode: ViewMode; label: string; icon: typeof List }[] = [
  { mode: 'table', label: 'Table', icon: List },
  { mode: 'card', label: 'Cards', icon: LayoutGrid },
];

export function ViewToggle({ value, onChange }: ViewToggleProps) {
  return (
    <div
      role='group'
      aria-label='Layout view mode'
      className='inline-flex rounded-lg border border-slate-200 bg-white p-0.5'
    >
      {options.map(({ mode, label, icon: Icon }) => {
        const active = value === mode;

        return (
          <button
            key={mode}
            type='button'
            aria-pressed={active}
            onClick={() => onChange(mode)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors',
              active
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:text-slate-900',
            )}
          >
            <Icon size={14} aria-hidden='true' />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
