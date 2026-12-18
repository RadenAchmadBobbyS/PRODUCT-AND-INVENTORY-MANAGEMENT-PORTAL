import { describe, expect, it } from 'vitest';
import { resolveInventoryPageData } from '@/features/products/utils/resolve-inventory-page';
import { mockProduct } from '@/test/mocks/handlers';

describe('resolveInventoryPageData', () => {
  it('returns empty results when data is undefined', () => {
    expect(
      resolveInventoryPageData({
        data: undefined,
        category: '',
        isCombinedSearchAndCategory: false,
        page: 1,
        pageSize: 10,
      }),
    ).toEqual({ products: [], total: 0 });
  });

  it('returns raw API products and total when not combining search and category', () => {
    const response = {
      products: [mockProduct],
      total: 42,
      skip: 0,
      limit: 10,
    };

    expect(
      resolveInventoryPageData({
        data: response,
        category: 'smartphones',
        isCombinedSearchAndCategory: false,
        page: 1,
        pageSize: 10,
      }),
    ).toEqual({ products: [mockProduct], total: 42 });
  });

  it('filters by category and paginates client-side in combined search+category mode', () => {
    const p1 = { ...mockProduct, id: 1, category: 'smartphones' };
    const p2 = { ...mockProduct, id: 2, category: 'laptops' };
    const p3 = { ...mockProduct, id: 3, category: 'smartphones' };
    const p4 = { ...mockProduct, id: 4, category: 'smartphones' };

    const result = resolveInventoryPageData({
      data: { products: [p1, p2, p3, p4], total: 4, skip: 0, limit: 0 },
      category: 'smartphones',
      isCombinedSearchAndCategory: true,
      page: 2,
      pageSize: 2,
    });

    expect(result).toEqual({
      products: [p4],
      total: 3,
    });
  });
});
