import { AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from './button';

interface ErrorStateProps {
  title: string;
  description: string;
  onRetry?: () => void;
  retryLabel?: string;
  variant?: 'inline' | 'card';
}

export function ErrorState({
  title,
  description,
  onRetry,
  retryLabel = 'Try Again',
  variant = 'inline',
}: ErrorStateProps) {
  if (variant === 'card') {
    return (
      <section
        role='alert'
        className='mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-6 text-center'
      >
        <AlertCircle
          size={24}
          className='mx-auto text-red-600'
          aria-hidden='true'
        />

        <h2 className='mt-3 text-base font-semibold text-slate-900'>{title}</h2>

        <p className='mt-1.5 text-sm text-slate-500'>{description}</p>

        {onRetry && (
          <div className='mt-5'>
            <Button variant='primary' onClick={onRetry}>
              <RefreshCw size={15} />
              <span>{retryLabel}</span>
            </Button>
          </div>
        )}
      </section>
    );
  }

  return (
    <section
      role='alert'
      className='flex flex-col justify-between gap-4 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center'
    >
      <div className='flex items-start gap-3'>
        <AlertCircle
          size={18}
          className='mt-0.5 shrink-0 text-red-600'
          aria-hidden='true'
        />
        <div>
          <h3 className='text-sm font-medium text-red-900'>{title}</h3>
          <p className='mt-0.5 text-sm text-red-700'>{description}</p>
        </div>
      </div>

      {onRetry && (
        <Button
          variant='danger'
          size='sm'
          onClick={onRetry}
          className='shrink-0'
        >
          <RefreshCw size={14} />
          <span>{retryLabel}</span>
        </Button>
      )}
    </section>
  );
}
