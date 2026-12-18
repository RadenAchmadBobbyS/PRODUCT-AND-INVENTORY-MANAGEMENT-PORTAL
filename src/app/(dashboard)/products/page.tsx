import { Suspense } from 'react';
import { ProductsPageClient } from '@/features/products/components/products-page-client';
import { ProductsSkeleton } from '@/features/products/components/products-skeleton';

export default function ProductsPage() {
  return (
    <Suspense fallback={<ProductsSkeleton />}>
      <ProductsPageClient />
    </Suspense>
  );
}
