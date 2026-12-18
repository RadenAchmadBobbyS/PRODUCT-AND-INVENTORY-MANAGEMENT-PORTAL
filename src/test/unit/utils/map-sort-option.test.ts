import { describe, expect, it } from 'vitest';
import { mapSortOptionToApiParams } from '@/features/products/utils/map-sort-option';

describe('mapSortOptionToApiParams', () => {
  it('returns empty object for default sort', () => {
    expect(mapSortOptionToApiParams('default')).toEqual({});
  });

  it('maps each sort option to DummyJSON sortBy and order parameters', () => {
    expect(mapSortOptionToApiParams('price_asc')).toEqual({
      sortBy: 'price',
      order: 'asc',
    });
    expect(mapSortOptionToApiParams('price_desc')).toEqual({
      sortBy: 'price',
      order: 'desc',
    });
    expect(mapSortOptionToApiParams('title_asc')).toEqual({
      sortBy: 'title',
      order: 'asc',
    });
    expect(mapSortOptionToApiParams('rating_desc')).toEqual({
      sortBy: 'rating',
      order: 'desc',
    });
  });
});
