'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useDebounce } from '@/hooks/use-debounce';
import { PRODUCT_CONFIG } from '@/lib/constants/app';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  resetUrlInitialization,
  selectProductsFilter,
  setViewMode,
  syncFiltersFromUrl,
} from '@/features/products/store/products-filter-slice';
import type { SortOption } from '@/features/products/types/product-query';
import type { ViewMode } from '@/features/products/types/product-ui';
import {
  DEFAULT_INVENTORY_URL_STATE,
  parseInventorySearchParams,
  serializeInventorySearchParams,
  type InventoryUrlState,
} from '@/features/products/utils/url-params';

export function useProductsQueryState() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();

  const filters = useAppSelector(selectProductsFilter);
  const searchParamsString = searchParams.toString();

  const urlState = useMemo(
    () => parseInventorySearchParams(new URLSearchParams(searchParamsString)),
    [searchParamsString],
  );

  const [searchDraft, setSearchDraft] = useState<string | null>(null);
  const searchInput = searchDraft ?? urlState.search;
  const debouncedSearch = useDebounce(
    searchInput,
    PRODUCT_CONFIG.searchDebounceMs,
  );

  useEffect(() => {
    dispatch(syncFiltersFromUrl(urlState));
  }, [dispatch, urlState]);

  useEffect(() => {
    return () => {
      dispatch(resetUrlInitialization());
    };
  }, [dispatch]);

  useEffect(() => {
    const handlePopState = () => setSearchDraft(null);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const applyUrlState = useCallback(
    (nextState: InventoryUrlState) => {
      dispatch(syncFiltersFromUrl(nextState));

      const nextQuery = serializeInventorySearchParams(nextState);
      if (nextQuery !== searchParamsString) {
        router.replace(nextQuery ? `${pathname}?${nextQuery}` : pathname, {
          scroll: false,
        });
      }
    },
    [dispatch, pathname, router, searchParamsString],
  );

  useEffect(() => {
    if (!filters.isInitializedFromUrl) return;

    const trimmed = debouncedSearch.trim();
    if (trimmed !== searchInput.trim() || trimmed === urlState.search) return;

    applyUrlState({ ...urlState, search: trimmed, page: 1 });
  }, [
    applyUrlState,
    debouncedSearch,
    filters.isInitializedFromUrl,
    searchInput,
    urlState,
  ]);

  const clearSearch = useCallback(() => {
    setSearchDraft(null);
    applyUrlState({ ...urlState, search: '', page: 1 });
  }, [applyUrlState, urlState]);

  const updateCategory = useCallback(
    (category: string) => {
      applyUrlState({ ...urlState, category, page: 1 });
    },
    [applyUrlState, urlState],
  );

  const updateSort = useCallback(
    (sort: SortOption) => {
      applyUrlState({ ...urlState, sort, page: 1 });
    },
    [applyUrlState, urlState],
  );

  const updatePage = useCallback(
    (page: number) => {
      applyUrlState({
        ...urlState,
        page: Number.isInteger(page) && page >= 1 ? page : 1,
      });
    },
    [applyUrlState, urlState],
  );

  const updateViewMode = useCallback(
    (mode: ViewMode) => {
      dispatch(setViewMode(mode));
    },
    [dispatch],
  );

  const resetAllFilters = useCallback(() => {
    setSearchDraft(null);
    applyUrlState(DEFAULT_INVENTORY_URL_STATE);
  }, [applyUrlState]);

  const activeFilterCount =
    (filters.search ? 1 : 0) +
    (filters.category ? 1 : 0) +
    (filters.sort !== 'default' ? 1 : 0);

  return {
    filters,
    searchInput,
    handleSearchChange: setSearchDraft,
    clearSearch,
    updateCategory,
    updateSort,
    updatePage,
    updateViewMode,
    resetAllFilters,
    activeFilterCount,
  };
}
