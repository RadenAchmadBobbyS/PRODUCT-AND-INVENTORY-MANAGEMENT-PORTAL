export const PRODUCT_SORT_FIELDS = [
  'title',
  'price',
  'rating',
  'stock',
] as const;

export type ProductSortField = (typeof PRODUCT_SORT_FIELDS)[number];

export type SortOrder = 'asc' | 'desc';

export type SortOption =
  | 'default'
  | 'price_asc'
  | 'price_desc'
  | 'title_asc'
  | 'rating_desc';

export interface ProductsQueryArgs {
  limit?: number;
  skip?: number;
  sortBy?: ProductSortField;
  order?: SortOrder;
}

export interface SearchProductsQueryArgs extends ProductsQueryArgs {
  query: string;
}

export interface CategoryProductsQueryArgs extends ProductsQueryArgs {
  category: string;
}
