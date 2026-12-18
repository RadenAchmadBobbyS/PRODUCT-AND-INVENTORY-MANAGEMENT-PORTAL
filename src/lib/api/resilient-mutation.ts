import type {
  FetchArgs,
  FetchBaseQueryError,
  FetchBaseQueryFn,
  FetchBaseQueryMeta,
  QueryReturnValue,
} from '@reduxjs/toolkit/query';
import { PRODUCT_CONFIG } from '@/lib/constants/app';
import {
  SimulatedNetworkError,
  shouldSimulateFailure,
} from '@/lib/simulate-failure';

type BaseQueryCaller = (
  arg: string | FetchArgs,
) => ReturnType<FetchBaseQueryFn>;

export async function executeResilientMutation<TResponse>(
  request: FetchArgs,
  fetchWithBQ: BaseQueryCaller,
): Promise<
  QueryReturnValue<TResponse, FetchBaseQueryError, FetchBaseQueryMeta>
> {
  const result = await fetchWithBQ(request);

  if (result.error) {
    return { error: result.error, meta: result.meta };
  }

  if (shouldSimulateFailure(PRODUCT_CONFIG.simulatedFailureRate)) {
    const simulatedError = new SimulatedNetworkError();

    return {
      error: {
        status: 'CUSTOM_ERROR',
        error: simulatedError.message,
        data: { message: simulatedError.message },
      },
      meta: result.meta,
    };
  }

  return {
    data: result.data as TResponse,
    meta: result.meta,
  };
}
