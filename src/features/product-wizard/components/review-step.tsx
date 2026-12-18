'use client';

import { useFormContext, useWatch } from 'react-hook-form';
import { Badge } from '@/components/ui/badge';
import { ErrorState } from '@/components/ui/error-state';
import type { SelectOption } from '@/components/ui/select';
import { ReviewField } from '@/features/product-wizard/components/review-field';
import { ReviewSectionCard } from '@/features/product-wizard/components/review-section-card';
import type { WizardStep } from '@/features/product-wizard/constants/wizard-steps';
import type { CreateProductFormValues } from '@/features/product-wizard/types/product-form';
import { calculateEffectivePrice } from '@/features/product-wizard/utils/pricing';
import { formatCategoryName, formatCurrency } from '@/lib/format';

interface ReviewStepProps {
  categoryOptions: readonly SelectOption[];
  submitError: string | null;
  onEditStep: (step: WizardStep) => void;
  onRetrySubmit: () => void;
}

export function ReviewStep({
  categoryOptions,
  submitError,
  onEditStep,
  onRetrySubmit,
}: ReviewStepProps) {
  const { control } = useFormContext<CreateProductFormValues>();
  const values = useWatch({ control });

  const category = values.category ?? '';
  const categoryLabel =
    categoryOptions.find((item) => item.value === category)?.label ??
    (category ? formatCategoryName(category) : '—');

  const {
    basePrice: price,
    discount,
    effectivePrice,
  } = calculateEffectivePrice(values.price, values.discountPercentage);
  const stock = values.stock ?? 0;
  const variations = values.variations ?? [];
  const weight = values.weight ?? 0;
  const width = values.dimensions?.width ?? 0;
  const height = values.dimensions?.height ?? 0;
  const depth = values.dimensions?.depth ?? 0;

  return (
    <div className='space-y-6'>
      <div>
        <h3 className='text-lg font-semibold text-slate-900'>
          Review & Submit Product
        </h3>
        <p className='mt-1 text-sm text-slate-500'>
          Verify all product details before publishing to your inventory
          catalog.
        </p>
      </div>

      {submitError && (
        <ErrorState
          variant='inline'
          title='Failed to create product'
          description={submitError}
          retryLabel='Retry Submit'
          onRetry={onRetrySubmit}
        />
      )}

      <div className='space-y-4'>
        <ReviewSectionCard
          title='Step 1: Basic Information'
          step={1}
          onEditStep={onEditStep}
        >
          <dl className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
            <ReviewField label='Product Title' value={values.title || '—'} />
            <ReviewField label='Brand' value={values.brand || '—'} />
            <ReviewField
              label='Category'
              value={<span className='capitalize'>{categoryLabel}</span>}
            />
            <ReviewField
              label='Description'
              value={
                <p className='leading-6 text-slate-700'>
                  {values.description || '—'}
                </p>
              }
              fullWidth
            />
          </dl>
        </ReviewSectionCard>

        <ReviewSectionCard
          title='Step 2: Pricing, Stock & Variations'
          step={2}
          onEditStep={onEditStep}
        >
          <dl className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
            <ReviewField label='Base Price' value={formatCurrency(price)} />
            <ReviewField label='Stock Quantity' value={`${stock} units`} />
            <ReviewField
              label='Effective Price'
              value={
                <div className='flex flex-wrap items-center gap-2'>
                  <span className='font-semibold'>
                    {formatCurrency(effectivePrice)}
                  </span>
                  {discount > 0 && (
                    <Badge variant='success'>-{discount}%</Badge>
                  )}
                </div>
              }
            />
          </dl>

          <div className='mt-4 border-t border-slate-200 pt-4'>
            <div className='mb-2 flex items-center justify-between'>
              <span className='text-xs font-medium text-slate-500'>
                SKU Variations
              </span>
              <Badge variant='secondary'>
                {variations.length} {variations.length === 1 ? 'SKU' : 'SKUs'}
              </Badge>
            </div>

            {variations.length === 0 ? (
              <p className='text-xs text-slate-500'>
                No SKU variations configured.
              </p>
            ) : (
              <div className='overflow-x-auto rounded-lg border border-slate-200 bg-white'>
                <table className='w-full text-left text-xs'>
                  <thead className='border-b border-slate-200 bg-slate-50 text-slate-600'>
                    <tr>
                      <th className='px-3 py-2 font-medium'>SKU Code</th>
                      <th className='px-3 py-2 font-medium'>Color</th>
                      <th className='px-3 py-2 font-medium'>Size</th>
                      <th className='px-3 py-2 font-medium'>Extra Price</th>
                    </tr>
                  </thead>
                  <tbody className='divide-y divide-slate-100 text-slate-700'>
                    {variations.map((variation, index) => (
                      <tr key={`${variation.skuCode ?? 'sku'}-${index}`}>
                        <td className='px-3 py-2 font-mono font-medium text-slate-900'>
                          {variation.skuCode || '—'}
                        </td>
                        <td className='px-3 py-2'>{variation.color || '—'}</td>
                        <td className='px-3 py-2'>{variation.size || '—'}</td>
                        <td className='px-3 py-2'>
                          +{formatCurrency(variation.extraPrice ?? 0)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </ReviewSectionCard>

        <ReviewSectionCard
          title='Step 3: Shipping & Handling'
          step={3}
          onEditStep={onEditStep}
        >
          <dl className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
            <ReviewField label='Weight' value={`${weight} kg`} />
            <ReviewField
              label='Dimensions (W × H × D)'
              value={`${width} × ${height} × ${depth} cm`}
            />
            <ReviewField
              label='Handling Type'
              value={
                values.requiresFragileHandling ? (
                  <Badge variant='warning'>Fragile Handling Required</Badge>
                ) : (
                  <Badge variant='secondary'>Standard Handling</Badge>
                )
              }
            />

            {values.requiresFragileHandling && (
              <>
                <ReviewField
                  label='Hazardous Material Disclaimer'
                  value={
                    values.hazardousDisclaimer ? (
                      <Badge variant='success'>Acknowledged</Badge>
                    ) : (
                      <Badge variant='danger'>Not Acknowledged</Badge>
                    )
                  }
                />
                <ReviewField
                  label='Special Shipping Notes'
                  value={
                    <p className='leading-6 text-slate-700'>
                      {values.specialShippingNotes?.trim() || '—'}
                    </p>
                  }
                  fullWidth
                />
              </>
            )}
          </dl>
        </ReviewSectionCard>
      </div>
    </div>
  );
}
