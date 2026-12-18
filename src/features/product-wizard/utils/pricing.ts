export interface EffectivePriceResult {
  basePrice: number;
  discount: number;
  effectivePrice: number;
}

export function calculateEffectivePrice(
  rawPrice: unknown,
  rawDiscount: unknown,
): EffectivePriceResult {
  const basePrice =
    typeof rawPrice === 'number' && Number.isFinite(rawPrice) ? rawPrice : 0;
  const discount =
    typeof rawDiscount === 'number' && Number.isFinite(rawDiscount)
      ? Math.min(Math.max(rawDiscount, 0), 99)
      : 0;
  const effectivePrice = basePrice * (1 - discount / 100);

  return { basePrice, discount, effectivePrice };
}
