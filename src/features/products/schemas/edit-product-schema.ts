import * as yup from 'yup';

function emptyOrNaNToUndefined(value: unknown, originalValue: unknown) {
  if (originalValue === '' || Number.isNaN(value)) {
    return undefined;
  }
  return value;
}

export const editProductSchema = yup.object({
  title: yup
    .string()
    .trim()
    .required('Product title is required')
    .min(3, 'Title must be at least 3 characters')
    .max(100, 'Title must be at most 100 characters'),
  price: yup
    .number()
    .transform(emptyOrNaNToUndefined)
    .typeError('Price must be a valid number')
    .required('Price is required')
    .moreThan(0, 'Price must be greater than 0'),
  stock: yup
    .number()
    .transform(emptyOrNaNToUndefined)
    .typeError('Stock must be a valid number')
    .required('Stock quantity is required')
    .integer('Stock must be a whole number')
    .min(0, 'Stock cannot be negative'),
});

export type EditProductFormValues = yup.InferType<typeof editProductSchema>;
