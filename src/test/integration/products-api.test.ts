import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
} from 'vitest';
import { productsApi } from '@/features/products/api/products-api';
import { makeStore } from '@/store/store';
import {
  mockCategoriesResponse,
  mockProductsResponse,
} from '@/test/mocks/handlers';
import { server } from '@/test/mocks/server';

beforeAll(() => server.listen({ onUnhandledFrame: 'error' }));
afterEach(() => server.resetHandlers());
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
});
