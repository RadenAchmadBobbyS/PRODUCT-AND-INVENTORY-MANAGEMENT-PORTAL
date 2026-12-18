import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from 'vitest';
import { productsApi } from '@/features/products/api/products-api';
import { makeStore } from '@/store/store';
import {
  mockCategoriesResponse,
  mockProductsResponse,
} from '@/test/mocks/handlers';
import { server } from '@/test/mocks/server';

beforeAll(() => server.listen({ onUnhandledFrame: 'error' }));
afterEach(() => {
  server.resetHandlers();
  vi.restoreAllMocks();
});
afterAll(() => server.close());

describe('productsApi integration', () => {
  it('fetches paginated products with default and custom arguments', async () => {
    const store = makeStore();

    const defaultResult = await store.dispatch(
      productsApi.endpoints.getProducts.initiate(),
    );
    expect(defaultResult.data).toEqual(mockProductsResponse);

    const pagedResult = await store.dispatch(
      productsApi.endpoints.getProducts.initiate({
        limit: 5,
        skip: 10,
        sortBy: 'price',
        order: 'desc',
      }),
    );
    expect(pagedResult.data?.limit).toBe(5);
    expect(pagedResult.data?.skip).toBe(10);
  });

  it('searches products with trimmed query parameter', async () => {
    const store = makeStore();

    const result = await store.dispatch(
      productsApi.endpoints.searchProducts.initiate({ query: '  phone  ' }),
    );
    expect(result.data?.products).toHaveLength(1);
  });

  it('fetches categories and products by encoded category', async () => {
    const store = makeStore();

    const categories = await store.dispatch(
      productsApi.endpoints.getCategories.initiate(),
    );
    expect(categories.data).toEqual(mockCategoriesResponse);

    const byCategory = await store.dispatch(
      productsApi.endpoints.getProductsByCategory.initiate({
        category: 'home decoration',
      }),
    );
    expect(byCategory.data?.products).toHaveLength(1);
  });

  it('fetches single product and propagates 404 error', async () => {
    const store = makeStore();

    const found = await store.dispatch(
      productsApi.endpoints.getProduct.initiate(1),
    );
    expect(found.data?.title).toBe('iPhone 15');

    const missing = await store.dispatch(
      productsApi.endpoints.getProduct.initiate(999),
    );
    expect(missing.isError).toBe(true);
  });

  it('executes add, update (PUT), and delete (DELETE) mutations', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.95);
    const store = makeStore();

    const created = await store.dispatch(
      productsApi.endpoints.addProduct.initiate({
        title: 'BMW Pencil',
        price: 12,
      }),
    );
    expect(created.data).toEqual({
      id: 195,
      title: 'BMW Pencil',
      price: 12,
    });

    const updated = await store.dispatch(
      productsApi.endpoints.updateProduct.initiate({
        id: 1,
        body: { price: 899 },
      }),
    );
    expect(updated.data).toMatchObject({ id: 1, price: 899 });

    const deleted = await store.dispatch(
      productsApi.endpoints.deleteProduct.initiate(1),
    );
    expect(deleted.data?.isDeleted).toBe(true);
  });

  it('optimistically updates product cache and rolls back with retry toast on failure', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.05);
    const store = makeStore();

    await store.dispatch(productsApi.endpoints.getProducts.initiate());

    const mutationPromise = store.dispatch(
      productsApi.endpoints.updateProduct.initiate({
        id: 1,
        body: { price: 1299 },
      }),
    );

    const optimisticData = productsApi.endpoints.getProducts.select()(
      store.getState(),
    ).data;
    expect(optimisticData?.products[0]?.price).toBe(1299);
    expect(store.getState().productsMutation.pendingById[1]).toBe('update');

    const result = await mutationPromise;
    expect('error' in result).toBe(true);

    const rolledBackData = productsApi.endpoints.getProducts.select()(
      store.getState(),
    ).data;
    expect(rolledBackData?.products[0]?.price).toBe(999);
    expect(store.getState().productsMutation.rollbackById[1]).toMatchObject({
      productId: 1,
      action: 'update',
    });
    expect(store.getState().toast.items[0]).toMatchObject({
      variant: 'error',
      retryAction: {
        type: 'updateProduct',
        payload: { id: 1, price: 1299 },
      },
    });
  });

  it('optimistically deletes product from cache and restores on simulated failure', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.05);
    const store = makeStore();

    await store.dispatch(productsApi.endpoints.getProducts.initiate());

    const mutationPromise = store.dispatch(
      productsApi.endpoints.deleteProduct.initiate(1),
    );

    const optimisticData = productsApi.endpoints.getProducts.select()(
      store.getState(),
    ).data;
    expect(optimisticData?.products).toHaveLength(0);
    expect(optimisticData?.total).toBe(0);

    const result = await mutationPromise;
    expect('error' in result).toBe(true);

    const restoredData = productsApi.endpoints.getProducts.select()(
      store.getState(),
    ).data;
    expect(restoredData?.products).toHaveLength(1);
    expect(restoredData?.total).toBe(1);
    expect(store.getState().toast.items[0]).toMatchObject({
      variant: 'error',
      retryAction: {
        type: 'deleteProduct',
        productId: 1,
      },
    });
  });
});
