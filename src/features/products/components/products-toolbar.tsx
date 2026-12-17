'use client';

import { SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SearchInput } from '@/components/ui/search-input';
import type { SelectOption } from '@/components/ui/select';
import { ViewToggle } from '@/components/ui/view-toggle';
import type { SortOption } from '@/features/products/types/product-query';
import type { ViewMode } from '@/types/common';
import { ProductsFilterFields } from './products-filter-fields';

interface ProductsToolbarProps {
  searchInput: string;
  onSearchChange: (value: string) => void;
  onClearSearch: () => void;
  category: string;
  categoryOptions: readonly SelectOption[];
  isCategoriesLoading: boolean;
  onCategoryChange: (category: string) => void;
  sort: SortOption;
  onSortChange: (sort: SortOption) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  activeFilterCount: number;
  onResetFilters: () => void;
  onOpenMobileFilters: () => void;
}

export function ProductsToolbar({
  searchInput,
  onSearchChange,
  onClearSearch,
  category,
  categoryOptions,
  isCategoriesLoading,
  onCategoryChange,
  sort,
  onSortChange,
  viewMode,
  onViewModeChange,
  activeFilterCount,
  onResetFilters,
  onOpenMobileFilters,
}: ProductsToolbarProps) {
  return (
    <div className='flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3 lg:flex-row lg:items-center lg:justify-between'>
      <div className='flex flex-1 flex-col gap-3 sm:flex-row sm:items-center'>
        <SearchInput
          value={searchInput}
          onChange={onSearchChange}
          onClear={onClearSearch}
          aria-label='Search products'
          placeholder='Search products...'
          containerClassName='flex-1 lg:max-w-sm'
        />

        <div className='hidden lg:block'>
          <ProductsFilterFields
            layout='row'
            category={category}
            categoryOptions={categoryOptions}
            isCategoriesLoading={isCategoriesLoading}
            onCategoryChange={onCategoryChange}
            sort={sort}
            onSortChange={onSortChange}
          />
        </div>
      </div>

      <div className='flex items-center justify-between gap-2 lg:justify-end'>
        <div className='flex items-center gap-2'>
          <Button
            variant='outline'
            size='sm'
            onClick={onOpenMobileFilters}
            className='py-2 lg:hidden'
          >
            <SlidersHorizontal size={14} />
            <span>
              Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
            </span>
          </Button>
        </div>

        <ViewToggle value={viewMode} onChange={onViewModeChange} />
      </div>
    </div>
  );
}
