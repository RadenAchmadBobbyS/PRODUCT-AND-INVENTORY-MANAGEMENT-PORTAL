import { describe, expect, it } from 'vitest';
import type { ValidationError } from 'yup';
import {
  SKU_CODE_PATTERN,
  findDuplicateSkuIndices,
  pricingVariationsSchema,
  productVariationSchema,
} from '@/features/product-wizard/schemas/pricing-variations-schema';
import { createValidVariation } from '@/test/fixtures/product-wizard';

describe('pricingVariationsSchema', () => {
  it('validates SKU_CODE_PATTERN strictly', () => {
    expect(SKU_CODE_PATTERN.test('SKU-RED-1001')).toBe(true);
    expect(SKU_CODE_PATTERN.test('SKU-AB-1001')).toBe(false);
    expect(SKU_CODE_PATTERN.test('sku-red-1001')).toBe(false);
    expect(SKU_CODE_PATTERN.test('SKU-RED-100')).toBe(false);
    expect(SKU_CODE_PATTERN.test('PRD-RED-1001')).toBe(false);
  });

  it('detects duplicate SKUs case-insensitively and ignores blanks', () => {
    expect(findDuplicateSkuIndices(undefined).size).toBe(0);

    const duplicates = findDuplicateSkuIndices([
      { skuCode: ' sku-red-1001 ' },
      { skuCode: '' },
      { skuCode: 'SKU-RED-1001' },
      { skuCode: 'SKU-BLU-2002' },
    ]);

    expect(Array.from(duplicates.entries())).toEqual([
      ['SKU-RED-1001', [0, 2]],
    ]);
  });

  it('validates price > 0, integer stock >= 0, and optional discount 0..99', async () => {
    const valid = await pricingVariationsSchema.validate({
      price: 199.5,
      stock: 0,
      discountPercentage: '',
      variations: [],
    });

    expect(valid).toEqual({
      price: 199.5,
      stock: 0,
      discountPercentage: undefined,
      variations: [],
    });

    await expect(
      pricingVariationsSchema.validate({
        price: 0,
        stock: 5,
        variations: [],
      }),
    ).rejects.toThrow('Base price must be greater than 0');

    await expect(
      pricingVariationsSchema.validate({
        price: 10,
        stock: 2.5,
        variations: [],
      }),
    ).rejects.toThrow('Stock quantity must be a whole number');

    await expect(
      pricingVariationsSchema.validate({
        price: 10,
        stock: -1,
        variations: [],
      }),
    ).rejects.toThrow('Stock quantity cannot be negative');

    await expect(
      pricingVariationsSchema.validate({
        price: 10,
        stock: 1,
        discountPercentage: 100,
        variations: [],
      }),
    ).rejects.toThrow('Discount cannot exceed 99%');
  });

  it('validates variation SKU format and negative extraPrice', async () => {
    await expect(
      productVariationSchema.validate(
        createValidVariation({ skuCode: 'INVALID-SKU' }),
      ),
    ).rejects.toThrow(
      'SKU must follow format SKU-XXX-0000 (e.g. SKU-RED-1001)',
    );

    await expect(
      productVariationSchema.validate(createValidVariation({ extraPrice: -5 })),
    ).rejects.toThrow('Extra price cannot be negative');
  });

  it('rejects duplicate SKU codes across variations with indexed paths', async () => {
    let caught: ValidationError | null = null;

    try {
      await pricingVariationsSchema.validate(
        {
          price: 100,
          stock: 10,
          variations: [
            createValidVariation({ skuCode: 'SKU-RED-1001' }),
            createValidVariation({ color: 'Blue', skuCode: 'SKU-RED-1001' }),
          ],
        },
        { abortEarly: false },
      );
    } catch (error) {
      caught = error as ValidationError;
    }

    expect(caught).not.toBeNull();
    const paths = caught?.inner.map((item) => item.path);
    expect(paths).toEqual(['variations[0].skuCode', 'variations[1].skuCode']);
    expect(caught?.errors).toContain(
      'Duplicate SKU code "SKU-RED-1001" within variations',
    );
  });
});
