'use client';

import { Button } from '@/components/ui/button';
import { Drawer } from '@/components/ui/drawer';
import type { SelectOption } from '@/components/ui/select';
import type { SortOption } from '@/features/products/types/product-query';
import { ProductsFilterFields } from './products-filter-fields';

interface ProductsFiltersDrawerProps {
  open: boolean;
  onClose: () => void;
  category: string;
  categoryOptions: readonly SelectOption[];
  isCategoriesLoading: boolean;
  onCategoryChange: (category: string) => void;
  sort: SortOption;
  onSortChange: (sort: SortOption) => void;
  onResetFilters: () => void;
}

export function ProductsFiltersDrawer({
  open,
  onClose,
  category,
  categoryOptions,
  isCategoriesLoading,
  onCategoryChange,
  sort,
  onSortChange,
  onResetFilters,
}: ProductsFiltersDrawerProps) {
  return (
    <Drawer
      open={open}
      onClose={onClose}
      title='Filter & Sort'
      description='Narrow down inventory items by category or sort order.'
      side='right'
      footer={
        <div className='flex items-center gap-2'>
          <Button
            variant='outline'
            onClick={() => {
              onResetFilters();
              onClose();
            }}
            className='flex-1'
          >
            Reset
          </Button>

          <Button variant='primary' onClick={onClose} className='flex-1'>
            Apply
          </Button>
        </div>
      }
    >
      <div className='p-5'>
        <ProductsFilterFields
          layout='stack'
          showLabels
          category={category}
          categoryOptions={categoryOptions}
          isCategoriesLoading={isCategoriesLoading}
          onCategoryChange={onCategoryChange}
          sort={sort}
          onSortChange={onSortChange}
        />
      </div>
    </Drawer>
  );
}
