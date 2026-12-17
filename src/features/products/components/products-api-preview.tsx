'use client';

import {
  useGetCategoriesQuery,
  useGetProductsQuery,
} from '@/features/products/api/products-api';
import { formatCurrency } from '@/lib/format';

export function ProductsApiPreview() {
  const {
    data: productsData,
    isLoading: isProductsLoading,
    isError: isProductsError,
  } = useGetProductsQuery({
    limit: 5,
    skip: 0,
  });

  const {
    data: categories,
    isLoading: isCategoriesLoading,
    isError: isCategoriesError,
  } = useGetCategoriesQuery();

  if (isProductsLoading || isCategoriesLoading) {
    return (
      <div className='rounded-xl border border-slate-200 bg-white p-6'>
        <p className='text-sm text-slate-500'>Loading DummyJSON API...</p>
      </div>
    );
  }

  if (isProductsError || isCategoriesError) {
    return (
      <div
        role='alert'
        className='rounded-xl border border-red-200 bg-red-50 p-6'
      >
        <h3 className='font-semibold text-red-700'>API Connection Failed</h3>

        <p className='mt-1 text-sm text-red-600'>
          Unable to retrieve products or categories. Please check your network
          connection.
        </p>
      </div>
    );
  }

  return (
    <div className='space-y-6'>
      {/* API Summary */}
      <div className='grid gap-4 sm:grid-cols-2'>
        <div className='rounded-xl border border-slate-200 bg-white p-5'>
          <p className='text-sm text-slate-500'>Total Products</p>

          <p className='mt-2 text-3xl font-bold text-slate-900'>
            {productsData?.total ?? 0}
          </p>

          <p className='mt-1 text-xs text-slate-400'>
            Retrieved from DummyJSON
          </p>
        </div>

        <div className='rounded-xl border border-slate-200 bg-white p-5'>
          <p className='text-sm text-slate-500'>Total Categories</p>

          <p className='mt-2 text-3xl font-bold text-slate-900'>
            {categories?.length ?? 0}
          </p>

          <p className='mt-1 text-xs text-slate-400'>
            Retrieved from DummyJSON
          </p>
        </div>
      </div>

      {/* Products */}
      <section className='rounded-xl border border-slate-200 bg-white'>
        <div className='border-b border-slate-200 p-5'>
          <h3 className='font-semibold text-slate-900'>API Product Preview</h3>

          <p className='mt-1 text-xs text-slate-500'>
            Showing {productsData?.products.length ?? 0} products
          </p>
        </div>

        <div className='divide-y divide-slate-100'>
          {productsData?.products.map((product) => (
            <div
              key={product.id}
              className='flex items-center justify-between gap-4 p-4'
            >
              <div className='min-w-0'>
                <p className='truncate text-sm font-medium text-slate-800'>
                  {product.title}
                </p>

                <p className='mt-1 text-xs text-slate-500'>
                  {product.category}
                </p>
              </div>

              <p className='shrink-0 text-sm font-semibold text-slate-900'>
                {formatCurrency(product.price)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className='rounded-xl border border-slate-200 bg-white p-5'>
        <h3 className='font-semibold text-slate-900'>Available Categories</h3>

        <div className='mt-4 flex flex-wrap gap-2'>
          {categories?.map((category) => (
            <span
              key={category.slug}
              className='rounded-lg bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600'
            >
              {category.name}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
