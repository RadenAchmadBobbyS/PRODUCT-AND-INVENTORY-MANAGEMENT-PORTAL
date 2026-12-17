import { ClipboardList } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { EmptyState } from '@/components/ui/empty-state';

export default function NewProductPage() {
  return (
    <div className='space-y-8'>
      <section>
        <Badge variant='primary'>Product Onboarding</Badge>

        <h2 className='mt-3 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl'>
          Create New Product
        </h2>

        <p className='mt-2 text-sm leading-6 text-slate-500'>
          Add a new product to your inventory with detailed pricing, stock,
          variations, and shipping information.
        </p>
      </section>

      <section className='rounded-2xl border border-slate-200 bg-white shadow-sm'>
        <EmptyState
          icon={<ClipboardList size={28} strokeWidth={1.6} />}
          title='Product wizard is being prepared'
          description='The multi-step product creation form and validation logic will be implemented in the upcoming wizard development phases.'
        />
      </section>
    </div>
  );
}
