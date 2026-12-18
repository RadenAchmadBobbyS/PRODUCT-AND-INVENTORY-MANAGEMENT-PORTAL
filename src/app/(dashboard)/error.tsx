'use client';

import { ErrorState } from '@/components/ui/error-state';

interface DashboardErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function DashboardError({ error, reset }: DashboardErrorProps) {
  return (
    <ErrorState
      variant='card'
      title='Something went wrong'
      description={
        error.message || 'An unexpected error occurred while loading this page.'
      }
      onRetry={reset}
    />
  );
}
