'use client';

import { Badge } from '@/components/ui/badge';
import type {
  OptimisticMutationType,
  OptimisticRollbackRecord,
} from '@/features/products/store/products-mutation-slice';

interface ProductMutationBadgeProps {
  pendingAction?: OptimisticMutationType;
  rollbackRecord?: OptimisticRollbackRecord;
  onDismissRollback?: (productId: number) => void;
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
