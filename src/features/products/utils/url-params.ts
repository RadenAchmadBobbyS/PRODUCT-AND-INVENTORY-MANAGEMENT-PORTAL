import type { SortOption } from '@/features/products/types/product-query';

export interface InventoryUrlState {
  search: string;
  category: string;
  sort: SortOption;
  page: number;
}

export const DEFAULT_INVENTORY_URL_STATE: InventoryUrlState = {
  search: '',
  category: '',
  sort: 'default',
  page: 1,
};

const VALID_SORTS: readonly SortOption[] = [
  'default',
  'price_asc',
  'price_desc',
  'title_asc',
  'rating_desc',
];

function isValidSort(value: string | null): value is SortOption {
  return value !== null && (VALID_SORTS as readonly string[]).includes(value);
}

export function parseInventorySearchParams(
  params: URLSearchParams,
): InventoryUrlState {
  const search = params.get('search')?.trim() ?? '';
  const category = params.get('category')?.trim() ?? '';
  const sortParam = params.get('sort');
  const sort: SortOption = isValidSort(sortParam) ? sortParam : 'default';

  const rawPage = Number(params.get('page') ?? '1');
  const page = Number.isInteger(rawPage) && rawPage >= 1 ? rawPage : 1;

  return { search, category, sort, page };
}

export function serializeInventorySearchParams(
  state: InventoryUrlState,
): string {
  const params = new URLSearchParams();

  if (state.search.trim()) {
    params.set('search', state.search.trim());
  }
  if (state.category.trim()) {
    params.set('category', state.category.trim());
  }
  if (state.sort !== 'default') {
    params.set('sort', state.sort);
  }
  if (state.page > 1) {
    params.set('page', String(state.page));
  }

  return params.toString();
}
