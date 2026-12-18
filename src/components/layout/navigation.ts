import { Package, Plus, type LucideIcon } from 'lucide-react';
import { ROUTES } from '@/lib/constants/app';

export interface NavigationItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const SIDEBAR_NAVIGATION_ITEMS: readonly NavigationItem[] = [
  {
    label: 'Inventory',
    href: ROUTES.products,
    icon: Package,
  },
  {
    label: 'Add Product',
    href: ROUTES.createProduct,
    icon: Plus,
  },
];

export function getHeaderTitle(pathname: string): string {
  if (pathname.startsWith(ROUTES.createProduct)) {
    return 'Create Product';
  }

  if (pathname.startsWith(`${ROUTES.products}/`)) {
    return 'Product Details';
  }

  if (pathname.startsWith(ROUTES.products)) {
    return 'Inventory';
  }

  return 'Inventory Portal';
}
