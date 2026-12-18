import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '@/store/store';

export type OptimisticMutationType = 'update' | 'delete';

export interface OptimisticRollbackRecord {
  productId: number;
  action: OptimisticMutationType;
  title: string;
  errorMessage: string;
}

export interface ProductsMutationState {
  pendingById: Record<number, OptimisticMutationType>;
  rollbackById: Record<number, OptimisticRollbackRecord>;
}

const initialState: ProductsMutationState = {
  pendingById: {},
  rollbackById: {},
};

const productsMutationSlice = createSlice({
  name: 'productsMutation',
  initialState,
  reducers: {
    startOptimisticMutation(
      state,
      action: PayloadAction<{
        productId: number;
        action: OptimisticMutationType;
      }>,
    ) {
      const { productId, action: mutationType } = action.payload;
      state.pendingById[productId] = mutationType;
      delete state.rollbackById[productId];
    },
    commitOptimisticMutation(state, action: PayloadAction<number>) {
      delete state.pendingById[action.payload];
      delete state.rollbackById[action.payload];
    },
    rollbackOptimisticMutation(
      state,
      action: PayloadAction<OptimisticRollbackRecord>,
    ) {
      const record = action.payload;
      delete state.pendingById[record.productId];
      state.rollbackById[record.productId] = record;
    },
    clearOptimisticRollback(state, action: PayloadAction<number>) {
      delete state.rollbackById[action.payload];
    },
    resetMutationState() {
      return initialState;
    },
  },
});

export const {
  startOptimisticMutation,
  commitOptimisticMutation,
  rollbackOptimisticMutation,
  clearOptimisticRollback,
  resetMutationState,
} = productsMutationSlice.actions;

export const selectPendingMutations = (state: RootState) =>
  state.productsMutation.pendingById;

export const selectRollbackRecords = (state: RootState) =>
  state.productsMutation.rollbackById;

export default productsMutationSlice.reducer;
