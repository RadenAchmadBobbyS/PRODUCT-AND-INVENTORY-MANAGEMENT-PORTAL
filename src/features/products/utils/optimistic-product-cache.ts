import type {
  DummyJsonProduct,
  ProductsApiResponse,
} from '@/features/products/types/product';
import type { UpdateProductRequest } from '@/features/products/types/product-api';

export interface CachePatch {
  undo: () => void;
}

export function applyProductUpdateToItem(
  product: DummyJsonProduct,
  changes: UpdateProductRequest,
): void {
  for (const [key, value] of Object.entries(changes)) {
    if (value !== undefined) {
      Object.assign(product, { [key]: value });
    }
  }
}

export function applyProductUpdateToList(
  draft: ProductsApiResponse,
  id: number,
  changes: UpdateProductRequest,
): string | undefined {
  const target = draft.products.find((product) => product.id === id);
  if (!target) {
    return undefined;
  }

  const previousTitle = target.title;
  applyProductUpdateToItem(target, changes);
  return previousTitle;
}

export function applyProductDeleteToList(
  draft: ProductsApiResponse,
  id: number,
): string | undefined {
  const index = draft.products.findIndex((product) => product.id === id);
  if (index === -1) {
    return undefined;
  }

  const removed = draft.products.splice(index, 1)[0];
  draft.total = Math.max(0, draft.total - 1);
  return removed?.title;
}

export function undoCachePatches(patches: readonly CachePatch[]): void {
  for (const patch of patches) {
    patch.undo();
  }
}
