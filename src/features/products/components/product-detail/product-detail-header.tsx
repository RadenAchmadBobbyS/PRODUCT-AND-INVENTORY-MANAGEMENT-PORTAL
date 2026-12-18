'use client';

import Link from 'next/link';
import { ArrowLeft, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { DummyJsonProduct } from '@/features/products/types/product';
import { ROUTES } from '@/lib/constants/app';

interface ProductDetailHeaderProps {
  product?: DummyJsonProduct;
  isPending?: boolean;
  onEdit?: (product: DummyJsonProduct) => void;
  onDelete?: (product: DummyJsonProduct) => void;
}

export function ProductDetailHeader({
  product,
  isPending = false,
  onEdit,
  onDelete,
}: ProductDetailHeaderProps) {
  return (
    <div className='flex flex-wrap items-center justify-between gap-3'>
      <Link
        href={ROUTES.products}
        className='inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50'
      >
        <ArrowLeft size={15} aria-hidden='true' />
        <span>Back to Inventory</span>
      </Link>

      {product && onEdit && onDelete && (
        <div className='flex items-center gap-2'>
          <Button
            variant='outline'
            disabled={isPending}
            onClick={() => onEdit(product)}
          >
            <Pencil size={15} aria-hidden='true' />
            <span>Edit</span>
          </Button>

          <Button
            variant='danger'
            disabled={isPending}
            onClick={() => onDelete(product)}
          >
            <Trash2 size={15} aria-hidden='true' />
            <span>Delete</span>
          </Button>
        </div>
      )}
    </div>
  );
}
