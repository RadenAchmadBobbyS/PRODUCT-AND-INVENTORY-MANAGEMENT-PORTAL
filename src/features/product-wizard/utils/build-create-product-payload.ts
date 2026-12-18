import type { CreateProductFormValues } from '@/features/product-wizard/types/product-form';
import type { CreateProductRequest } from '@/features/products/types/product-api';

export function buildCreateProductPayload(
  values: CreateProductFormValues,
): CreateProductRequest {
  const primarySku = values.variations[0]?.skuCode.trim().toUpperCase();
  const fragileNotes = values.specialShippingNotes?.trim();

  const shippingInformation =
    values.requiresFragileHandling && fragileNotes
      ? `Fragile handling required: ${fragileNotes}`
      : 'Standard shipping';

  return {
    title: values.title.trim(),
    brand: values.brand.trim(),
    category: values.category.trim(),
    description: values.description.trim(),
    price: values.price,
    stock: values.stock,
    weight: values.weight,
    dimensions: {
      width: values.dimensions.width,
      height: values.dimensions.height,
      depth: values.dimensions.depth,
    },
    shippingInformation,
    ...(typeof values.discountPercentage === 'number' &&
      Number.isFinite(values.discountPercentage) && {
        discountPercentage: values.discountPercentage,
      }),
    ...(primarySku && { sku: primarySku }),
  };
}
