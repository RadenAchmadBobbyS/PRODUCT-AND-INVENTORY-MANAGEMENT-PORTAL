'use client';

import Link from 'next/link';
import { Eye, Package, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Thumbnail } from '@/components/ui/thumbnail';
import type { ProductListViewProps } from '@/features/products/types/product-ui';
import { API_CONFIG, ROUTES } from '@/lib/constants/app';
import {
  formatCategoryName,
  formatCurrency,
  formatProductMeta,
  getStockBadge,
} from '@/lib/format';
import { ProductItemActions } from './product-item-actions';
import { ProductMutationBadge } from './product-mutation-badge';

export function ProductsTable({
  products,
  pendingById,
  rollbackById,
  onEditProduct,
  onDeleteProduct,
  onDismissRollback,
}: ProductListViewProps) {
  return (
    <div className='overflow-x-auto rounded-xl border border-slate-200 bg-white'>
      <table className='min-w-full divide-y divide-slate-200 text-left text-sm'>
        <thead className='bg-slate-50 text-xs font-medium text-slate-500'>
          <tr>
            <th scope='col' className='px-4 py-3'>
              Product
            </th>
            <th scope='col' className='px-4 py-3'>
              Category
            </th>
            <th scope='col' className='px-4 py-3'>
              Price
            </th>
            <th scope='col' className='px-4 py-3'>
              Stock
            </th>
            <th scope='col' className='px-4 py-3'>
              Rating
            </th>
            <th scope='col' className='px-4 py-3 text-right'>
              Actions
            </th>
          </tr>
        </thead>

        <tbody className='divide-y divide-slate-100'>
          {products.map((product) => {
            const stockBadge = getStockBadge(product.stock);
            const detailHref = ROUTES.productDetail(product.id);
            const pendingAction = pendingById[product.id];
            const rollbackRecord = rollbackById[product.id];

            return (
              <tr key={product.id} className='hover:bg-slate-50'>
                <td className='px-4 py-3'>
                  <div className='flex items-center gap-3'>
                    <Thumbnail
                      src={product.thumbnail}
                      alt={product.title}
                      allowedHostnames={API_CONFIG.imageHostnames}
                      fallbackIcon={<Package size={18} aria-hidden='true' />}
                      sizeClassName='size-10 rounded-lg border border-slate-200'
                      sizes='40px'
                    />

                    <div className='min-w-0'>
                      <div className='flex items-center gap-2'>
                        <Link
                          href={detailHref}
                          className='block max-w-xs truncate font-medium text-slate-900 hover:underline'
                        >
                          {product.title}
                        </Link>
                        <ProductMutationBadge
                          pendingAction={pendingAction}
                          rollbackRecord={rollbackRecord}
                          onDismissRollback={onDismissRollback}
                        />
                      </div>
                      <p className='truncate text-xs text-slate-500'>
                        {formatProductMeta(product.brand, product.sku)}
                      </p>
                    </div>
                  </div>
                </td>

                <td className='px-4 py-3 whitespace-nowrap'>
                  <Badge variant='secondary' className='capitalize'>
                    {formatCategoryName(product.category)}
                  </Badge>
                </td>

                <td className='px-4 py-3 font-medium whitespace-nowrap text-slate-900'>
                  {formatCurrency(product.price)}
                </td>

                <td className='px-4 py-3 whitespace-nowrap'>
                  <Badge variant={stockBadge.tone}>{stockBadge.label}</Badge>
                </td>

                <td className='px-4 py-3 whitespace-nowrap text-slate-600'>
                  <span className='inline-flex items-center gap-1'>
                    <Star
                      size={13}
                      className='fill-amber-400 text-amber-400'
                      aria-hidden='true'
                    />
                    <span>{product.rating.toFixed(1)}</span>
                  </span>
                </td>

                <td className='px-4 py-3 text-right whitespace-nowrap'>
                  <div className='inline-flex items-center justify-end gap-1.5'>
                    <Link
                      href={detailHref}
                      aria-label={`View ${product.title}`}
                      title='View details'
                      className='inline-flex size-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900'
                    >
                      <Eye size={15} aria-hidden='true' />
                    </Link>

                    <ProductItemActions
                      product={product}
                      isPending={Boolean(pendingAction)}
                      onEdit={onEditProduct}
                      onDelete={onDeleteProduct}
                    />
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
