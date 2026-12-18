import { notFound } from 'next/navigation';
import { ProductDetailClient } from '@/features/products/components/product-detail/product-detail-client';

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;
  const productId = Number(id);

  if (!Number.isInteger(productId) || productId < 1) {
    notFound();
  }

  return <ProductDetailClient productId={productId} />;
}
