'use client';

import { useEffect, useId } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { Package } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Drawer } from '@/components/ui/drawer';
import { Input } from '@/components/ui/input';
import { Thumbnail } from '@/components/ui/thumbnail';
import {
  editProductSchema,
  type EditProductFormValues,
} from '@/features/products/schemas/edit-product-schema';
import type { DummyJsonProduct } from '@/features/products/types/product';
import { API_CONFIG } from '@/lib/constants/app';
import { formatCategoryName, formatProductMeta } from '@/lib/format';

interface ProductEditDrawerProps {
  product: DummyJsonProduct | null;
  onClose: () => void;
  onSubmit: (id: number, values: EditProductFormValues) => void;
}

export function ProductEditDrawer({
  product,
  onClose,
  onSubmit,
}: ProductEditDrawerProps) {
  const formId = useId();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EditProductFormValues>({
    resolver: yupResolver(editProductSchema),
    defaultValues: {
      title: product?.title ?? '',
      price: product?.price ?? 0,
      stock: product?.stock ?? 0,
    },
  });

  useEffect(() => {
    reset(
      product
        ? {
            title: product.title,
            price: product.price,
            stock: product.stock,
          }
        : {
            title: '',
            price: 0,
            stock: 0,
          },
    );
  }, [product, reset]);

  const handleFormSubmit = (values: EditProductFormValues) => {
    if (!product) {
      return;
    }

    onSubmit(product.id, values);
  };

  return (
    <Drawer
      open={Boolean(product)}
      onClose={onClose}
      title='Edit Product'
      description='Updates appear immediately and roll back automatically if the sync fails.'
      side='right'
      footer={
        <div className='flex items-center gap-2'>
          <Button variant='outline' onClick={onClose} className='flex-1'>
            Cancel
          </Button>
          <Button type='submit' form={formId} className='flex-1'>
            Save Changes
          </Button>
        </div>
      }
    >
      {product && (
        <div className='space-y-5 p-5'>
          <div className='flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3'>
            <Thumbnail
              src={product.thumbnail}
              alt={product.title}
              allowedHostnames={API_CONFIG.imageHostnames}
              fallbackIcon={<Package size={18} aria-hidden='true' />}
              sizeClassName='size-11 rounded-lg border border-slate-200'
              sizes='44px'
            />

            <div className='min-w-0 flex-1'>
              <Badge variant='secondary' className='capitalize'>
                {formatCategoryName(product.category)}
              </Badge>
              <p className='mt-1 truncate text-xs text-slate-500'>
                {formatProductMeta(product.brand, product.sku)}
              </p>
            </div>
          </div>

          <form
            id={formId}
            onSubmit={handleSubmit(handleFormSubmit)}
            className='space-y-4'
            noValidate
          >
            <Input
              label='Product Title'
              type='text'
              placeholder='Enter product title'
              error={errors.title?.message}
              {...register('title')}
            />

            <Input
              label='Price (USD)'
              type='number'
              step='0.01'
              min='0.01'
              error={errors.price?.message}
              {...register('price', { valueAsNumber: true })}
            />

            <Input
              label='Stock Quantity'
              type='number'
              step='1'
              min='0'
              hint='Use 0 to mark this item as Out of Stock.'
              error={errors.stock?.message}
              {...register('stock', { valueAsNumber: true })}
            />
          </form>
        </div>
      )}
    </Drawer>
  );
}
