'use client';

import { useCallback } from 'react';
import { ToastViewport } from '@/components/ui/toast';
import {
  useDeleteProductMutation,
  useUpdateProductMutation,
} from '@/features/products/api/products-api';
import type { ProductToastItem } from '@/features/products/types/product-ui';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { dismissToast, selectToasts } from '@/store/toast-slice';

export function Toaster() {
  const dispatch = useAppDispatch();
  const toasts = useAppSelector(selectToasts);
  const [updateProduct] = useUpdateProductMutation();
  const [deleteProduct] = useDeleteProductMutation();

  const handleDismiss = useCallback(
    (id: string) => {
      dispatch(dismissToast(id));
    },
    [dispatch],
  );

  const handleRetry = useCallback(
    (toast: ProductToastItem) => {
      if (!toast.retryAction) {
        return;
      }

      dispatch(dismissToast(toast.id));

      if (toast.retryAction.type === 'deleteProduct') {
        void deleteProduct(toast.retryAction.productId);
        return;
      }

      const { id, ...body } = toast.retryAction.payload;
      void updateProduct({ id, body });
    },
    [deleteProduct, dispatch, updateProduct],
  );

  return (
    <ToastViewport
      toasts={toasts}
      onDismiss={handleDismiss}
      onRetry={handleRetry}
    />
  );
}
