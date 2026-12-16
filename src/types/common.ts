export type SortOption =
  | 'default'
  | 'price_asc'
  | 'price_desc'
  | 'title_asc'
  | 'rating_desc';

export type ViewMode = 'table' | 'card';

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

export interface ToastItem {
  id: string;
  variant: 'success' | 'error' | 'info';
  title: string;
  description?: string;
  retryAction?: RetryActionPayload;
}
