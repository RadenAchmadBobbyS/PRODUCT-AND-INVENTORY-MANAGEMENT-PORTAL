import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { SortOption } from '@/features/products/types/product-query';
import type { ViewMode } from '@/features/products/types/product-ui';
import {
  DEFAULT_INVENTORY_URL_STATE,
  type InventoryUrlState,
} from '@/features/products/utils/url-params';
import type { RootState } from '@/store/store';

export interface ProductsFilterState extends InventoryUrlState {
  viewMode: ViewMode;
  isInitializedFromUrl: boolean;
}

const initialState: ProductsFilterState = {
  ...DEFAULT_INVENTORY_URL_STATE,
  viewMode: 'table',
  isInitializedFromUrl: false,
};

const productsFilterSlice = createSlice({
  name: 'productsFilter',
  initialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      const normalized = action.payload.trim();
      if (state.search !== normalized) {
        state.search = normalized;
        state.page = 1;
      }
    },
    setCategory(state, action: PayloadAction<string>) {
      if (state.category !== action.payload) {
        state.category = action.payload;
        state.page = 1;
      }
    },
    setSort(state, action: PayloadAction<SortOption>) {
      if (state.sort !== action.payload) {
        state.sort = action.payload;
        state.page = 1;
      }
    },
    setPage(state, action: PayloadAction<number>) {
      state.page =
        Number.isInteger(action.payload) && action.payload >= 1
          ? action.payload
          : 1;
    },
    setViewMode(state, action: PayloadAction<ViewMode>) {
      state.viewMode = action.payload;
    },
    resetFilters(state) {
      state.search = DEFAULT_INVENTORY_URL_STATE.search;
      state.category = DEFAULT_INVENTORY_URL_STATE.category;
      state.sort = DEFAULT_INVENTORY_URL_STATE.sort;
      state.page = DEFAULT_INVENTORY_URL_STATE.page;
    },
    syncFiltersFromUrl(state, action: PayloadAction<InventoryUrlState>) {
      if (
        state.isInitializedFromUrl &&
        state.search === action.payload.search &&
        state.category === action.payload.category &&
        state.sort === action.payload.sort &&
        state.page === action.payload.page
      ) {
        return;
      }

      state.search = action.payload.search;
      state.category = action.payload.category;
      state.sort = action.payload.sort;
      state.page = action.payload.page;
      state.isInitializedFromUrl = true;
    },
    resetUrlInitialization(state) {
      state.isInitializedFromUrl = false;
    },
  },
});

export const {
  setSearch,
  setCategory,
  setSort,
  setPage,
  setViewMode,
  resetFilters,
  syncFiltersFromUrl,
  resetUrlInitialization,
} = productsFilterSlice.actions;

export const selectProductsFilter = (state: RootState) => state.productsFilter;

export default productsFilterSlice.reducer;
