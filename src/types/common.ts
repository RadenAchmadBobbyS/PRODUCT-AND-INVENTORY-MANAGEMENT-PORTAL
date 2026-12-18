export type ViewMode = 'table' | 'card';

export interface ToastItem<TRetry = unknown> {
  id: string;
  variant: 'success' | 'error' | 'info';
  title: string;
  description?: string;
  retryAction?: TRetry;
}
