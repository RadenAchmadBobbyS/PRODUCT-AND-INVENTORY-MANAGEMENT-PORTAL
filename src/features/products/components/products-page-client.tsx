'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { ErrorState } from '@/components/ui/error-state';
import { Pagination } from '@/components/ui/pagination';
import { cn } from '@/lib/cn';
import { ROUTES } from '@/lib/constants/app';
import { useGetCategoriesQuery } from '@/features/products/api/products-api';
import { useInventoryProductsQuery } from '@/features/products/hooks/use-inventory-products-query';
import { useProductMutations } from '@/features/products/hooks/use-product-mutations';
import { useProductsQueryState } from '@/features/products/hooks/use-products-query-state';
import type { ProductListViewProps } from '@/features/products/types/product-ui';
import { ProductEditDrawer } from './product-edit-drawer';
import { ProductsCardGrid } from './products-card-grid';
import { ProductsEmptyState } from './products-empty-state';
import { ProductsFiltersDrawer } from './products-filters-drawer';
import { ProductsSkeleton } from './products-skeleton';
import { ProductsTable } from './products-table';
import { ProductsToolbar } from './products-toolbar';

export function ProductsPageClient() {
  const [isFilterDrawerOpen, setFilterDrawerOpen] = useState(false);

  const {
    filters,
    searchInput,
    handleSearchChange,
    clearSearch,
    updateCategory,
    updateSort,
    updatePage,
    updateViewMode,
    resetAllFilters,
    activeFilterCount,
  } = useProductsQueryState();

  const {
    editingProduct,
    deletingProduct,
    pendingById,
    rollbackById,
    openEditDrawer,
    closeEditDrawer,
    submitProductUpdate,
    openDeleteConfirm,
    closeDeleteConfirm,
    confirmProductDelete,
    dismissRollback,
  } = useProductMutations();

  const { data: categories, isLoading: isCategoriesLoading } =
    useGetCategoriesQuery();

  const categoryOptions = useMemo(
    () =>
      categories?.map((item) => ({ value: item.slug, label: item.name })) ?? [],
    [categories],
  );

  const { products, total, pageSize, isLoading, isFetching, isError, refetch } =
    useInventoryProductsQuery(filters);

  const isOutOfRangePage =
    !isLoading && !isError && products.length === 0 && filters.page > 1;

  const listViewProps: ProductListViewProps = {
    products,
    pendingById,
    rollbackById,
    onEditProduct: openEditDrawer,
    onDeleteProduct: openDeleteConfirm,
    onDismissRollback: dismissRollback,
  };

  return (
    <div className='space-y-5'>
      <div className='flex flex-col justify-between gap-4 sm:flex-row sm:items-center'>
        <div>
          <h2 className='text-2xl font-semibold tracking-tight text-slate-900'>
            Product Inventory
          </h2>
          {!isLoading && !isError && (
            <p className='mt-1 text-sm text-slate-500'>
              {total} {total === 1 ? 'product' : 'products'} in catalog
            </p>
          )}
        </div>

        <Link
          href={ROUTES.createProduct}
          className='inline-flex items-center gap-2 self-start rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800 sm:self-auto'
        >
          <Plus size={16} aria-hidden='true' />
          <span>Add Product</span>
        </Link>
      </div>

      <ProductsToolbar
        searchInput={searchInput}
        onSearchChange={handleSearchChange}
        onClearSearch={clearSearch}
        category={filters.category}
        categoryOptions={categoryOptions}
        isCategoriesLoading={isCategoriesLoading}
        onCategoryChange={updateCategory}
        sort={filters.sort}
        onSortChange={updateSort}
        viewMode={filters.viewMode}
        onViewModeChange={updateViewMode}
        activeFilterCount={activeFilterCount}
        onOpenMobileFilters={() => setFilterDrawerOpen(true)}
      />

      {isLoading ? (
        <ProductsSkeleton viewMode={filters.viewMode} />
      ) : isError ? (
        <ErrorState
          variant='inline'
          title='Failed to load products'
          description='Check your connection and try again.'
          retryLabel='Retry'
          onRetry={() => refetch()}
        />
      ) : products.length === 0 ? (
        <ProductsEmptyState
          hasActiveFilters={activeFilterCount > 0}
          isOutOfRangePage={isOutOfRangePage}
          onResetFilters={resetAllFilters}
          onBackToFirstPage={() => updatePage(1)}
        />
      ) : (
        <div
          className={cn(
            'space-y-4 transition-opacity',
            isFetching && 'opacity-60',
          )}
        >
          {filters.viewMode === 'table' ? (
            <ProductsTable {...listViewProps} />
          ) : (
            <ProductsCardGrid {...listViewProps} />
          )}

          <Pagination
            page={filters.page}
            pageSize={pageSize}
            total={total}
            itemLabel='products'
            ariaLabel='Products pagination'
            isFetching={isFetching}
            onPageChange={updatePage}
          />
        </div>
      )}

      <ProductsFiltersDrawer
        open={isFilterDrawerOpen}
        onClose={() => setFilterDrawerOpen(false)}
        category={filters.category}
        categoryOptions={categoryOptions}
        isCategoriesLoading={isCategoriesLoading}
        onCategoryChange={updateCategory}
        sort={filters.sort}
        onSortChange={updateSort}
        onResetFilters={resetAllFilters}
      />

      <ProductEditDrawer
        product={editingProduct}
        onClose={closeEditDrawer}
        onSubmit={submitProductUpdate}
      />

      <ConfirmDialog
        open={Boolean(deletingProduct)}
        title='Delete Product'
        description={
          deletingProduct
            ? `Are you sure you want to remove "${deletingProduct.title}" from inventory?`
            : ''
        }
        confirmLabel='Delete'
        cancelLabel='Cancel'
        onConfirm={confirmProductDelete}
        onCancel={closeDeleteConfirm}
      />
    </div>
  );
}
