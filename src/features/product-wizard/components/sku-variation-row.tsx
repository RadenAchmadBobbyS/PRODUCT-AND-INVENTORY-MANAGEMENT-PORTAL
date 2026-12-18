'use client';

import { memo } from 'react';
import { Trash2 } from 'lucide-react';
import type { FieldErrorsImpl, UseFormRegister } from 'react-hook-form';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type {
  CreateProductFormValues,
  ProductVariation,
} from '@/features/product-wizard/types/product-form';

interface SkuVariationRowProps {
  index: number;
  register: UseFormRegister<CreateProductFormValues>;
  error?: FieldErrorsImpl<ProductVariation>;
  onRemove: (index: number) => void;
  onSkuBlur: () => void;
}

export const SkuVariationRow = memo(function SkuVariationRow({
  index,
  register,
  error,
  onRemove,
  onSkuBlur,
}: SkuVariationRowProps) {
  const skuField = register(`variations.${index}.skuCode`);

  return (
    <div className='rounded-xl border border-slate-200 bg-slate-50/60 p-4'>
      <div className='mb-3 flex items-center justify-between gap-2'>
        <Badge variant='secondary'>Variation #{index + 1}</Badge>

        <Button
          variant='ghost'
          size='sm'
          onClick={() => onRemove(index)}
          aria-label={`Remove variation ${index + 1}`}
          className='text-red-600 hover:bg-red-50 hover:text-red-700'
        >
          <Trash2 size={14} aria-hidden='true' />
          <span>Remove</span>
        </Button>
      </div>

      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        <Input
          label='Color'
          placeholder='e.g. Midnight Black'
          error={error?.color?.message}
          {...register(`variations.${index}.color`)}
        />

        <Input
          label='Size'
          placeholder='e.g. M, 42, 256GB'
          error={error?.size?.message}
          {...register(`variations.${index}.size`)}
        />

        <Input
          label='SKU Code'
          placeholder='e.g. SKU-RED-1001'
          hint='Format: SKU-XXX-0000'
          error={error?.skuCode?.message}
          {...skuField}
          onBlur={(event) => {
            void skuField.onBlur(event);
            onSkuBlur();
          }}
        />

        <Input
          label='Extra Price (USD)'
          type='number'
          step='0.01'
          min='0'
          placeholder='0.00'
          error={error?.extraPrice?.message}
          {...register(`variations.${index}.extraPrice`, {
            valueAsNumber: true,
          })}
        />
      </div>
    </div>
  );
});
