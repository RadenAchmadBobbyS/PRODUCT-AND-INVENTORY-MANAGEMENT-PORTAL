'use client';

import { Select, type SelectOption } from '@/components/ui/select';
import { PRODUCT_SORT_OPTIONS } from '@/features/products/constants/product-filters';
import type { SortOption } from '@/features/products/types/product-query';

interface ProductsFilterFieldsProps {
  category: string;
  categoryOptions: readonly SelectOption[];
  isCategoriesLoading: boolean;
  onCategoryChange: (category: string) => void;
  sort: SortOption;
  onSortChange: (sort: SortOption) => void;
  layout?: 'row' | 'stack';
  showLabels?: boolean;
}

export function ProductsFilterFields({
  category,
  categoryOptions,
  isCategoriesLoading,
  onCategoryChange,
  sort,
  onSortChange,
  layout = 'row',
  showLabels = false,
}: ProductsFilterFieldsProps) {
  const isRow = layout === 'row';

  return (
    <div className={isRow ? 'grid grid-cols-2 gap-3' : 'space-y-5'}>
      <Select
        label={showLabels ? 'Category' : undefined}
        aria-label='Filter by category'
        placeholder='All Categories'
        value={category}
        disabled={isCategoriesLoading}
        options={categoryOptions}
        onChange={(event) => onCategoryChange(event.target.value)}
        className={isRow ? 'min-w-44' : undefined}
      />

      <Select
        label={showLabels ? 'Sort By' : undefined}
        aria-label='Sort products'
        value={sort}
        options={PRODUCT_SORT_OPTIONS}
        onChange={(event) => onSortChange(event.target.value as SortOption)}
        className={isRow ? 'min-w-44' : undefined}
      />
    </div>
  );
}
