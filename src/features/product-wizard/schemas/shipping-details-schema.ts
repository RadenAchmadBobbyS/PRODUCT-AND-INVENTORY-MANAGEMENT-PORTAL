import * as yup from 'yup';
import { emptyOrNaNToUndefined } from '@/lib/yup';

function createPositiveMeasurementSchema(label: string) {
  return yup
    .number()
    .transform(emptyOrNaNToUndefined)
    .typeError(`${label} must be a valid number`)
    .required(`${label} is required`)
    .moreThan(0, `${label} must be greater than 0`);
}

export const shippingDetailsFields = {
  weight: createPositiveMeasurementSchema('Weight'),
  dimensions: yup
    .object({
      width: createPositiveMeasurementSchema('Width'),
      height: createPositiveMeasurementSchema('Height'),
      depth: createPositiveMeasurementSchema('Depth'),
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
