import type {
  OptimisticMutationType,
  OptimisticRollbackRecord,
} from '@/features/products/store/products-mutation-slice';
import type { DummyJsonProduct } from '@/features/products/types/product';
import type { ToastItem, ViewMode } from '@/types/common';

export type { ViewMode };

export type RetryActionPayload =
  | {
      type: 'deleteProduct';
      productId: number;
    }
  | {
      type: 'updateProduct';
      payload: {
        id: number;
        title?: string;
        price?: number;
        stock?: number;
      };
    };

export type ProductToastItem = ToastItem<RetryActionPayload>;

export interface ProductListViewProps {
  products: readonly DummyJsonProduct[];
  pendingById: Record<number, OptimisticMutationType>;
  rollbackById: Record<number, OptimisticRollbackRecord>;
  onEditProduct: (product: DummyJsonProduct) => void;
  onDeleteProduct: (product: DummyJsonProduct) => void;
  onDismissRollback: (productId: number) => void;
}
