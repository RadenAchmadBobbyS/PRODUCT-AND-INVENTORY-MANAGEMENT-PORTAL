import { Badge } from '@/components/ui/badge';
import { EmptyState } from '@/components/ui/empty-state';
import { ProductsApiPreview } from '@/features/products/components/products-api-preview';
import { Package } from 'lucide-react';

export default function ProductsPage() {
  return (
    <div className='space-y-8'>
      <section className='flex flex-col justify-between gap-4 sm:flex-row sm:items-end'>
        <div>
          <div className='mb-3 flex items-center gap-2'>
            <Badge variant='secondary'>Inventory Management</Badge>
            <span className='text-xs text-slate-500'>Workspace</span>
          </div>

          <h2 className='text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl'>
            Product Inventory
          </h2>

          <p className='mt-2 max-w-xl text-sm leading-6 text-slate-500'>
            Manage your products, monitor stock levels, and organize your
            inventory in one place.
          </p>
        </div>
      </section>

      <ProductsApiPreview />

      <section className='rounded-2xl border border-slate-200 bg-white shadow-sm'>
        <EmptyState
          icon={<Package size={28} strokeWidth={1.6} />}
          title='Inventory directory is being prepared'
          description='The product catalog, search, filters, sorting, and pagination will be implemented in the next development phase.'
        />
      </section>
    </div>
  );
}
