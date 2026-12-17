import { PackageSearch, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';

interface ProductsEmptyStateProps {
  hasActiveFilters: boolean;
  isOutOfRangePage: boolean;
  onResetFilters: () => void;
  onBackToFirstPage: () => void;
}

export function ProductsEmptyState({
  hasActiveFilters,
  isOutOfRangePage,
  onResetFilters,
  onBackToFirstPage,
}: ProductsEmptyStateProps) {
  if (isOutOfRangePage) {
    return (
      <section className='rounded-xl border border-slate-200 bg-white'>
        <EmptyState
          icon={<PackageSearch size={26} strokeWidth={1.6} />}
          title='No products on this page'
          description='The requested page exceeds the available product list.'
          action={
            <Button variant='primary' onClick={onBackToFirstPage}>
              Go to Page 1
            </Button>
          }
        />
      </section>
    );
  }

  if (hasActiveFilters) {
    return (
      <section className='rounded-xl border border-slate-200 bg-white'>
        <EmptyState
          icon={<PackageSearch size={26} strokeWidth={1.6} />}
          title='No matching products found'
          description='Try changing your search keyword, category, or sort option.'
          action={
            <Button variant='outline' onClick={onResetFilters}>
              <RotateCcw size={14} />
              <span>Reset Filters</span>
            </Button>
          }
        />
      </section>
    );
  }

  return (
    <section className='rounded-xl border border-slate-200 bg-white'>
      <EmptyState
        icon={<PackageSearch size={26} strokeWidth={1.6} />}
        title='No products available'
        description='There are currently no inventory items to display.'
      />
    </section>
  );
}
