'use client';

import { useCallback, useState } from 'react';
import {
  useDeleteProductMutation,
  useUpdateProductMutation,
} from '@/features/products/api/products-api';
import type { EditProductFormValues } from '@/features/products/schemas/edit-product-schema';
import {
  clearOptimisticRollback,
  selectPendingMutations,
  selectRollbackRecords,
} from '@/features/products/store/products-mutation-slice';
import type { DummyJsonProduct } from '@/features/products/types/product';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useProductMutations() {
  const dispatch = useAppDispatch();
  const pendingById = useAppSelector(selectPendingMutations);
  const rollbackById = useAppSelector(selectRollbackRecords);

  const [editingProduct, setEditingProduct] = useState<DummyJsonProduct | null>(
    null,
  );
  const [deletingProduct, setDeletingProduct] =
    useState<DummyJsonProduct | null>(null);

  const [updateProduct] = useUpdateProductMutation();
  const [deleteProduct] = useDeleteProductMutation();

  const openEditDrawer = useCallback((product: DummyJsonProduct) => {
    setEditingProduct(product);
  }, []);

  const closeEditDrawer = useCallback(() => {
    setEditingProduct(null);
  }, []);

  const submitProductUpdate = useCallback(
    (id: number, values: EditProductFormValues) => {
      setEditingProduct(null);
      void updateProduct({
        id,
        body: {
          title: values.title.trim(),
          price: values.price,
          stock: values.stock,
        },
      });
    },
    [updateProduct],
  );

  const openDeleteConfirm = useCallback((product: DummyJsonProduct) => {
    setDeletingProduct(product);
  }, []);

  const closeDeleteConfirm = useCallback(() => {
    setDeletingProduct(null);
  }, []);

  const confirmProductDelete = useCallback(() => {
    if (!deletingProduct) {
      return;
    }

    const targetId = deletingProduct.id;
    setDeletingProduct(null);
    void deleteProduct(targetId);
  }, [deleteProduct, deletingProduct]);

  const dismissRollback = useCallback(
    (productId: number) => {
      dispatch(clearOptimisticRollback(productId));
    },
    [dispatch],
  );

  return {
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
  };
}
