import type { SortOption } from '@/features/products/types/product-query';

export const PRODUCT_SORT_OPTIONS: readonly {
  value: SortOption;
  label: string;
}[] = [
  { value: 'default', label: 'Sort: Default' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'title_asc', label: 'Name: A to Z' },
  { value: 'rating_desc', label: 'Highest Rated' },
];
