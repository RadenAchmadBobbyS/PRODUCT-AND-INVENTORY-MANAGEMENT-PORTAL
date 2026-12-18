import type { Metadata } from 'next';
import { Badge } from '@/components/ui/badge';
import { ProductWizardClient } from '@/features/product-wizard/components/product-wizard-client';

export const metadata: Metadata = {
  title: 'Create Product',
};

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

      <ProductWizardClient />
    </div>
  );
}
