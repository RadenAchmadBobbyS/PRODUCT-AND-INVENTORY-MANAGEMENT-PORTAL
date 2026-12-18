import { configureStore } from '@reduxjs/toolkit';
import { baseApi } from '@/lib/api/base-api';
import productWizardReducer from '@/features/product-wizard/store/product-wizard-slice';
import productsFilterReducer from '@/features/products/store/products-filter-slice';
import productsMutationReducer from '@/features/products/store/products-mutation-slice';
import toastReducer from '@/store/toast-slice';

export const makeStore = () => {
  return configureStore({
    reducer: {
      [baseApi.reducerPath]: baseApi.reducer,
      productsFilter: productsFilterReducer,
      productsMutation: productsMutationReducer,
      productWizard: productWizardReducer,
      toast: toastReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(baseApi.middleware),

    devTools: process.env.NODE_ENV !== 'production',
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
