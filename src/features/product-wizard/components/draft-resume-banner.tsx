'use client';

import { History, RotateCcw, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { WizardStep } from '@/features/product-wizard/constants/wizard-steps';
import { formatSavedTimestamp } from '@/lib/format';

interface DraftResumeBannerProps {
  title: string;
  step: WizardStep;
  savedAt: string;
  onResume: () => void;
  onDiscard: () => void;
}

export function DraftResumeBanner({
  title,
  step,
  savedAt,
  onResume,
  onDiscard,
}: DraftResumeBannerProps) {
  return (
    <section
      role='region'
      aria-label='Saved product draft prompt'
      className='flex flex-col justify-between gap-4 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 sm:flex-row sm:items-center'
    >
      <div className='flex items-start gap-3'>
        <div className='flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700'>
          <History size={18} aria-hidden='true' />
        </div>

        <div className='min-w-0'>
          <div className='flex flex-wrap items-center gap-2'>
            <h3 className='text-sm font-semibold text-slate-900'>
              Resume saved product draft?
            </h3>
            <Badge variant='warning'>Step {step} of 4</Badge>
          </div>

          <p className='mt-1 text-xs leading-5 text-slate-600'>
            {title.trim() ? `Draft "${title.trim()}"` : 'An unfinished product'}
            {' · '}Last saved {formatSavedTimestamp(savedAt)}.
          </p>
        </div>
      </div>

      <div className='flex shrink-0 flex-wrap items-center gap-2'>
        <Button variant='outline' size='sm' onClick={onDiscard}>
          <Trash2 size={14} aria-hidden='true' />
          <span>Discard</span>
        </Button>

        <Button size='sm' onClick={onResume}>
          <RotateCcw size={14} aria-hidden='true' />
          <span>Resume Draft</span>
        </Button>
      </div>
    </section>
  );
}
