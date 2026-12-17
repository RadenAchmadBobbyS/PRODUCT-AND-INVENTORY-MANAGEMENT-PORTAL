import type { ProductsQueryArgs } from '@/features/products/types/product-query';

export function buildProductSearchParams(
  args: ProductsQueryArgs = {},
): URLSearchParams {
  const params = new URLSearchParams();

  if (args.limit !== undefined) {
    params.set('limit', String(args.limit));
  }

  if (args.skip !== undefined) {
    params.set('skip', String(args.skip));
  }

  if (args.sortBy) {
    params.set('sortBy', args.sortBy);

    if (args.order) {
      params.set('order', args.order);
    }
  }

  return params;
}

export function buildProductQueryString(args: ProductsQueryArgs = {}): string {
  return buildProductSearchParams(args).toString();
}
