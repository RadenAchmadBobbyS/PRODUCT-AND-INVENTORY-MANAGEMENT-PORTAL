import * as yup from 'yup';

export const basicInfoSchema = yup.object({
  title: yup
    .string()
    .trim()
    .required('Product title is required')
    .min(3, 'Product title must be at least 3 characters')
    .max(100, 'Product title must be at most 100 characters'),
  brand: yup.string().trim().required('Brand is required'),
  category: yup.string().trim().required('Category is required'),
  description: yup
    .string()
    .trim()
    .required('Description is required')
    .min(20, 'Description must be at least 20 characters'),
});

export type BasicInfoFormValues = yup.InferType<typeof basicInfoSchema>;
