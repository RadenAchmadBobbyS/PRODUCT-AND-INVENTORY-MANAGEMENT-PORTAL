import * as yup from 'yup';
import { basicInfoSchema } from '@/features/product-wizard/schemas/basic-info-schema';
import type { CreateProductFormValues } from '@/features/product-wizard/types/product-form';

export const productWizardSchema: yup.ObjectSchema<CreateProductFormValues> =
  basicInfoSchema.shape({
    price: yup.number().required(),
    stock: yup.number().required(),
    discountPercentage: yup.number().optional(),
    weight: yup.number().required(),
    dimensions: yup
      .object({
        width: yup.number().required(),
        height: yup.number().required(),
        depth: yup.number().required(),
      })
      .required(),
    requiresFragileHandling: yup.boolean().required(),
    hazardousDisclaimer: yup.boolean().optional(),
    specialShippingNotes: yup.string().optional(),
    variations: yup
      .array()
      .of(
        yup.object({
          color: yup.string().required(),
          size: yup.string().required(),
          skuCode: yup.string().required(),
          extraPrice: yup.number().required(),
        }),
      )
      .required(),
  });
