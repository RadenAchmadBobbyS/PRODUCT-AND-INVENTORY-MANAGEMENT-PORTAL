import type {
  ProductSortField,
  SortOption,
  SortOrder,
} from '@/features/products/types/product-query';

const SORT_OPTION_TO_API: Record<
  Exclude<SortOption, 'default'>,
  { sortBy: ProductSortField; order: SortOrder }
> = {
  price_asc: { sortBy: 'price', order: 'asc' },
  price_desc: { sortBy: 'price', order: 'desc' },
  title_asc: { sortBy: 'title', order: 'asc' },
  rating_desc: { sortBy: 'rating', order: 'desc' },
};

export function mapSortOptionToApiParams(sort: SortOption): {
  sortBy?: ProductSortField;
  order?: SortOrder;
} {
  if (sort === 'default') {
    return {};
  }

  return SORT_OPTION_TO_API[sort];
}
