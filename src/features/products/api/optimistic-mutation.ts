import type { ThunkDispatch, UnknownAction } from '@reduxjs/toolkit';
import { getApiErrorMessage } from '@/lib/api/error-message';
import { productsQueriesApi } from '@/features/products/api/products-queries';
import {
  commitOptimisticMutation,
  rollbackOptimisticMutation,
  startOptimisticMutation,
  type OptimisticMutationType,
} from '@/features/products/store/products-mutation-slice';
import type { ProductsApiResponse } from '@/features/products/types/product';
import type {
  UpdateProductMutationArgs,
  UpdateProductRequest,
} from '@/features/products/types/product-api';
import type { RetryActionPayload } from '@/features/products/types/product-ui';
import {
  applyProductDeleteToList,
  applyProductUpdateToItem,
  applyProductUpdateToList,
  undoCachePatches,
  type CachePatch,
} from '@/features/products/utils/optimistic-product-cache';
import { addToast } from '@/store/toast-slice';

type QueryCacheState = Parameters<
  typeof productsQueriesApi.util.selectCachedArgsForQuery
>[0];
type QueryCacheDispatch = ThunkDispatch<
  QueryCacheState,
  unknown,
  UnknownAction
>;

export interface OptimisticLifecycleContext {
  dispatch: QueryCacheDispatch;
  getState: () => QueryCacheState;
  queryFulfilled: Promise<unknown>;
}

interface OptimisticLifecycleParams {
  productId: number;
  action: OptimisticMutationType;
  productTitle: string;
  patches: readonly CachePatch[];
  queryFulfilled: Promise<unknown>;
  dispatch: QueryCacheDispatch;
  successToast: {
    title: string;
    description: string;
  };
  failureTitle: string;
  retryAction: RetryActionPayload;
}

function patchListCaches(
  dispatch: QueryCacheDispatch,
  state: QueryCacheState,
  updateList: (draft: ProductsApiResponse) => void,
): CachePatch[] {
  return [
    ...productsQueriesApi.util
      .selectCachedArgsForQuery(state, 'getProducts')
      .map((args) =>
        dispatch(
          productsQueriesApi.util.updateQueryData(
            'getProducts',
            args,
            updateList,
          ),
        ),
      ),
    ...productsQueriesApi.util
      .selectCachedArgsForQuery(state, 'searchProducts')
      .map((args) =>
        dispatch(
          productsQueriesApi.util.updateQueryData(
            'searchProducts',
            args,
            updateList,
          ),
        ),
      ),
    ...productsQueriesApi.util
      .selectCachedArgsForQuery(state, 'getProductsByCategory')
      .map((args) =>
        dispatch(
          productsQueriesApi.util.updateQueryData(
            'getProductsByCategory',
            args,
            updateList,
          ),
        ),
      ),
  ];
}

function patchProductUpdate(
  dispatch: QueryCacheDispatch,
  state: QueryCacheState,
  id: number,
  body: UpdateProductRequest,
): { patches: CachePatch[]; productTitle: string } {
  let productTitle = body.title?.trim() || `Product #${id}`;

  const patches = patchListCaches(dispatch, state, (draft) => {
    const matchedTitle = applyProductUpdateToList(draft, id, body);
    if (matchedTitle) {
      productTitle = matchedTitle;
    }
  });

  if (
    productsQueriesApi.util
      .selectCachedArgsForQuery(state, 'getProduct')
      .includes(id)
  ) {
    patches.push(
      dispatch(
        productsQueriesApi.util.updateQueryData('getProduct', id, (draft) => {
          if (draft.title) {
            productTitle = draft.title;
          }
          applyProductUpdateToItem(draft, body);
        }),
      ),
    );
  }

  return { patches, productTitle };
}

function patchProductDelete(
  dispatch: QueryCacheDispatch,
  state: QueryCacheState,
  id: number,
): { patches: CachePatch[]; productTitle: string } {
  let productTitle = `Product #${id}`;

  const patches = patchListCaches(dispatch, state, (draft) => {
    const matchedTitle = applyProductDeleteToList(draft, id);
    if (matchedTitle) {
      productTitle = matchedTitle;
    }
  });

  return { patches, productTitle };
}

async function runOptimisticLifecycle({
  productId,
  action,
  productTitle,
  patches,
  queryFulfilled,
  dispatch,
  successToast,
  failureTitle,
  retryAction,
}: OptimisticLifecycleParams): Promise<void> {
  dispatch(startOptimisticMutation({ productId, action }));

  try {
    await queryFulfilled;
    dispatch(commitOptimisticMutation(productId));
    dispatch(addToast({ variant: 'success', ...successToast }));
  } catch (error) {
    undoCachePatches(patches);

    const errorMessage = getApiErrorMessage(error);
    dispatch(
      rollbackOptimisticMutation({
        productId,
        action,
        title: productTitle,
        errorMessage,
      }),
    );

    dispatch(
      addToast({
        variant: 'error',
        title: failureTitle,
        description: `${productTitle}: ${errorMessage}`,
        retryAction,
      }),
    );
  }
}

export async function runOptimisticUpdate(
  { id, body }: UpdateProductMutationArgs,
  { dispatch, getState, queryFulfilled }: OptimisticLifecycleContext,
): Promise<void> {
  const { patches, productTitle } = patchProductUpdate(
    dispatch,
    getState(),
    id,
    body,
  );

  await runOptimisticLifecycle({
    productId: id,
    action: 'update',
    productTitle,
    patches,
    queryFulfilled,
    dispatch,
    successToast: {
      title: 'Product updated',
      description: `${body.title?.trim() || productTitle} has been saved.`,
    },
    failureTitle: 'Failed to update product',
    retryAction: buildUpdateRetryAction(id, body),
  });
}

export async function runOptimisticDelete(
  id: number,
  { dispatch, getState, queryFulfilled }: OptimisticLifecycleContext,
): Promise<void> {
  const { patches, productTitle } = patchProductDelete(
    dispatch,
    getState(),
    id,
  );

  await runOptimisticLifecycle({
    productId: id,
    action: 'delete',
    productTitle,
    patches,
    queryFulfilled,
    dispatch,
    successToast: {
      title: 'Product deleted',
      description: `${productTitle} was removed from inventory.`,
    },
    failureTitle: 'Failed to delete product',
    retryAction: {
      type: 'deleteProduct',
      productId: id,
    },
  });
}

function buildUpdateRetryAction(
  id: number,
  body: UpdateProductRequest,
): RetryActionPayload {
  return {
    type: 'updateProduct',
    payload: {
      id,
      ...(body.title !== undefined && { title: body.title }),
      ...(body.price !== undefined && { price: body.price }),
      ...(body.stock !== undefined && { stock: body.stock }),
    },
  };
}
