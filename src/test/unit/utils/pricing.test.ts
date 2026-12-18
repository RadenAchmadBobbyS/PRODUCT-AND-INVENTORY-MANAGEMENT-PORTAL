import { describe, expect, it } from 'vitest';
import { calculateEffectivePrice } from '@/features/product-wizard/utils/pricing';

describe('calculateEffectivePrice', () => {
  it('computes discounted price accurately', () => {
    expect(calculateEffectivePrice(200, 25)).toEqual({
      basePrice: 200,
      discount: 25,
      effectivePrice: 150,
    });
  });

  it('clamps discount between 0 and 99 and falls back to 0 for invalid inputs', () => {
    expect(calculateEffectivePrice(100, -10)).toEqual({
      basePrice: 100,
      discount: 0,
      effectivePrice: 100,
    });

    const maxDiscountResult = calculateEffectivePrice(100, 150);
    expect(maxDiscountResult.basePrice).toBe(100);
    expect(maxDiscountResult.discount).toBe(99);
    expect(maxDiscountResult.effectivePrice).toBeCloseTo(1, 5);

    expect(calculateEffectivePrice(Number.NaN, 'invalid')).toEqual({
      basePrice: 0,
      discount: 0,
      effectivePrice: 0,
    });
  });
});
