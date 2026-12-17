import { describe, expect, it } from 'vitest';
import {
  DEFAULT_INVENTORY_URL_STATE,
  parseInventorySearchParams,
  serializeInventorySearchParams,
} from '@/features/products/utils/url-params';

describe('url-params', () => {
  it('returns default state when URLSearchParams is empty', () => {
    const state = parseInventorySearchParams(new URLSearchParams());

    expect(state).toEqual(DEFAULT_INVENTORY_URL_STATE);
  });

  it('parses valid search, category, sort, and page parameters', () => {
    const params = new URLSearchParams(
      'search=%20phone%20&category=smartphones&sort=price_desc&page=3',
    );

    expect(parseInventorySearchParams(params)).toEqual({
      search: 'phone',
      category: 'smartphones',
      sort: 'price_desc',
      page: 3,
    });
  });

  it('falls back to defaults for invalid sort or invalid page', () => {
    const params = new URLSearchParams('sort=invalid&page=-2');

    expect(parseInventorySearchParams(params)).toEqual({
      search: '',
      category: '',
      sort: 'default',
      page: 1,
    });

    expect(
      parseInventorySearchParams(new URLSearchParams('page=1.5')),
    ).toMatchObject({ page: 1 });
  });

  it('serializes only non-default parameters', () => {
    expect(serializeInventorySearchParams(DEFAULT_INVENTORY_URL_STATE)).toBe(
      '',
    );

    expect(
      serializeInventorySearchParams({
        search: ' laptop ',
        category: 'laptops',
        sort: 'title_asc',
        page: 2,
      }),
    ).toBe('search=laptop&category=laptops&sort=title_asc&page=2');
  });
});
