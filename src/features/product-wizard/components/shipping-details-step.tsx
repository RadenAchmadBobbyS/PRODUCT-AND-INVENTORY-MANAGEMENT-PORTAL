'use client';

import type { ChangeEvent } from 'react';
import { ShieldAlert } from 'lucide-react';
import { useFormContext, useWatch } from 'react-hook-form';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { CreateProductFormValues } from '@/features/product-wizard/types/product-form';

const DIMENSION_FIELDS = [
  {
    key: 'width',
    name: 'dimensions.width',
    label: 'Width (cm)',
    placeholder: 'e.g. 24.5',
  },
  {
    key: 'height',
    name: 'dimensions.height',
    label: 'Height (cm)',
    placeholder: 'e.g. 12.0',
  },
  {
    key: 'depth',
    name: 'dimensions.depth',
    label: 'Depth (cm)',
    placeholder: 'e.g. 8.5',
  },
] as const;

export function ShippingDetailsStep() {
  const {
    control,
    register,
    clearErrors,
    formState: { errors },
  } = useFormContext<CreateProductFormValues>();

  const [requiresFragileHandling, specialShippingNotes] = useWatch({
    control,
    name: ['requiresFragileHandling', 'specialShippingNotes'],
  });

  const notesLength = (specialShippingNotes ?? '').trim().length;

  const fragileField = register('requiresFragileHandling', {
    onChange: (event: ChangeEvent<HTMLInputElement>) => {
      if (!event.target.checked) {
        clearErrors(['hazardousDisclaimer', 'specialShippingNotes']);
      }
    },
  });

  return (
    <div className='space-y-6'>
      <div>
        <h3 className='text-lg font-semibold text-slate-900'>
          Shipping & Supplier Details
        </h3>
        <p className='mt-1 text-sm text-slate-500'>
          Specify parcel weight, physical dimensions, and any fragile handling
          requirements.
        </p>
      </div>

      <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4'>
        <Input
          label='Weight (kg)'
          type='number'
          step='0.01'
          min='0.01'
          placeholder='e.g. 1.25'
          error={errors.weight?.message}
          {...register('weight', { valueAsNumber: true })}
        />

        {DIMENSION_FIELDS.map((dimension) => (
          <Input
            key={dimension.key}
            label={dimension.label}
            type='number'
            step='0.01'
            min='0.01'
            placeholder={dimension.placeholder}
            error={errors.dimensions?.[dimension.key]?.message}
            {...register(dimension.name, { valueAsNumber: true })}
          />
        ))}
      </div>

      <div className='space-y-4 rounded-xl border border-slate-200 bg-slate-50/60 p-4'>
        <Checkbox
          label='Requires Special Fragile Handling'
          description='Enable if this product contains glass, electronics, pressurized components, or delicate materials.'
          error={errors.requiresFragileHandling?.message}
          {...fragileField}
        />

        {requiresFragileHandling && (
          <div className='space-y-4 border-t border-slate-200 pt-4'>
            <div className='flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs text-amber-900'>
              <ShieldAlert
                size={16}
                className='mt-0.5 shrink-0 text-amber-600'
                aria-hidden='true'
              />
              <span>
                Fragile handling is enabled. You must acknowledge the hazardous
                material disclaimer and provide shipping instructions.
              </span>
            </div>

            <Checkbox
              label='Hazardous Material Disclaimer'
              description='I confirm all fragile/hazardous packaging regulations and carrier labeling guidelines will be followed.'
              error={errors.hazardousDisclaimer?.message}
              {...register('hazardousDisclaimer')}
            />

            <Textarea
              label='Special Shipping Notes'
              rows={4}
              placeholder='Describe shock-absorbing packaging, orientation labels, or carrier instructions (minimum 10 characters)...'
              hint={`${notesLength}/10 minimum characters`}
              error={errors.specialShippingNotes?.message}
              {...register('specialShippingNotes')}
            />
          </div>
        )}
      </div>
    </div>
  );
}
