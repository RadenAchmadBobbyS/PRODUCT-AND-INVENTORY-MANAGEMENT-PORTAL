import { describe, expect, it, vi } from 'vitest';
import type { ProductsApiResponse } from '@/features/products/types/product';
import {
  applyProductDeleteToList,
  applyProductUpdateToItem,
  applyProductUpdateToList,
  undoCachePatches,
} from '@/features/products/utils/optimistic-product-cache';
import { mockProduct } from '@/test/mocks/handlers';

describe('optimistic-product-cache', () => {
  it('updates matching product fields and skips undefined values', () => {
    const item = { ...mockProduct };
    applyProductUpdateToItem(item, {
      title: 'iPhone 15 Pro',
      price: undefined,
      stock: 12,
    });

    expect(item.title).toBe('iPhone 15 Pro');
    expect(item.price).toBe(mockProduct.price);
    expect(item.stock).toBe(12);
  });

  it('updates product in list and returns previous title, or undefined when missing', () => {
    const list: ProductsApiResponse = {
      products: [{ ...mockProduct }],
      total: 1,
      skip: 0,
      limit: 10,
    };

    expect(
      applyProductUpdateToList(list, 1, { title: 'Updated Title', price: 899 }),
    ).toBe('iPhone 15');
    expect(list.products[0]?.title).toBe('Updated Title');
    expect(list.products[0]?.price).toBe(899);

    expect(applyProductUpdateToList(list, 999, { price: 100 })).toBeUndefined();
  });

  it('deletes product from list, floors total at 0, and returns undefined if missing', () => {
    const list: ProductsApiResponse = {
      products: [{ ...mockProduct }],
      total: 0,
      skip: 0,
      limit: 10,
    };

    expect(applyProductDeleteToList(list, 1)).toBe('iPhone 15');
    expect(list.products).toHaveLength(0);
    expect(list.total).toBe(0);
    expect(applyProductDeleteToList(list, 1)).toBeUndefined();
  });

  it('invokes undo on every cache patch', () => {
    const undoA = vi.fn();
    const undoB = vi.fn();

    undoCachePatches([{ undo: undoA }, { undo: undoB }]);

    expect(undoA).toHaveBeenCalledTimes(1);
    expect(undoB).toHaveBeenCalledTimes(1);
  });
});
