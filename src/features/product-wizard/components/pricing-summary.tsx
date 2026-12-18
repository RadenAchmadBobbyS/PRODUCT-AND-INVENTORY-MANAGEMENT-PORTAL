'use client';

import { useWatch, type Control } from 'react-hook-form';
import { Badge } from '@/components/ui/badge';
import type { CreateProductFormValues } from '@/features/product-wizard/types/product-form';
import { calculateEffectivePrice } from '@/features/product-wizard/utils/pricing';
import { formatCurrency } from '@/lib/format';

interface PricingSummaryProps {
  control: Control<CreateProductFormValues>;
}

export function PricingSummary({ control }: PricingSummaryProps) {
  const [rawPrice, rawDiscount] = useWatch({
    control,
    name: ['price', 'discountPercentage'],
  });

  const { basePrice, discount, effectivePrice } = calculateEffectivePrice(
    rawPrice,
    rawDiscount,
  );

  if (basePrice <= 0) {
    return null;
  }

  return (
    <div className='flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm'>
      <span className='text-slate-600'>Effective Selling Price</span>

      <div className='flex items-center gap-2'>
        {discount > 0 && (
          <>
            <span className='text-xs text-slate-400 line-through'>
              {formatCurrency(basePrice)}
            </span>
            <Badge variant='success'>-{discount}%</Badge>
          </>
        )}
        <span className='font-semibold text-slate-900'>
          {formatCurrency(effectivePrice)}
        </span>
      </div>
    </div>
  );
}
