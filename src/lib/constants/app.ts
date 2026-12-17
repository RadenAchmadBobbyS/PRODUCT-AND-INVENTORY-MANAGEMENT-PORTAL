export const APP_CONFIG = {
  name: 'Product & Inventory Management Portal',
  description: 'A modern product and inventory management dashboard.',
} as const;

export const API_CONFIG = {
  baseUrl:
    process.env.NEXT_PUBLIC_DUMMYJSON_BASE_URL?.trim() ||
    'https://dummyjson.com',
  imageHostnames: ['cdn.dummyjson.com'],
} as const;

export const PRODUCT_CONFIG = {
  defaultPage: 1,
  defaultPageSize: 10,
  searchDebounceMs: 300,
  simulatedFailureRate: 0.2,
} as const;

export const ROUTES = {
  home: '/',
  products: '/products',
  createProduct: '/products/new',
  productDetail: (id: number | string) => `/products/${id}`,
} as const;
