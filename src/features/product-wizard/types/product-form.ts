import type { ProductDimensions } from '@/features/products/types/product';

export interface ProductVariation {
  color: string;
  size: string;
  skuCode: string;
  extraPrice: number;
}

export interface CreateProductFormValues {
  title: string;
  brand: string;
  category: string;
  description: string;
  price: number;
  stock: number;
  discountPercentage?: number;
  weight: number;
  dimensions: ProductDimensions;
  requiresFragileHandling: boolean;
  hazardousDisclaimer?: boolean;
  specialShippingNotes?: string;
  variations: ProductVariation[];
}
