import * as yup from 'yup';
import type { ProductVariation } from '@/features/product-wizard/types/product-form';
import { emptyOrNaNToUndefined } from '@/lib/yup';

export const SKU_CODE_PATTERN = /^SKU-[A-Z]{3}-[0-9]{4}$/;

export function findDuplicateSkuIndices(
  variations: readonly (Partial<ProductVariation> | undefined)[] | undefined,
): Map<string, number[]> {
  const seen = new Map<string, number[]>();

  if (!variations) {
    return seen;
  }

  variations.forEach((variation, index) => {
    const normalizedSku = variation?.skuCode?.trim().toUpperCase();
    if (!normalizedSku) {
      return;
    }

    const indices = seen.get(normalizedSku) ?? [];
    indices.push(index);
    seen.set(normalizedSku, indices);
  });

  for (const [sku, indices] of seen.entries()) {
    if (indices.length < 2) {
      seen.delete(sku);
    }
  }

  return seen;
}

export const productVariationSchema: yup.ObjectSchema<ProductVariation> =
  yup.object({
    color: yup.string().trim().required('Color is required'),
    size: yup.string().trim().required('Size is required'),
    skuCode: yup
      .string()
      .trim()
      .required('SKU code is required')
      .matches(
        SKU_CODE_PATTERN,
        'SKU must follow format SKU-XXX-0000 (e.g. SKU-RED-1001)',
      ),
    extraPrice: yup
      .number()
      .transform(emptyOrNaNToUndefined)
      .typeError('Extra price must be a valid number')
      .required('Extra price is required')
      .min(0, 'Extra price cannot be negative'),
  });

export const pricingVariationsFields = {
  price: yup
    .number()
    .transform(emptyOrNaNToUndefined)
    .typeError('Base price must be a valid number')
    .required('Base price is required')
    .moreThan(0, 'Base price must be greater than 0'),
  stock: yup
    .number()
    .transform(emptyOrNaNToUndefined)
    .typeError('Stock quantity must be a valid number')
    .required('Stock quantity is required')
    .integer('Stock quantity must be a whole number')
    .min(0, 'Stock quantity cannot be negative'),
  discountPercentage: yup
    .number()
    .transform(emptyOrNaNToUndefined)
    .typeError('Discount percentage must be a valid number')
    .min(0, 'Discount cannot be negative')
    .max(99, 'Discount cannot exceed 99%')
    .optional(),
  variations: yup
    .array()
    .of(productVariationSchema)
    .required()
    .test(
      'unique-sku-codes',
      'Duplicate SKU codes are not allowed',
      function (variations) {
        const duplicates = findDuplicateSkuIndices(variations);
        if (duplicates.size === 0) {
          return true;
        }

        const errors: yup.ValidationError[] = [];
        for (const [sku, indices] of duplicates.entries()) {
          for (const index of indices) {
            errors.push(
              this.createError({
                path: `${this.path}[${index}].skuCode`,
                message: `Duplicate SKU code "${sku}" within variations`,
              }),
            );
          }
        }

        return new yup.ValidationError(errors);
      },
    ),
};

export const pricingVariationsSchema = yup.object(pricingVariationsFields);

export type PricingVariationsFormValues = yup.InferType<
  typeof pricingVariationsSchema
>;
