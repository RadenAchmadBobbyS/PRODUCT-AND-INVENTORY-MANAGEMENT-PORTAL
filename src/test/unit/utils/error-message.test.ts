import { afterEach, describe, expect, it, vi } from 'vitest';
import { getApiErrorMessage } from '@/lib/api/error-message';
import {
  SimulatedNetworkError,
  shouldSimulateFailure,
} from '@/lib/simulate-failure';

describe('getApiErrorMessage & simulate-failure', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('extracts message from string, Error, RTK FetchBaseQueryError, and unhandled wrapper', () => {
    expect(getApiErrorMessage('Direct failure')).toBe('Direct failure');
    expect(getApiErrorMessage(new Error('Boom'))).toBe('Boom');
    expect(getApiErrorMessage({ data: { message: 'Validation error' } })).toBe(
      'Validation error',
    );
    expect(getApiErrorMessage({ error: 'Timeout' })).toBe('Timeout');
    expect(getApiErrorMessage({ message: 'Bad Gateway' })).toBe('Bad Gateway');
    expect(
      getApiErrorMessage({
        isUnhandledError: true,
        error: new Error('Wrapped'),
      }),
    ).toBe('Wrapped');
    expect(getApiErrorMessage(null, 'Fallback message')).toBe(
      'Fallback message',
    );
    expect(getApiErrorMessage({}, 'Fallback message')).toBe('Fallback message');
  });

  it('creates SimulatedNetworkError and checks failure threshold', () => {
    const err = new SimulatedNetworkError();
    expect(err.name).toBe('SimulatedNetworkError');

    vi.spyOn(Math, 'random').mockReturnValueOnce(0.19).mockReturnValueOnce(0.2);
    expect(shouldSimulateFailure()).toBe(true);
    expect(shouldSimulateFailure()).toBe(false);
  });
});
