'use client';

import { Check } from 'lucide-react';
import {
  WIZARD_STEPS,
  type WizardStep,
} from '@/features/product-wizard/constants/wizard-steps';
import { cn } from '@/lib/cn';

interface WizardStepperProps {
  currentStep: WizardStep;
  onSelectStep: (step: WizardStep) => void;
}

export function WizardStepper({
  currentStep,
  onSelectStep,
}: WizardStepperProps) {
  return (
    <nav aria-label='Product creation steps'>
      <ol className='grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4'>
        {WIZARD_STEPS.map(({ step, title, description }) => {
          const isCurrent = step === currentStep;
          const isCompleted = step < currentStep;
          const canNavigate = step <= currentStep;

          return (
            <li key={step}>
              <button
                type='button'
                disabled={!canNavigate}
                aria-current={isCurrent ? 'step' : undefined}
                onClick={() => onSelectStep(step)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-xl border p-3.5 text-left transition-colors',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-300',
                  isCurrent && 'border-slate-900 bg-slate-900 text-white',
                  isCompleted &&
                    'border-emerald-200 bg-emerald-50/70 text-slate-900 hover:bg-emerald-50',
                  !isCurrent &&
                    !isCompleted &&
                    'border-slate-200 bg-white text-slate-400',
                )}
              >
                <span
                  className={cn(
                    'flex size-8 shrink-0 items-center justify-center rounded-lg text-xs font-semibold',
                    isCurrent && 'bg-white text-slate-900',
                    isCompleted && 'bg-emerald-600 text-white',
                    !isCurrent && !isCompleted && 'bg-slate-100 text-slate-500',
                  )}
                >
                  {isCompleted ? <Check size={15} aria-hidden='true' /> : step}
                </span>

                <span className='min-w-0'>
                  <span className='block truncate text-sm font-semibold'>
                    {title}
                  </span>
                  <span
                    className={cn(
                      'block truncate text-xs',
                      isCurrent ? 'text-slate-300' : 'text-slate-500',
                    )}
                  >
                    {description}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
