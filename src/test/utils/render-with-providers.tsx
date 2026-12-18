import type { ReactElement } from 'react';
import { render, type RenderOptions } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { Toaster } from '@/components/layout/toaster';
import { makeStore, type AppStore } from '@/store/store';

interface RenderWithProvidersOptions extends Omit<RenderOptions, 'wrapper'> {
  store?: AppStore;
  withToaster?: boolean;
}

export function renderWithProviders(
  ui: ReactElement,
  {
    store = makeStore(),
    withToaster = false,
    ...renderOptions
  }: RenderWithProvidersOptions = {},
) {
  const user = userEvent.setup();

  const result = render(
    <Provider store={store}>
      {ui}
      {withToaster && <Toaster />}
    </Provider>,
    renderOptions,
  );

  return {
    store,
    user,
    ...result,
  };
}
