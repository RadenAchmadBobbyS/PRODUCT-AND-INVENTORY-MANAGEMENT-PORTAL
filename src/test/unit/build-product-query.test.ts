import { describe, expect, it } from 'vitest';
import {
  buildProductQueryString,
  buildProductSearchParams,
} from '@/features/products/utils/build-product-query';

describe('build-product-query', () => {
  it('returns empty query string when no arguments are provided', () => {
    expect(buildProductQueryString()).toBe('');
    expect(buildProductSearchParams().toString()).toBe('');
  });

  it('serializes limit, skip, sortBy, and order when provided', () => {
    const query = buildProductQueryString({
      limit: 10,
      skip: 20,
      sortBy: 'price',
      order: 'desc',
    });

    expect(query).toBe('limit=10&skip=20&sortBy=price&order=desc');
  });

  it('ignores order when sortBy is omitted', () => {
    const query = buildProductQueryString({
      limit: 5,
      skip: 0,
      order: 'asc',
    });

    expect(query).toBe('limit=5&skip=0');
  });
});
