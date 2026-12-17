import { Skeleton } from '@/components/ui/skeleton';
import type { ViewMode } from '@/types/common';

interface ProductsSkeletonProps {
  viewMode?: ViewMode;
  count?: number;
}

export function ProductsSkeleton({
  viewMode = 'table',
  count = 6,
}: ProductsSkeletonProps) {
  if (viewMode === 'card') {
    return (
      <div
        aria-label='Loading products'
        className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
      >
        {Array.from({ length: count }, (_, index) => (
          <div
            key={index}
            className='overflow-hidden rounded-xl border border-slate-200 bg-white p-4'
          >
            <Skeleton className='aspect-4/3 w-full rounded-lg' />
            <div className='mt-3 space-y-2'>
              <Skeleton variant='text' className='h-3 w-1/3' />
              <Skeleton variant='text' className='h-4 w-4/5' />
              <Skeleton variant='text' className='h-3 w-1/2' />
              <div className='flex items-center justify-between pt-2'>
                <Skeleton variant='text' className='h-5 w-20' />
                <Skeleton variant='text' className='h-4 w-10' />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      aria-label='Loading products'
      className='overflow-hidden rounded-xl border border-slate-200 bg-white'
    >
      <div className='divide-y divide-slate-100'>
        {Array.from({ length: count }, (_, index) => (
          <div
            key={index}
            className='flex items-center justify-between gap-4 px-4 py-3'
          >
            <div className='flex min-w-0 flex-1 items-center gap-3'>
              <Skeleton className='size-10 shrink-0 rounded-lg' />
              <div className='min-w-0 flex-1 space-y-1.5'>
                <Skeleton variant='text' className='h-4 w-44 max-w-full' />
                <Skeleton variant='text' className='h-3 w-28' />
              </div>
            </div>

            <Skeleton className='hidden h-5 w-20 rounded-md sm:block' />
            <Skeleton className='h-4 w-14 rounded-md' />
            <Skeleton className='hidden h-5 w-20 rounded-md md:block' />
            <Skeleton className='h-4 w-8 rounded-md' />
          </div>
        ))}
      </div>
    </div>
  );
}
