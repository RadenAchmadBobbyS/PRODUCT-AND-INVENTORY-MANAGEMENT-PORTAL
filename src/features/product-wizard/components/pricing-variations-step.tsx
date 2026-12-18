'use client';

import { useCallback } from 'react';
import { Plus, Tag } from 'lucide-react';
import { useFieldArray, useFormContext } from 'react-hook-form';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PricingSummary } from '@/features/product-wizard/components/pricing-summary';
import { SkuVariationRow } from '@/features/product-wizard/components/sku-variation-row';
import { DEFAULT_PRODUCT_VARIATION } from '@/features/product-wizard/constants/wizard-steps';
import type { CreateProductFormValues } from '@/features/product-wizard/types/product-form';

function parseOptionalNumber(value: string): number | undefined {
  return value.trim() === '' ? undefined : Number(value);
}

export function PricingVariationsStep() {
  const {
    control,
    register,
    trigger,
    getFieldState,
    formState: { errors },
  } = useFormContext<CreateProductFormValues>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'variations',
  });

  const handleAddVariation = useCallback(() => {
    append({ ...DEFAULT_PRODUCT_VARIATION });
  }, [append]);

  const handleRemoveVariation = useCallback(
    (index: number) => {
      const hadVariationErrors = getFieldState('variations').invalid;
      remove(index);

      if (hadVariationErrors) {
        queueMicrotask(() => {
          void trigger('variations');
        });
      }
    },
    [getFieldState, remove, trigger],
  );

  const handleSkuBlur = useCallback(() => {
    if (getFieldState('variations').invalid) {
      void trigger('variations');
    }
  }, [getFieldState, trigger]);

  const variationsRootError =
    errors.variations?.root?.message ?? errors.variations?.message;

  return (
    <div className='space-y-6'>
      <div>
        <h3 className='text-lg font-semibold text-slate-900'>
          Pricing, Stock & SKU Variations
        </h3>
        <p className='mt-1 text-sm text-slate-500'>
          Set base pricing, available inventory, and optional SKU-level
          variations.
        </p>
      </div>

      <div className='grid grid-cols-1 gap-5 sm:grid-cols-3'>
        <Input
          label='Base Price (USD)'
          type='number'
          step='0.01'
          min='0.01'
          placeholder='0.00'
          error={errors.price?.message}
          {...register('price', { valueAsNumber: true })}
        />

        <Input
          label='Stock Quantity'
          type='number'
          step='1'
          min='0'
          placeholder='0'
          error={errors.stock?.message}
          {...register('stock', { valueAsNumber: true })}
        />

        <Input
          label='Discount (%)'
          type='number'
          step='0.01'
          min='0'
          max='99'
          placeholder='Optional (0–99)'
          hint='Leave empty if no discount applies'
          error={errors.discountPercentage?.message}
          {...register('discountPercentage', {
            setValueAs: parseOptionalNumber,
          })}
        />
      </div>

      <PricingSummary control={control} />

      <div className='space-y-4 border-t border-slate-200 pt-6'>
        <div className='flex flex-wrap items-center justify-between gap-3'>
          <div className='flex items-center gap-2.5'>
            <h4 className='text-base font-semibold text-slate-900'>
              SKU Variations
            </h4>
            <Badge variant='secondary'>
              {fields.length} {fields.length === 1 ? 'SKU' : 'SKUs'}
            </Badge>
          </div>

          <Button variant='outline' size='sm' onClick={handleAddVariation}>
            <Plus size={15} aria-hidden='true' />
            <span>Add Variation</span>
          </Button>
        </div>

        {variationsRootError && (
          <p className='text-xs text-red-500' role='alert'>
            {variationsRootError}
          </p>
        )}

        {fields.length === 0 ? (
          <div className='flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/50 px-4 py-8 text-center'>
            <div className='mb-3 flex size-10 items-center justify-center rounded-xl bg-slate-100 text-slate-500'>
              <Tag size={18} aria-hidden='true' />
            </div>
            <p className='text-sm font-medium text-slate-800'>
              No SKU variations added yet
            </p>
            <p className='mt-1 max-w-md text-xs leading-5 text-slate-500'>
              Add color, size, and SKU code combinations (e.g.{' '}
              <span className='font-mono text-slate-700'>SKU-RED-1001</span>) if
              this product has multiple variants.
            </p>
            <Button
              variant='outline'
              size='sm'
              onClick={handleAddVariation}
              className='mt-4'
            >
              <Plus size={15} aria-hidden='true' />
              <span>Add First Variation</span>
            </Button>
          </div>
        ) : (
          <div className='space-y-3'>
            {fields.map((field, index) => (
              <SkuVariationRow
                key={field.id}
                index={index}
                register={register}
                error={errors.variations?.[index]}
                onRemove={handleRemoveVariation}
                onSkuBlur={handleSkuBlur}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
