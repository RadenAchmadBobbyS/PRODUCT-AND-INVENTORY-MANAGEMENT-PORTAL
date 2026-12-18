import { describe, expect, it } from 'vitest';
import { editProductSchema } from '@/features/products/schemas/edit-product-schema';

describe('editProductSchema', () => {
  it('accepts valid product edit payload and trims title', async () => {
    const parsed = await editProductSchema.validate({
      title: '  Updated Phone  ',
      price: 799.99,
      stock: 0,
    });

    expect(parsed).toEqual({
      title: 'Updated Phone',
      price: 799.99,
      stock: 0,
    });
  });

  it('rejects invalid title, price, and stock values', async () => {
    await expect(
      editProductSchema.validate(
        { title: 'ab', price: 0, stock: 1.5 },
        { abortEarly: false },
      ),
    ).rejects.toMatchObject({
      errors: expect.arrayContaining([
        'Title must be at least 3 characters',
        'Price must be greater than 0',
        'Stock must be a whole number',
      ]),
    });

    await expect(
      editProductSchema.validate({
        title: 'Valid Title',
        price: Number.NaN,
        stock: -2,
      }),
    ).rejects.toThrow();
  });
});
