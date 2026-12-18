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
