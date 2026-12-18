import { describe, expect, it } from 'vitest';
import productsMutationReducer, {
  clearOptimisticRollback,
  commitOptimisticMutation,
  resetMutationState,
  rollbackOptimisticMutation,
  selectPendingMutations,
  selectRollbackRecords,
  startOptimisticMutation,
} from '@/features/products/store/products-mutation-slice';
import { makeStore } from '@/store/store';

describe('productsMutationSlice', () => {
  it('tracks pending mutations, commits, and records/clears rollbacks', () => {
    const store = makeStore();

    store.dispatch(startOptimisticMutation({ productId: 1, action: 'update' }));
    expect(selectPendingMutations(store.getState())).toEqual({ 1: 'update' });

    store.dispatch(
      rollbackOptimisticMutation({
        productId: 1,
        action: 'update',
        title: 'iPhone 15',
        errorMessage: 'Simulated failure',
      }),
    );
    expect(selectPendingMutations(store.getState())).toEqual({});
    expect(selectRollbackRecords(store.getState())[1]).toMatchObject({
      productId: 1,
      action: 'update',
      title: 'iPhone 15',
    });

    store.dispatch(clearOptimisticRollback(1));
    expect(selectRollbackRecords(store.getState())).toEqual({});

    store.dispatch(startOptimisticMutation({ productId: 2, action: 'delete' }));
    store.dispatch(commitOptimisticMutation(2));
    expect(selectPendingMutations(store.getState())).toEqual({});
  });

  it('resets entire mutation state', () => {
    let state = productsMutationReducer(
      undefined,
      startOptimisticMutation({ productId: 5, action: 'delete' }),
    );
    state = productsMutationReducer(state, resetMutationState());
    expect(state).toEqual({ pendingById: {}, rollbackById: {} });
  });
});
