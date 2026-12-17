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
