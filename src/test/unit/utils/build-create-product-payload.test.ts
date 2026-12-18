import { describe, expect, it } from 'vitest';
import { buildCreateProductPayload } from '@/features/product-wizard/utils/build-create-product-payload';
import {
  createValidVariation,
  createValidWizardValues,
} from '@/test/fixtures/product-wizard';

describe('buildCreateProductPayload', () => {
  it('builds standard shipping payload, trims strings, and uppercases primary SKU', () => {
    const payload = buildCreateProductPayload(
      createValidWizardValues({
        title: '  Studio Monitor  ',
        brand: '  Yamaha  ',
        category: '  smartphones  ',
        description: '  Reference studio monitor speakers for mixing.  ',
        variations: [createValidVariation({ skuCode: '  sku-yam-1001  ' })],
      }),
    );

    expect(payload).toEqual({
      title: 'Studio Monitor',
      brand: 'Yamaha',
      category: 'smartphones',
      description: 'Reference studio monitor speakers for mixing.',
      price: 299.99,
      stock: 40,
      weight: 0.45,
      dimensions: { width: 18, height: 22, depth: 8 },
      shippingInformation: 'Standard shipping',
      discountPercentage: 10,
      sku: 'SKU-YAM-1001',
    });
  });

  it('includes fragile notes when enabled and omits optional fields when empty', () => {
    const payload = buildCreateProductPayload(
      createValidWizardValues({
        discountPercentage: undefined,
        variations: [],
        requiresFragileHandling: true,
        hazardousDisclaimer: true,
        specialShippingNotes: '  Handle glass panel carefully  ',
      }),
    );

    expect(payload.shippingInformation).toBe(
      'Fragile handling required: Handle glass panel carefully',
    );
    expect('discountPercentage' in payload).toBe(false);
    expect('sku' in payload).toBe(false);
  });
});
