import { executeResilientMutation } from '@/lib/api/resilient-mutation';
import {
  runOptimisticDelete,
  runOptimisticUpdate,
} from '@/features/products/api/optimistic-mutation';
import { productsQueriesApi } from '@/features/products/api/products-queries';
import type { DeleteProductResponse } from '@/features/products/types/product';
import type {
  CreateProductRequest,
  ProductMutationResponse,
  UpdateProductMutationArgs,
} from '@/features/products/types/product-api';

export const productsApi = productsQueriesApi.injectEndpoints({
  overrideExisting: process.env.NODE_ENV === 'development',
  endpoints: (builder) => ({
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
      queryFn: ({ id, body }, _api, _extraOptions, fetchWithBQ) =>
        executeResilientMutation<ProductMutationResponse>(
          { url: `/products/${id}`, method: 'PUT', body },
          fetchWithBQ,
        ),
      onQueryStarted: (args, lifecycle) =>
        runOptimisticUpdate(args, lifecycle),
    }),

    deleteProduct: builder.mutation<DeleteProductResponse, number>({
      queryFn: (id, _api, _extraOptions, fetchWithBQ) =>
        executeResilientMutation<DeleteProductResponse>(
          { url: `/products/${id}`, method: 'DELETE' },
          fetchWithBQ,
        ),
      onQueryStarted: (id, lifecycle) => runOptimisticDelete(id, lifecycle),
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
