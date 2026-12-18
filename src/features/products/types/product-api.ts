import type {
  DummyJsonProduct,
  ProductDimensions,
} from '@/features/products/types/product';

export interface CreateProductRequest {
  title: string;
  description?: string;
  category?: string;
  price?: number;
  discountPercentage?: number;
  stock?: number;
  brand?: string;
  sku?: string;
  weight?: number;
  dimensions?: ProductDimensions;
  shippingInformation?: string;
}

export type UpdateProductRequest = Partial<CreateProductRequest>;

export interface UpdateProductMutationArgs {
  id: number;
  body: UpdateProductRequest;
}

export type ProductMutationResponse = Partial<DummyJsonProduct> & {
  id: number;
  title: string;
};
