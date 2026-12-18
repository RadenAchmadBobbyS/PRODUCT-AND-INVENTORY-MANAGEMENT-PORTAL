'use client';

import { Pencil, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type {
  OptimisticMutationType,
  OptimisticRollbackRecord,
} from '@/features/products/store/products-mutation-slice';
import type { DummyJsonProduct } from '@/features/products/types/product';

interface ProductMutationBadgeProps {
  pendingAction?: OptimisticMutationType;
  rollbackRecord?: OptimisticRollbackRecord;
  onDismissRollback?: (productId: number) => void;
}

interface ProductItemActionsProps {
  product: DummyJsonProduct;
  isPending: boolean;
  onEdit: (product: DummyJsonProduct) => void;
  onDelete: (product: DummyJsonProduct) => void;
}

export function ProductMutationBadge({
  pendingAction,
  rollbackRecord,
  onDismissRollback,
}: ProductMutationBadgeProps) {
  if (pendingAction) {
    return (
      <Badge variant='primary'>
        {pendingAction === 'delete' ? 'Deleting...' : 'Saving...'}
      </Badge>
    );
  }

  if (rollbackRecord) {
    return (
      <button
        type='button'
        title={`${rollbackRecord.errorMessage} (Click to dismiss)`}
        onClick={() => onDismissRollback?.(rollbackRecord.productId)}
        className='inline-flex focus:outline-none'
      >
        <Badge variant='warning'>Restored</Badge>
      </button>
    );
  }

  return null;
}

export function ProductItemActions({
  product,
  isPending,
  onEdit,
  onDelete,
}: ProductItemActionsProps) {
  return (
    <div className='inline-flex items-center gap-1.5'>
      <Button
        variant='outline'
        size='icon'
        disabled={isPending}
        aria-label={`Edit ${product.title}`}
        title='Edit product'
        onClick={() => onEdit(product)}
        className='size-8 text-slate-600 hover:text-slate-900'
      >
        <Pencil size={14} aria-hidden='true' />
      </Button>

      <Button
        variant='outline'
        size='icon'
        disabled={isPending}
        aria-label={`Delete ${product.title}`}
        title='Delete product'
        onClick={() => onDelete(product)}
        className='size-8 text-red-600 hover:border-red-200 hover:bg-red-50 hover:text-red-700'
      >
        <Trash2 size={14} aria-hidden='true' />
      </Button>
    </div>
  );
}
