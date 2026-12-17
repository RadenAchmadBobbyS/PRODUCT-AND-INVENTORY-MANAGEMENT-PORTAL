import { useEffect, useState } from 'react';
import { PRODUCT_CONFIG } from '@/lib/constants/app';

export function useDebounce<T>(
  value: T,
  delay: number = PRODUCT_CONFIG.searchDebounceMs,
): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [value, delay]);

  return debouncedValue;
}
