import { describe, expect, it } from 'vitest';
import { isSupportedImageSrc } from '@/lib/image';

describe('isSupportedImageSrc', () => {
  it('rejects empty, malformed, and non-https URLs', () => {
    expect(isSupportedImageSrc(undefined)).toBe(false);
    expect(isSupportedImageSrc('')).toBe(false);
    expect(isSupportedImageSrc('not a url')).toBe(false);
    expect(isSupportedImageSrc('http://cdn.dummyjson.com/a.png')).toBe(false);
  });

  it('accepts local paths and allowed https hostnames', () => {
    expect(isSupportedImageSrc('/images/placeholder.png')).toBe(true);
    expect(isSupportedImageSrc('https://example.com/a.png')).toBe(true);
    expect(
      isSupportedImageSrc('https://cdn.dummyjson.com/a.png', [
        'cdn.dummyjson.com',
      ]),
    ).toBe(true);
    expect(
      isSupportedImageSrc('https://evil.example.com/a.png', [
        'cdn.dummyjson.com',
      ]),
    ).toBe(false);
  });
});
