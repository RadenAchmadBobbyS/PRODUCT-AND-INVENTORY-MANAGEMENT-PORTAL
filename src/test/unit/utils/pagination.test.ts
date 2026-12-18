import { describe, expect, it } from 'vitest';
import { buildPaginationRange } from '@/lib/pagination';

describe('buildPaginationRange', () => {
  it('returns all pages when totalPages <= 7', () => {
    expect(buildPaginationRange(1, 0)).toEqual([]);
    expect(buildPaginationRange(2, 5)).toEqual([1, 2, 3, 4, 5]);
    expect(buildPaginationRange(4, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it('renders ellipsis appropriately on left, right, and both sides', () => {
    expect(buildPaginationRange(2, 10)).toEqual([1, 2, 3, 'ellipsis', 10]);
    expect(buildPaginationRange(5, 10)).toEqual([
      1,
      'ellipsis',
      4,
      5,
      6,
      'ellipsis',
      10,
    ]);
    expect(buildPaginationRange(9, 10)).toEqual([1, 'ellipsis', 8, 9, 10]);
  });
});
