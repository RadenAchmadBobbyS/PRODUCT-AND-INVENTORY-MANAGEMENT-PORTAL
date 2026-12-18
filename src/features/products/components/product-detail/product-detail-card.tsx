'use client';

import { Package, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Thumbnail } from '@/components/ui/thumbnail';
import { ProductMutationBadge } from '@/features/products/components/product-mutation-badge';
import type {
  OptimisticMutationType,
  OptimisticRollbackRecord,
} from '@/features/products/store/products-mutation-slice';
import type { DummyJsonProduct } from '@/features/products/types/product';
import { API_CONFIG } from '@/lib/constants/app';
import {
  formatCategoryName,
  formatCurrency,
  formatProductMeta,
  getStockBadge,
} from '@/lib/format';
import { ProductDetailSpecs } from './product-detail-specs';

interface ProductDetailCardProps {
  product: DummyJsonProduct;
  pendingAction?: OptimisticMutationType;
  rollbackRecord?: OptimisticRollbackRecord;
  onDismissRollback: (productId: number) => void;
}

export function ProductDetailCard({
  product,
  pendingAction,
  rollbackRecord,
  onDismissRollback,
}: ProductDetailCardProps) {
  const stockBadge = getStockBadge(product.stock);

  return (
    <section className='grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 lg:grid-cols-12'>
      <div className='lg:col-span-5'>
        <Thumbnail
          src={product.images[0] ?? product.thumbnail}
          alt={product.title}
          allowedHostnames={API_CONFIG.imageHostnames}
          fallbackIcon={<Package size={40} aria-hidden='true' />}
          sizeClassName='aspect-square w-full rounded-xl border border-slate-200 bg-slate-50'
          imageClassName='object-contain p-6'
          sizes='(max-width: 1024px) 100vw, 40vw'
          loading='eager'
        />
      </div>

      <div className='space-y-5 lg:col-span-7'>
        <div className='space-y-2'>
          <div className='flex flex-wrap items-center gap-2'>
            <Badge variant='secondary' className='capitalize'>
              {formatCategoryName(product.category)}
            </Badge>
            <Badge variant={stockBadge.tone}>{stockBadge.label}</Badge>
            <ProductMutationBadge
              pendingAction={pendingAction}
              rollbackRecord={rollbackRecord}
              onDismissRollback={onDismissRollback}
            />
          </div>

          <h2 className='text-2xl font-bold tracking-tight text-slate-950'>
            {product.title}
          </h2>

          <div className='flex flex-wrap items-center gap-3 text-xs text-slate-500'>
            <span>{formatProductMeta(product.brand, product.sku)}</span>
            <span className='inline-flex items-center gap-1 text-slate-700'>
              <Star
                size={13}
                className='fill-amber-400 text-amber-400'
                aria-hidden='true'
              />
              <span>{product.rating.toFixed(1)}</span>
            </span>
          </div>
        </div>

        <div className='flex flex-wrap items-baseline gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3'>
          <span className='text-2xl font-bold text-slate-950'>
            {formatCurrency(product.price)}
          </span>
          {product.discountPercentage > 0 && (
            <Badge variant='success'>
              -{product.discountPercentage}% discount
            </Badge>
          )}
        </div>

        <p className='text-sm leading-6 text-slate-600'>
          {product.description}
        </p>

        <ProductDetailSpecs product={product} />
      </div>
    </section>
  );
}
