import Link from 'next/link';
import { Package, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Thumbnail } from '@/components/ui/thumbnail';
import type { DummyJsonProduct } from '@/features/products/types/product';
import { API_CONFIG, ROUTES } from '@/lib/constants/app';
import {
  formatCategoryName,
  formatCurrency,
  formatProductMeta,
  getStockBadge,
} from '@/lib/format';

interface ProductsCardGridProps {
  products: readonly DummyJsonProduct[];
}

export function ProductsCardGrid({ products }: ProductsCardGridProps) {
  return (
    <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
      {products.map((product, index) => {
        const stockBadge = getStockBadge(product.stock);

        return (
          <Link
            key={product.id}
            href={ROUTES.productDetail(product.id)}
            className='group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-slate-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-300'
          >
            <Thumbnail
              src={product.thumbnail}
              alt={product.title}
              allowedHostnames={API_CONFIG.imageHostnames}
              fallbackIcon={<Package size={28} aria-hidden='true' />}
              sizeClassName='aspect-4/3 w-full rounded-none border-b border-slate-100 bg-slate-50'
              imageClassName='object-contain p-4'
              sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw'
              loading={index < 4 ? 'eager' : undefined}
            />

            <div className='flex flex-1 flex-col p-4'>
              <div className='flex items-center justify-between gap-2 text-xs text-slate-500'>
                <span className='truncate capitalize'>
                  {formatCategoryName(product.category)}
                </span>

                <span className='inline-flex shrink-0 items-center gap-1 text-slate-600'>
                  <Star
                    size={12}
                    className='fill-amber-400 text-amber-400'
                    aria-hidden='true'
                  />
                  <span>{product.rating.toFixed(1)}</span>
                </span>
              </div>

              <h3 className='mt-1.5 line-clamp-1 text-sm font-medium text-slate-900 group-hover:underline'>
                {product.title}
              </h3>

              <p className='mt-0.5 truncate text-xs text-slate-500'>
                {formatProductMeta(product.brand, product.sku)}
              </p>

              <div className='mt-auto flex items-end justify-between gap-2 pt-4'>
                <div className='space-y-1'>
                  <p className='text-base font-semibold text-slate-900'>
                    {formatCurrency(product.price)}
                  </p>
                  <Badge variant={stockBadge.tone}>{stockBadge.label}</Badge>
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
