import { http, HttpResponse } from 'msw';
import { API_CONFIG } from '@/lib/constants/app';
import type {
  CategoryItem,
  DeleteProductResponse,
  DummyJsonProduct,
  ProductsApiResponse,
} from '@/features/products/types/product';

const BASE_URL = API_CONFIG.baseUrl;

export const mockProduct: DummyJsonProduct = {
  id: 1,
  title: 'iPhone 15',
  description: 'Flagship smartphone',
  category: 'smartphones',
  price: 999,
  discountPercentage: 5,
  rating: 4.8,
  stock: 25,
  tags: ['smartphone'],
  brand: 'Apple',
  sku: 'SKU-APP-0001',
  weight: 0.2,
  dimensions: { width: 7, height: 15, depth: 0.8 },
  warrantyInformation: '1 year warranty',
  shippingInformation: 'Ships in 1-2 business days',
  availabilityStatus: 'In Stock',
  reviews: [],
  returnPolicy: '30 days return',
  minimumOrderQuantity: 1,
  meta: {
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
    barcode: '1234567890',
    qrCode: 'https://dummyjson.com/qr.png',
  },
  images: ['https://cdn.dummyjson.com/test.png'],
  thumbnail: 'https://cdn.dummyjson.com/thumb.png',
};

export const mockProductsResponse: ProductsApiResponse = {
  products: [mockProduct],
  total: 1,
  skip: 0,
  limit: 10,
};

export const mockCategoriesResponse: CategoryItem[] = [
  {
    slug: 'smartphones',
    name: 'Smartphones',
    url: `${BASE_URL}/products/category/smartphones`,
  },
  {
    slug: 'laptops',
    name: 'Laptops',
    url: `${BASE_URL}/products/category/laptops`,
  },
];

export const productHandlers = [
  http.get(`${BASE_URL}/products`, ({ request }) => {
    const url = new URL(request.url);
    return HttpResponse.json({
      ...mockProductsResponse,
      limit: Number(url.searchParams.get('limit') ?? '10'),
      skip: Number(url.searchParams.get('skip') ?? '0'),
    });
  }),

  http.get(`${BASE_URL}/products/search`, ({ request }) => {
    const url = new URL(request.url);
    const query = url.searchParams.get('q');
    if (!query) {
      return HttpResponse.json({ products: [], total: 0, skip: 0, limit: 10 });
    }
    return HttpResponse.json(mockProductsResponse);
  }),

  http.get(`${BASE_URL}/products/categories`, () => {
    return HttpResponse.json(mockCategoriesResponse);
  }),

  http.get(`${BASE_URL}/products/category/:category`, ({ params }) => {
    if (params.category !== 'home decoration') {
      return HttpResponse.json({ products: [], total: 0, skip: 0, limit: 10 });
    }
    return HttpResponse.json(mockProductsResponse);
  }),

  http.get(`${BASE_URL}/products/:id`, ({ params }) => {
    if (params.id === '999') {
      return HttpResponse.json({ message: 'Not found' }, { status: 404 });
    }
    return HttpResponse.json(mockProduct);
  }),

  http.post(`${BASE_URL}/products/add`, async ({ request }) => {
    const body = (await request.json()) as Record<string, unknown>;
    return HttpResponse.json({ id: 195, ...body });
  }),

  http.put(`${BASE_URL}/products/:id`, async ({ params, request }) => {
    const body = (await request.json()) as Record<string, unknown>;
    return HttpResponse.json({
      id: Number(params.id),
      title: 'iPhone 15',
      ...body,
    });
  }),

  http.delete(`${BASE_URL}/products/:id`, ({ params }) => {
    const deleted: DeleteProductResponse = {
      ...mockProduct,
      id: Number(params.id),
      isDeleted: true,
      deletedOn: '2026-01-02T00:00:00.000Z',
    };
    return HttpResponse.json(deleted);
  }),
];
