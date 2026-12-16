export interface ProductDimensions {
  width: number;
  height: number;
  depth: number;
}

export interface ProductReview {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

export interface ProductMeta {
  createdAt: string;
  updatedAt: string;
  barcode: string;
  qrCode: string;
}

/** Sesuai persis dengan response asli DummyJSON */
export interface DummyJsonProduct {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand?: string;
  sku: string;
  weight: number;
  dimensions: ProductDimensions;
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  reviews: ProductReview[];
  returnPolicy: string;
  minimumOrderQuantity: number;
  meta: ProductMeta;
  images: string[];
  thumbnail: string;
}

export interface CategoryItem {
  slug: string;
  name: string;
  url: string;
}

export interface ProductsApiResponse {
  products: DummyJsonProduct[];
  total: number;
  skip: number;
  limit: number;
}

/** Tambahan khusus dari requirement Feature 2 (Wizard) */
export interface ProductVariation {
  color: string;
  size: string;
  skuCode: string;
  extraPrice: number;
}

export interface CreateProductPayload {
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

export interface UpdateProductPayload {
  id: number;
  title?: string;
  price?: number;
  stock?: number;
  category?: string;
  brand?: string;
  description?: string;
}

export interface DeleteProductResponse extends DummyJsonProduct {
  isDeleted: boolean;
  deletedOn: string;
}
