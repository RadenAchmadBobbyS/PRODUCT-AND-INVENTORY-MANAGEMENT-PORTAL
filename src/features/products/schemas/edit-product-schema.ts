import * as yup from 'yup';
import {
  createNonNegativeIntegerSchema,
  createPositiveNumberSchema,
  createProductTitleSchema,
} from '@/lib/yup';

export const editProductSchema = yup.object({
  title: createProductTitleSchema(
    'Title must be at least 3 characters',
    'Title must be at most 100 characters',
  ),
  price: createPositiveNumberSchema('Price'),
  stock: createNonNegativeIntegerSchema(
    'Stock quantity',
    'Stock must be a whole number',
    'Stock cannot be negative',
  ),
});

export type EditProductFormValues = yup.InferType<typeof editProductSchema>;
