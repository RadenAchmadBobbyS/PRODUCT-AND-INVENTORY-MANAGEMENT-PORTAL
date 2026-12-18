import { describe, expect, it } from 'vitest';
import { shippingDetailsSchema } from '@/features/product-wizard/schemas/shipping-details-schema';

const standardShipping = {
  weight: 1.5,
  dimensions: { width: 20, height: 10, depth: 5 },
  requiresFragileHandling: false,
  hazardousDisclaimer: false,
  specialShippingNotes: '',
};

describe('shippingDetailsSchema', () => {
  it('accepts standard shipping without disclaimer or special notes', async () => {
    const parsed = await shippingDetailsSchema.validate(standardShipping);
    expect(parsed.requiresFragileHandling).toBe(false);
    expect(parsed.weight).toBe(1.5);
  });

  it('rejects non-positive weight and dimensions', async () => {
    await expect(
      shippingDetailsSchema.validate(
        {
          ...standardShipping,
          weight: 0,
          dimensions: { width: -1, height: 0, depth: Number.NaN },
        },
        { abortEarly: false },
      ),
    ).rejects.toMatchObject({
      errors: expect.arrayContaining([
        'Weight must be greater than 0',
        'Width must be greater than 0',
        'Height must be greater than 0',
        'Depth is required',
      ]),
    });
  });

  it('requires hazardousDisclaimer=true and specialShippingNotes >= 10 chars when fragile', async () => {
    await expect(
      shippingDetailsSchema.validate(
        {
          ...standardShipping,
          requiresFragileHandling: true,
          hazardousDisclaimer: false,
          specialShippingNotes: 'Short',
        },
        { abortEarly: false },
      ),
    ).rejects.toMatchObject({
      errors: expect.arrayContaining([
        'You must acknowledge the hazardous material disclaimer',
        'Special shipping notes must be at least 10 characters',
      ]),
    });

    await expect(
      shippingDetailsSchema.validate({
        ...standardShipping,
        requiresFragileHandling: true,
        hazardousDisclaimer: true,
        specialShippingNotes: '   ',
      }),
    ).rejects.toThrow('Special shipping notes are required for fragile items');

    const validFragile = await shippingDetailsSchema.validate({
      ...standardShipping,
      requiresFragileHandling: true,
      hazardousDisclaimer: true,
      specialShippingNotes: '  Double-boxed with foam cushioning  ',
    });

    expect(validFragile.specialShippingNotes).toBe(
      'Double-boxed with foam cushioning',
    );
  });
});
