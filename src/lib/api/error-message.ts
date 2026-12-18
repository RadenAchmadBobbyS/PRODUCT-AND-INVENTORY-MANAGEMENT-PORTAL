function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function getApiErrorMessage(
  error: unknown,
  fallback = 'Network request failed. Please try again.',
): string {
  const candidate =
    isRecord(error) && 'isUnhandledError' in error ? error.error : error;

  if (typeof candidate === 'string' && candidate.trim()) {
    return candidate;
  }

  if (candidate instanceof Error && candidate.message.trim()) {
    return candidate.message;
  }

  if (!isRecord(candidate)) {
    return fallback;
  }

  if (
    'data' in candidate &&
    isRecord(candidate.data) &&
    typeof candidate.data.message === 'string' &&
    candidate.data.message.trim()
  ) {
    return candidate.data.message;
  }

  if (typeof candidate.error === 'string' && candidate.error.trim()) {
    return candidate.error;
  }

  if (typeof candidate.message === 'string' && candidate.message.trim()) {
    return candidate.message;
  }

  return fallback;
}
