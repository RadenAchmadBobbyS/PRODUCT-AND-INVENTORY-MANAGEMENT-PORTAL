export function parseOptionalNumber(value: unknown): number | undefined {
  if (typeof value === 'number') {
    return Number.isNaN(value) ? undefined : value;
  }
  if (typeof value === 'string') {
    return value.trim() === '' ? undefined : Number(value);
  }
  return undefined;
}
