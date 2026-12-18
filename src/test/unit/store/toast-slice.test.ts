import { describe, expect, it } from 'vitest';
import { makeStore } from '@/store/store';
import {
  addToast,
  clearToasts,
  dismissToast,
  selectToasts,
} from '@/store/toast-slice';

describe('toastSlice', () => {
  it('adds toasts with auto or custom IDs, dismisses, and clears', () => {
    const store = makeStore();

    store.dispatch(
      addToast({
        id: 'custom-1',
        variant: 'info',
        title: 'Saved',
      }),
    );
    store.dispatch(
      addToast({
        variant: 'success',
        title: 'Created',
      }),
    );

    const items = selectToasts(store.getState());
    expect(items).toHaveLength(2);
    expect(items[0]?.id).toBe('custom-1');
    expect(items[1]?.id).toBeTruthy();

    store.dispatch(dismissToast('custom-1'));
    expect(selectToasts(store.getState())).toHaveLength(1);

    store.dispatch(clearToasts());
    expect(selectToasts(store.getState())).toEqual([]);
  });

  it('evicts the oldest toast when exceeding MAX_TOASTS (5)', () => {
    const store = makeStore();

    for (let i = 1; i <= 6; i += 1) {
      store.dispatch(
        addToast({
          id: `t-${i}`,
          variant: 'error',
          title: `Toast ${i}`,
        }),
      );
    }

    const ids = selectToasts(store.getState()).map((item) => item.id);
    expect(ids).toEqual(['t-2', 't-3', 't-4', 't-5', 't-6']);
  });
});
