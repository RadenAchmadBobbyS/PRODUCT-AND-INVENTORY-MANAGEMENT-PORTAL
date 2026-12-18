import { afterEach, describe, expect, it, vi } from 'vitest';
import { readStorage, removeStorage, writeStorage } from '@/lib/storage';

describe('storage helpers', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    window.localStorage.clear();
  });

  it('reads, writes, and removes JSON values in localStorage', () => {
    expect(readStorage('missing')).toBeNull();

    writeStorage('portal_test', { step: 2 });
    expect(readStorage<{ step: number }>('portal_test')).toEqual({ step: 2 });

    removeStorage('portal_test');
    expect(readStorage('portal_test')).toBeNull();
  });

  it('handles corrupted JSON and storage errors gracefully', () => {
    window.localStorage.setItem('bad_json', '{not-json');
    expect(readStorage('bad_json')).toBeNull();

    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });
    vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {
      throw new Error('SecurityError');
    });

    expect(() => writeStorage('k', { a: 1 })).not.toThrow();
    expect(() => removeStorage('k')).not.toThrow();
  });

  it('returns null and no-ops safely when window is undefined (SSR)', () => {
    vi.stubGlobal('window', undefined);

    expect(readStorage('k')).toBeNull();
    expect(() => writeStorage('k', 1)).not.toThrow();
    expect(() => removeStorage('k')).not.toThrow();
  });
});
