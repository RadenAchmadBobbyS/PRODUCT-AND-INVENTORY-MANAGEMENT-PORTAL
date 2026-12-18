import { Skeleton } from '@/components/ui/skeleton';

export function ProductDetailSkeleton() {
  return (
    <div aria-label='Loading product details' className='space-y-6'>
      <Skeleton className='h-9 w-40 rounded-lg' />
      <div className='grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-6 lg:grid-cols-12'>
        <Skeleton className='aspect-square w-full rounded-xl lg:col-span-5' />
        <div className='space-y-4 lg:col-span-7'>
          <Skeleton variant='text' className='h-5 w-28' />
          <Skeleton variant='text' className='h-8 w-3/4' />
          <Skeleton variant='text' className='h-4 w-full' />
          <Skeleton variant='text' className='h-4 w-5/6' />
          <div className='grid grid-cols-2 gap-3 pt-4 sm:grid-cols-3'>
            <Skeleton className='h-16 w-full rounded-xl' />
            <Skeleton className='h-16 w-full rounded-xl' />
            <Skeleton className='h-16 w-full rounded-xl' />
          </div>
        </div>
      </div>
    </div>
  );
}
