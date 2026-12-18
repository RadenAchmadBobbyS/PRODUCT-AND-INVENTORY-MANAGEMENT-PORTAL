import { describe, expect, it } from 'vitest';
import { basicInfoSchema } from '@/features/product-wizard/schemas/basic-info-schema';

const validBasicInfo = {
  title: 'Ergonomic Mechanical Keyboard',
  brand: 'Keychron',
  category: 'laptops',
  description:
    'Compact hot-swappable mechanical keyboard with aluminum chassis.',
};

describe('basicInfoSchema', () => {
  it('accepts valid basic info and trims surrounding whitespace', async () => {
    const parsed = await basicInfoSchema.validate({
      title: '  Ergonomic Mechanical Keyboard  ',
      brand: '  Keychron  ',
      category: '  laptops  ',
      description: `  ${validBasicInfo.description}  `,
    });

    expect(parsed).toEqual(validBasicInfo);
  });

  it('rejects missing required fields', async () => {
    await expect(
      basicInfoSchema.validate(
        { title: '', brand: '', category: '', description: '' },
        { abortEarly: false },
      ),
    ).rejects.toMatchObject({
      errors: expect.arrayContaining([
        'Product title is required',
        'Brand is required',
        'Category is required',
        'Description is required',
      ]),
    });
  });

  it('enforces title length bounds (3..100) and description minimum (20)', async () => {
    await expect(
      basicInfoSchema.validate({
        ...validBasicInfo,
        title: 'ab',
      }),
    ).rejects.toThrow('Product title must be at least 3 characters');

    await expect(
      basicInfoSchema.validate({
        ...validBasicInfo,
        title: 'a'.repeat(101),
      }),
    ).rejects.toThrow('Product title must be at most 100 characters');

    await expect(
      basicInfoSchema.validate({
        ...validBasicInfo,
        description: 'Too short desc',
      }),
    ).rejects.toThrow('Description must be at least 20 characters');
  });
});
