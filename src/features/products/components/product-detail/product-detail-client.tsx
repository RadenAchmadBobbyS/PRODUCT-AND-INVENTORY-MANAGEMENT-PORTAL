'use client';

import { notFound } from 'next/navigation';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { ErrorState } from '@/components/ui/error-state';
import { useGetProductQuery } from '@/features/products/api/products-api';
import { ProductEditDrawer } from '@/features/products/components/product-edit-drawer';
import { useProductMutations } from '@/features/products/hooks/use-product-mutations';
import { isRecord } from '@/lib/type-guards';
import { ProductDetailSkeleton } from './product-detail-skeleton';
import { ProductDetailHeader } from './product-detail-header';
import { ProductDetailCard } from './product-detail-card';

interface ProductDetailClientProps {
  productId: number;
}

export function ProductDetailClient({ productId }: ProductDetailClientProps) {
  const {
    data: product,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetProductQuery(productId);

  const {
    editingProduct,
    deletingProduct,
    pendingById,
    rollbackById,
    openEditDrawer,
    closeEditDrawer,
    submitProductUpdate,
    openDeleteConfirm,
    closeDeleteConfirm,
    confirmProductDelete,
    dismissRollback,
  } = useProductMutations();

  if (isLoading) {
    return <ProductDetailSkeleton />;
  }

  const isNotFound =
    isRecord(error) && 'status' in error && error.status === 404;

  if (isNotFound) {
    notFound();
  }

  if (isError || !product) {
    return (
      <div className='space-y-4'>
        <ProductDetailHeader />

        <ErrorState
          variant='inline'
          title='Failed to load product details'
          description='Check your connection and try again.'
          retryLabel='Retry'
          onRetry={() => refetch()}
        />
      </div>
    );
  }

  const pendingAction = pendingById[product.id];
  const rollbackRecord = rollbackById[product.id];

  return (
    <div className='space-y-6'>
      <ProductDetailHeader
        product={product}
        isPending={Boolean(pendingAction)}
        onEdit={openEditDrawer}
        onDelete={openDeleteConfirm}
      />

      <ProductDetailCard
        product={product}
        pendingAction={pendingAction}
        rollbackRecord={rollbackRecord}
        onDismissRollback={dismissRollback}
      />

      <ProductEditDrawer
        product={editingProduct}
        onClose={closeEditDrawer}
        onSubmit={submitProductUpdate}
      />

      <ConfirmDialog
        open={Boolean(deletingProduct)}
        title='Delete Product'
        description={
          deletingProduct
            ? `Are you sure you want to remove "${deletingProduct.title}" from inventory?`
            : ''
        }
        confirmLabel='Delete'
        cancelLabel='Cancel'
        onConfirm={confirmProductDelete}
        onCancel={closeDeleteConfirm}
      />
    </div>
  );
}
