import type {
  CreateProductFormValues,
  ProductVariation,
} from '@/features/product-wizard/types/product-form';

export function createValidVariation(
  overrides: Partial<ProductVariation> = {},
): ProductVariation {
  return {
    color: 'Midnight Black',
    size: 'M',
    skuCode: 'SKU-BLK-1001',
    extraPrice: 15,
    ...overrides,
  };
}

export function createValidWizardValues(
  overrides: Partial<CreateProductFormValues> = {},
): CreateProductFormValues {
  return {
    title: 'Wireless Noise-Canceling Headphones',
    brand: 'Sony',
    category: 'smartphones',
    description:
      'Over-ear wireless headphones with active noise cancellation and 30-hour battery.',
    price: 299.99,
    stock: 40,
    discountPercentage: 10,
    weight: 0.45,
    dimensions: {
      width: 18,
      height: 22,
      depth: 8,
    },
    requiresFragileHandling: false,
    hazardousDisclaimer: false,
    specialShippingNotes: '',
    variations: [createValidVariation()],
    ...overrides,
  };
}
