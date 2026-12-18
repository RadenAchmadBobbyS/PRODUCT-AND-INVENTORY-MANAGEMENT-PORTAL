import { describe, expect, it } from 'vitest';
import { productWizardSchema } from '@/features/product-wizard/schemas/product-wizard-schema';
import { createValidWizardValues } from '@/test/fixtures/product-wizard';

describe('productWizardSchema', () => {
  it('validates a complete multi-step product payload', async () => {
    const input = createValidWizardValues({
      requiresFragileHandling: true,
      hazardousDisclaimer: true,
      specialShippingNotes: 'Keep upright and cushioned during transit.',
    });

    const parsed = await productWizardSchema.validate(input);
    expect(parsed.title).toBe(input.title);
    expect(parsed.variations).toHaveLength(1);
    expect(parsed.hazardousDisclaimer).toBe(true);
  });

  it('collects errors across all wizard sections when invalid', async () => {
    const invalid = createValidWizardValues({
      title: 'ab',
      price: 0,
      requiresFragileHandling: true,
      hazardousDisclaimer: false,
      specialShippingNotes: 'short',
    });

    await expect(
      productWizardSchema.validate(invalid, { abortEarly: false }),
    ).rejects.toMatchObject({
      errors: expect.arrayContaining([
        'Product title must be at least 3 characters',
        'Base price must be greater than 0',
        'You must acknowledge the hazardous material disclaimer',
        'Special shipping notes must be at least 10 characters',
      ]),
    });
  });
});
