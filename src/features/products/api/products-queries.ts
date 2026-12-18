import { baseApi } from '@/lib/api/base-api';
import { PRODUCT_CONFIG } from '@/lib/constants/app';
import type {
  CategoryItem,
  DummyJsonProduct,
  ProductsApiResponse,
} from '@/features/products/types/product';
import type {
  CategoryProductsQueryArgs,
  ProductsQueryArgs,
  SearchProductsQueryArgs,
} from '@/features/products/types/product-query';
import {
  buildProductQueryString,
  buildProductSearchParams,
} from '@/features/products/utils/build-product-query';

function providesProductListTags(result?: ProductsApiResponse) {
  return [
    { type: 'ProductList' as const, id: 'LIST' },
    ...(result?.products.map(({ id }) => ({
      type: 'Product' as const,
      id,
    })) ?? []),
  ];
}

export const productsQueriesApi = baseApi.injectEndpoints({
  overrideExisting: process.env.NODE_ENV === 'development',
  endpoints: (builder) => ({
    getProducts: builder.query<ProductsApiResponse, ProductsQueryArgs | void>({
      query: (args) => {
        const {
          limit = PRODUCT_CONFIG.defaultPageSize,
          skip = 0,
          sortBy,
          order,
        } = args ?? {};

        const queryString = buildProductQueryString({
          limit,
          skip,
          sortBy,
          order,
        });

        return `/products?${queryString}`;
      },
      providesTags: (result) => providesProductListTags(result),
    }),

    searchProducts: builder.query<ProductsApiResponse, SearchProductsQueryArgs>(
      {
        query: ({
          query,
          limit = PRODUCT_CONFIG.defaultPageSize,
          skip = 0,
          sortBy,
          order,
        }) => {
          const params = buildProductSearchParams({
            limit,
            skip,
            sortBy,
            order,
          });

          params.set('q', query.trim());

          return `/products/search?${params.toString()}`;
        },
        providesTags: (result) => providesProductListTags(result),
      },
    ),

    getCategories: builder.query<CategoryItem[], void>({
      query: () => '/products/categories',
      providesTags: [{ type: 'Category', id: 'LIST' }],
    }),

    getProductsByCategory: builder.query<
      ProductsApiResponse,
      CategoryProductsQueryArgs
    >({
      query: ({
        category,
        limit = PRODUCT_CONFIG.defaultPageSize,
        skip = 0,
        sortBy,
        order,
      }) => {
        const queryString = buildProductQueryString({
          limit,
          skip,
          sortBy,
          order,
        });

        return `/products/category/${encodeURIComponent(category)}?${queryString}`;
      },
      providesTags: (result) => providesProductListTags(result),
    }),

    getProduct: builder.query<DummyJsonProduct, number>({
      query: (id) => `/products/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Product', id }],
    }),
  }),
});
