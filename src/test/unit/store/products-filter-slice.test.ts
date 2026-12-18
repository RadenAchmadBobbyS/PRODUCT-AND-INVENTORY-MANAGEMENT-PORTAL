import { describe, expect, it } from 'vitest';
import productsFilterReducer, {
  resetFilters,
  resetUrlInitialization,
  selectProductsFilter,
  setCategory,
  setPage,
  setSearch,
  setSort,
  setViewMode,
  syncFiltersFromUrl,
} from '@/features/products/store/products-filter-slice';
import { makeStore } from '@/store/store';

describe('productsFilterSlice', () => {
  it('updates search, category, sort, and resets page to 1 only when changed', () => {
    let state = productsFilterReducer(undefined, setPage(3));
    expect(state.page).toBe(3);

    state = productsFilterReducer(state, setSearch('  phone  '));
    expect(state.search).toBe('phone');
    expect(state.page).toBe(1);

    state = productsFilterReducer(state, setPage(2));
    state = productsFilterReducer(state, setSearch('phone'));
    expect(state.page).toBe(2);

    state = productsFilterReducer(state, setCategory('smartphones'));
    expect(state.category).toBe('smartphones');
    expect(state.page).toBe(1);

    state = productsFilterReducer(state, setPage(4));
    state = productsFilterReducer(state, setSort('price_desc'));
    expect(state.sort).toBe('price_desc');
    expect(state.page).toBe(1);
  });

  it('validates page numbers, toggles viewMode, and resets filters', () => {
    let state = productsFilterReducer(undefined, setPage(0));
    expect(state.page).toBe(1);

    state = productsFilterReducer(state, setPage(1.5));
    expect(state.page).toBe(1);

    state = productsFilterReducer(state, setViewMode('card'));
    expect(state.viewMode).toBe('card');

    state = productsFilterReducer(state, setCategory('laptops'));
    state = productsFilterReducer(state, resetFilters());
    expect(state).toMatchObject({
      search: '',
      category: '',
      sort: 'default',
      page: 1,
      viewMode: 'card',
    });
  });

  it('syncs from URL idempotently and exposes selector via store', () => {
    const store = makeStore();

    store.dispatch(
      syncFiltersFromUrl({
        search: 'watch',
        category: 'mens-watches',
        sort: 'rating_desc',
        page: 2,
      }),
    );

    const firstSnapshot = selectProductsFilter(store.getState());
    expect(firstSnapshot).toMatchObject({
      search: 'watch',
      category: 'mens-watches',
      sort: 'rating_desc',
      page: 2,
      isInitializedFromUrl: true,
    });

    store.dispatch(
      syncFiltersFromUrl({
        search: 'watch',
        category: 'mens-watches',
        sort: 'rating_desc',
        page: 2,
      }),
    );
    expect(selectProductsFilter(store.getState())).toBe(firstSnapshot);

    store.dispatch(resetUrlInitialization());
    expect(selectProductsFilter(store.getState()).isInitializedFromUrl).toBe(
      false,
    );
  });
});
