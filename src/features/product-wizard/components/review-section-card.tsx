'use client';

import type { ReactNode } from 'react';
import { Pencil } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { WizardStep } from '@/features/product-wizard/constants/wizard-steps';

interface ReviewSectionCardProps {
  title: string;
  step: WizardStep;
  onEditStep: (step: WizardStep) => void;
  children: ReactNode;
}

export function ReviewSectionCard({
  title,
  step,
  onEditStep,
  children,
}: ReviewSectionCardProps) {
  return (
    <section className='rounded-xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5'>
      <div className='mb-4 flex items-center justify-between gap-3 border-b border-slate-200 pb-3'>
        <h4 className='text-sm font-semibold text-slate-900'>{title}</h4>

        <Button
          variant='outline'
          size='sm'
          onClick={() => onEditStep(step)}
          aria-label={`Edit ${title}`}
        >
          <Pencil size={13} aria-hidden='true' />
          <span>Edit</span>
        </Button>
      </div>

      {children}
    </section>
  );
}
