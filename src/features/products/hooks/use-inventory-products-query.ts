'use client';

import { PRODUCT_CONFIG } from '@/lib/constants/app';
import {
  useGetProductsByCategoryQuery,
  useGetProductsQuery,
  useSearchProductsQuery,
} from '@/features/products/api/products-api';
import type { ProductsFilterState } from '@/features/products/store/products-filter-slice';
import { mapSortOptionToApiParams } from '@/features/products/utils/map-sort-option';
import { resolveInventoryPageData } from '@/features/products/utils/resolve-inventory-page';

export function useInventoryProductsQuery(filters: ProductsFilterState) {
  const pageSize = PRODUCT_CONFIG.defaultPageSize;
  const skip = (filters.page - 1) * pageSize;
  const { sortBy, order } = mapSortOptionToApiParams(filters.sort);

  const ready = filters.isInitializedFromUrl;
  const hasSearch = Boolean(filters.search);
  const hasCategory = Boolean(filters.category);
  const isCombined = hasSearch && hasCategory;

  const queryParams = { limit: pageSize, skip, sortBy, order };

  const productsQuery = useGetProductsQuery(queryParams, {
    skip: !ready || hasSearch || hasCategory,
  });

  const searchQuery = useSearchProductsQuery(
    {
      query: filters.search,
      limit: isCombined ? 0 : pageSize,
      skip: isCombined ? 0 : skip,
      sortBy,
      order,
    },
    { skip: !ready || !hasSearch },
  );

  const categoryQuery = useGetProductsByCategoryQuery(
    { category: filters.category, ...queryParams },
    { skip: !ready || hasSearch || !hasCategory },
  );

  const activeQuery = hasSearch
    ? searchQuery
    : hasCategory
      ? categoryQuery
      : productsQuery;

  const { products, total } = resolveInventoryPageData({
    data: activeQuery.data,
    category: filters.category,
    isCombinedSearchAndCategory: isCombined,
    page: filters.page,
    pageSize,
  });

  return {
    products,
    total,
    pageSize,
    isLoading: !ready || activeQuery.isLoading,
    isFetching: activeQuery.isFetching,
    isError: activeQuery.isError,
    refetch: activeQuery.refetch,
  };
}
