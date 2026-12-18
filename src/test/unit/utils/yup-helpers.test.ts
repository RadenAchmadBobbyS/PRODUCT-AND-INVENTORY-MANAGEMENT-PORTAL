import { describe, expect, it } from 'vitest';
import { cn } from '@/lib/cn';
import { ROUTES } from '@/lib/constants/app';
import { isRecord } from '@/lib/type-guards';
import { emptyOrNaNToUndefined } from '@/lib/yup';

describe('common lib helpers', () => {
  it('converts empty strings, whitespace, null, and NaN to undefined', () => {
    expect(emptyOrNaNToUndefined(0, '')).toBeUndefined();
    expect(emptyOrNaNToUndefined(0, '   ')).toBeUndefined();
    expect(emptyOrNaNToUndefined(0, null)).toBeUndefined();
    expect(emptyOrNaNToUndefined(Number.NaN, 'abc')).toBeUndefined();
    expect(emptyOrNaNToUndefined(42, '42')).toBe(42);
  });

  it('joins truthy class names with cn', () => {
    expect(cn('px-4', false, null, undefined, 'py-2')).toBe('px-4 py-2');
  });

  it('detects plain object records with isRecord', () => {
    expect(isRecord({ a: 1 })).toBe(true);
    expect(isRecord(null)).toBe(false);
    expect(isRecord('text')).toBe(false);
  });

  it('builds dynamic product detail route', () => {
    expect(ROUTES.productDetail(42)).toBe('/products/42');
  });
});
