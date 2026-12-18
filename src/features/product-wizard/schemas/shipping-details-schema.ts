import * as yup from 'yup';
import { createPositiveNumberSchema } from '@/lib/yup';

export const shippingDetailsFields = {
  weight: createPositiveNumberSchema('Weight'),
  dimensions: yup
    .object({
      width: createPositiveNumberSchema('Width'),
      height: createPositiveNumberSchema('Height'),
      depth: createPositiveNumberSchema('Depth'),
    })
    .required(),
  requiresFragileHandling: yup.boolean().required(),
  hazardousDisclaimer: yup.boolean().when('requiresFragileHandling', {
    is: true,
    then: (schema) =>
      schema
        .required('Hazardous material disclaimer is required')
        .oneOf(
          [true],
          'You must acknowledge the hazardous material disclaimer',
        ),
    otherwise: (schema) => schema.optional(),
  }),
  specialShippingNotes: yup
    .string()
    .trim()
    .when('requiresFragileHandling', {
      is: true,
      then: (schema) =>
        schema
          .required('Special shipping notes are required for fragile items')
          .min(10, 'Special shipping notes must be at least 10 characters'),
      otherwise: (schema) => schema.optional(),
    }),
};

export const shippingDetailsSchema = yup.object(shippingDetailsFields);

export type ShippingDetailsFormValues = yup.InferType<
  typeof shippingDetailsSchema
>;
