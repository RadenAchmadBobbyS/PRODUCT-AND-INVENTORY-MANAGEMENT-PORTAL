import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit';
import type { ProductToastItem } from '@/features/products/types/product-ui';
import type { RootState } from '@/store/store';

const MAX_TOASTS = 5;

export interface ToastState {
  items: ProductToastItem[];
}

export type AddToastPayload = Omit<ProductToastItem, 'id'> & {
  id?: string;
};

const initialState: ToastState = {
  items: [],
};

const toastSlice = createSlice({
  name: 'toast',
  initialState,
  reducers: {
    addToast(state, action: PayloadAction<AddToastPayload>) {
      if (state.items.length >= MAX_TOASTS) {
        state.items.shift();
      }

      state.items.push({
        ...action.payload,
        id: action.payload.id ?? nanoid(),
      });
    },
    dismissToast(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    clearToasts(state) {
      state.items = [];
    },
  },
});

export const { addToast, dismissToast, clearToasts } = toastSlice.actions;

export const selectToasts = (state: RootState) => state.toast.items;

export default toastSlice.reducer;
