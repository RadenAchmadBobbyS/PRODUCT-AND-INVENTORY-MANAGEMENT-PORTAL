import type {
  DummyJsonProduct,
  ProductsApiResponse,
} from '@/features/products/types/product';

interface ResolveInventoryPageParams {
  data?: ProductsApiResponse;
  category: string;
  isCombinedSearchAndCategory: boolean;
  page: number;
  pageSize: number;
}

export function resolveInventoryPageData({
  data,
  category,
  isCombinedSearchAndCategory,
  page,
  pageSize,
}: ResolveInventoryPageParams): {
  products: DummyJsonProduct[];
  total: number;
} {
  if (!data) {
    return { products: [], total: 0 };
  }

  if (!isCombinedSearchAndCategory) {
    return {
      products: data.products,
      total: data.total,
    };
  }

  const filtered = data.products.filter(
    (product) => product.category === category,
  );
  const startIndex = (page - 1) * pageSize;

  return {
    products: filtered.slice(startIndex, startIndex + pageSize),
    total: filtered.length,
  };
}
