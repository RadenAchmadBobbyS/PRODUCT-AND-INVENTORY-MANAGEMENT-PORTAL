import * as yup from 'yup';

export function emptyOrNaNToUndefined(
  value: unknown,
  originalValue: unknown,
): unknown {
  if (
    originalValue === '' ||
    originalValue === null ||
    (typeof originalValue === 'string' && originalValue.trim() === '') ||
    Number.isNaN(value)
  ) {
    return undefined;
  }

  return value;
}

export function createProductTitleSchema(
  minMessage = 'Product title must be at least 3 characters',
  maxMessage = 'Product title must be at most 100 characters',
) {
  return yup
    .string()
    .trim()
    .required('Product title is required')
    .min(3, minMessage)
    .max(100, maxMessage);
}

export function createPositiveNumberSchema(label: string) {
  return yup
    .number()
    .transform(emptyOrNaNToUndefined)
    .typeError(`${label} must be a valid number`)
    .required(`${label} is required`)
    .moreThan(0, `${label} must be greater than 0`);
}

export function createNonNegativeIntegerSchema(
  label: string,
  integerMessage = `${label} must be a whole number`,
  minMessage = `${label} cannot be negative`,
) {
  return yup
    .number()
    .transform(emptyOrNaNToUndefined)
    .typeError(`${label} must be a valid number`)
    .required(`${label} is required`)
    .integer(integerMessage)
    .min(0, minMessage);
}
