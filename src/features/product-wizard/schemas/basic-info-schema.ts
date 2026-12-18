import * as yup from 'yup';
import { createProductTitleSchema } from '@/lib/yup';

export const basicInfoSchema = yup.object({
  title: createProductTitleSchema(),
  brand: yup.string().trim().required('Brand is required'),
  category: yup.string().trim().required('Category is required'),
  description: yup
    .string()
    .trim()
    .required('Description is required')
    .min(20, 'Description must be at least 20 characters'),
});

export type BasicInfoFormValues = yup.InferType<typeof basicInfoSchema>;
