import * as yup from 'yup';
import { basicInfoSchema } from '@/features/product-wizard/schemas/basic-info-schema';
import { pricingVariationsFields } from '@/features/product-wizard/schemas/pricing-variations-schema';
import { shippingDetailsFields } from '@/features/product-wizard/schemas/shipping-details-schema';
import type { CreateProductFormValues } from '@/features/product-wizard/types/product-form';

export const productWizardSchema: yup.ObjectSchema<CreateProductFormValues> =
  basicInfoSchema.shape({
    ...pricingVariationsFields,
    ...shippingDetailsFields,
  });
