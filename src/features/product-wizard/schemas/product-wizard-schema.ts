import * as yup from 'yup';
import { basicInfoSchema } from '@/features/product-wizard/schemas/basic-info-schema';
import { pricingVariationsFields } from '@/features/product-wizard/schemas/pricing-variations-schema';
import type { CreateProductFormValues } from '@/features/product-wizard/types/product-form';

export const productWizardSchema: yup.ObjectSchema<CreateProductFormValues> =
  basicInfoSchema.shape({
    ...pricingVariationsFields,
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
  });
