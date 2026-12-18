'use client';

import { Controller, useFormContext, useWatch } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, type SelectOption } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import type { CreateProductFormValues } from '@/features/product-wizard/types/product-form';

interface BasicInfoStepProps {
  categoryOptions: readonly SelectOption[];
  isCategoriesLoading: boolean;
  isCategoriesError: boolean;
  onRetryCategories: () => void;
}

export function BasicInfoStep({
  categoryOptions,
  isCategoriesLoading,
  isCategoriesError,
  onRetryCategories,
}: BasicInfoStepProps) {
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext<CreateProductFormValues>();

  const description = useWatch({ control, name: 'description' });
  const descriptionLength = (description ?? '').trim().length;

  return (
    <div className='space-y-5'>
      <div>
        <h3 className='text-lg font-semibold text-slate-900'>
          Basic Product Information
        </h3>
        <p className='mt-1 text-sm text-slate-500'>
          Provide core catalog details so the product can be indexed and
          searched accurately.
        </p>
      </div>

      <div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>
        <div className='sm:col-span-2'>
          <Input
            label='Product Title'
            placeholder='e.g. Wireless Noise-Canceling Headphones'
            error={errors.title?.message}
            {...register('title')}
          />
        </div>

        <Input
          label='Brand'
          placeholder='e.g. Sony, Apple, Anker'
          error={errors.brand?.message}
          {...register('brand')}
        />

        <div className='space-y-1.5'>
          <Controller
            name='category'
            control={control}
            render={({ field }) => (
              <Select
                label='Category'
                placeholder={
                  isCategoriesLoading
                    ? 'Loading categories...'
                    : 'Select a category'
                }
                options={categoryOptions}
                disabled={isCategoriesLoading || isCategoriesError}
                error={errors.category?.message}
                {...field}
              />
            )}
          />

          {isCategoriesError && (
            <div className='flex items-center justify-between text-xs text-red-600'>
              <span>Failed to load categories from API.</span>
              <Button variant='ghost' size='sm' onClick={onRetryCategories}>
                Retry
              </Button>
            </div>
          )}
        </div>

        <div className='sm:col-span-2'>
          <Textarea
            label='Description'
            rows={5}
            placeholder='Describe key product specifications, materials, and highlights (minimum 20 characters)...'
            hint={`${descriptionLength}/20 minimum characters`}
            error={errors.description?.message}
            {...register('description')}
          />
        </div>
      </div>
    </div>
  );
}
