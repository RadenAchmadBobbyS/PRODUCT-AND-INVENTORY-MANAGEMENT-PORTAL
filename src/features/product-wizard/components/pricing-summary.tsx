'use client';

import { useWatch, type Control } from 'react-hook-form';
import { Badge } from '@/components/ui/badge';
import type { CreateProductFormValues } from '@/features/product-wizard/types/product-form';
import { formatCurrency } from '@/lib/format';

interface PricingSummaryProps {
  control: Control<CreateProductFormValues>;
}

export function PricingSummary({ control }: PricingSummaryProps) {
  const [rawPrice, rawDiscount] = useWatch({
    control,
    name: ['price', 'discountPercentage'],
  });

  const price = Number.isFinite(rawPrice) ? rawPrice : 0;
  const discount =
    typeof rawDiscount === 'number' && Number.isFinite(rawDiscount)
      ? Math.min(Math.max(rawDiscount, 0), 99)
      : 0;

  if (price <= 0) {
    return null;
  }

  const finalPrice = price * (1 - discount / 100);

  return (
    <div className='flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm'>
      <span className='text-slate-600'>Effective Selling Price</span>

      <div className='flex items-center gap-2'>
        {discount > 0 && (
          <>
            <span className='text-xs text-slate-400 line-through'>
              {formatCurrency(price)}
            </span>
            <Badge variant='success'>-{discount}%</Badge>
          </>
        )}
        <span className='font-semibold text-slate-900'>
          {formatCurrency(finalPrice)}
        </span>
      </div>
    </div>
  );
}
