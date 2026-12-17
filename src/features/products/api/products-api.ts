import { baseApi } from '@/lib/api/base-api';
import { PRODUCT_CONFIG } from '@/lib/constants/app';
import {
  buildProductQueryString,
  buildProductSearchParams,
} from '@/features/products/utils/build-product-query';
import type {
  DummyJsonProduct,
  ProductsApiResponse,
  CategoryItem,
  DeleteProductResponse,
} from '@/features/products/types/product';
import type {
  CreateProductRequest,
  ProductMutationResponse,
  UpdateProductMutationArgs,
} from '@/features/products/types/product-api';
import type {
  ProductsQueryArgs,
  SearchProductsQueryArgs,
  CategoryProductsQueryArgs,
} from '@/features/products/types/product-query';

function providesProductListTags(result?: ProductsApiResponse) {
  return [
    { type: 'ProductList' as const, id: 'LIST' },
    ...(result?.products.map(({ id }) => ({
      type: 'Product' as const,
      id,
    })) ?? []),
  ];
}

export const productsApi = baseApi.injectEndpoints({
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

        const encodedCategory = encodeURIComponent(category);

        return `/products/category/${encodedCategory}?${queryString}`;
      },

      providesTags: (result) => providesProductListTags(result),
    }),

    getProduct: builder.query<DummyJsonProduct, number>({
      query: (id) => `/products/${id}`,

      providesTags: (_result, _error, id) => [{ type: 'Product', id }],
    }),

    addProduct: builder.mutation<ProductMutationResponse, CreateProductRequest>(
      {
        query: (body) => ({
          url: '/products/add',
          method: 'POST',
          body,
        }),

        invalidatesTags: (_result, error) =>
          error ? [] : [{ type: 'ProductList', id: 'LIST' }],
      },
    ),

    updateProduct: builder.mutation<
      ProductMutationResponse,
      UpdateProductMutationArgs
    >({
      query: ({ id, body }) => ({
        url: `/products/${id}`,
        method: 'PUT',
        body,
      }),

      invalidatesTags: (_result, error, { id }) =>
        error
          ? []
          : [
              { type: 'Product', id },
              { type: 'ProductList', id: 'LIST' },
            ],
    }),

    deleteProduct: builder.mutation<DeleteProductResponse, number>({
      query: (id) => ({
        url: `/products/${id}`,
        method: 'DELETE',
      }),

      invalidatesTags: (_result, error, id) =>
        error
          ? []
          : [
              { type: 'Product', id },
              { type: 'ProductList', id: 'LIST' },
            ],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useLazyGetProductsQuery,
  useSearchProductsQuery,
  useLazySearchProductsQuery,
  useGetCategoriesQuery,
  useLazyGetCategoriesQuery,
  useGetProductsByCategoryQuery,
  useLazyGetProductsByCategoryQuery,
  useGetProductQuery,
  useLazyGetProductQuery,
  useAddProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productsApi;
