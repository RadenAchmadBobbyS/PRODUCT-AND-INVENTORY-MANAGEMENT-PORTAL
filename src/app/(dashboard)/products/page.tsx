import { Suspense } from 'react';
import type { Metadata } from 'next';
import { ProductsPageClient } from '@/features/products/components/products-page-client';
import { ProductsSkeleton } from '@/features/products/components/products-skeleton';

export const metadata: Metadata = {
  title: 'Inventory',
};

export default function ProductsPage() {
  return (
    <Suspense fallback={<ProductsSkeleton />}>
      <ProductsPageClient />
    </Suspense>
  );
}
