import { describe, expect, it } from 'vitest';
import {
  formatCategoryName,
  formatCurrency,
  formatProductMeta,
  formatSavedTimestamp,
  getStockBadge,
} from '@/lib/format';

describe('format helpers', () => {
  it('formats USD currency and category names', () => {
    expect(formatCurrency(1299.5)).toBe('$1,299.50');
    expect(formatCategoryName('home-decoration')).toBe('home decoration');
  });

  it('formats product metadata with brand and optional SKU', () => {
    expect(formatProductMeta('  Apple ', ' SKU-APP-0001 ')).toBe(
      'Apple · SKU-APP-0001',
    );
    expect(formatProductMeta(undefined, '')).toBe('Unbranded');
  });

  it('maps stock count to badge tone and label', () => {
    expect(getStockBadge(0)).toEqual({ label: 'Out of Stock', tone: 'danger' });
    expect(getStockBadge(5)).toEqual({ label: 'Low (5)', tone: 'warning' });
    expect(getStockBadge(25)).toEqual({
      label: 'In Stock (25)',
      tone: 'success',
    });
  });

  it('formats saved timestamps and handles invalid ISO strings', () => {
    expect(formatSavedTimestamp('not-a-date')).toBe('recently');
    expect(formatSavedTimestamp('2026-01-15T10:30:00.000Z')).not.toBe(
      'recently',
    );
  });
});
