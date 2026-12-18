import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductDetailClient } from '@/features/products/components/product-detail/product-detail-client';
import { ProductDetailSkeleton } from '@/features/products/components/product-detail/product-detail-skeleton';

export const metadata: Metadata = {
  title: 'Product Details',
};

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

async function ProductDetailContent({ params }: ProductDetailPageProps) {
  const { id } = await params;
  const productId = Number(id);

  if (!Number.isInteger(productId) || productId < 1) {
    notFound();
  }

  return <ProductDetailClient productId={productId} />;
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  return (
    <Suspense fallback={<ProductDetailSkeleton />}>
      <ProductDetailContent params={params} />
    </Suspense>
  );
}
