'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { yupResolver } from '@hookform/resolvers/yup';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { FormProvider, useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { useGetCategoriesQuery } from '@/features/products/api/products-api';
import { BasicInfoStep } from '@/features/product-wizard/components/basic-info-step';
import { PricingVariationsStep } from '@/features/product-wizard/components/pricing-variations-step';
import { WizardStepPlaceholder } from '@/features/product-wizard/components/wizard-step-placeholder';
import { WizardStepper } from '@/features/product-wizard/components/wizard-stepper';
import {
  WIZARD_STEP_FIELDS,
  type WizardStep,
} from '@/features/product-wizard/constants/wizard-steps';
import { productWizardSchema } from '@/features/product-wizard/schemas/product-wizard-schema';
import {
  saveWizardDraft,
  selectWizardDraft,
  selectWizardStep,
  setWizardStep,
} from '@/features/product-wizard/store/product-wizard-slice';
import type { CreateProductFormValues } from '@/features/product-wizard/types/product-form';
import { ROUTES } from '@/lib/constants/app';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

const STEP_PLACEHOLDERS: Record<
  Exclude<WizardStep, 1 | 2>,
  { title: string; description: string }
> = {
  3: {
    title: 'Shipping & Handling Details (Part 8)',
    description:
      'Weight, dimensions, and conditional fragile handling validation will be added in Part 8.',
  },
  4: {
    title: 'Review & Draft Persistence (Part 8)',
    description:
      'Interactive step summary, LocalStorage draft restore, and DummyJSON product submission will be completed in Part 8.',
  },
};

export function ProductWizardClient() {
  const dispatch = useAppDispatch();
  const currentStep = useAppSelector(selectWizardStep);
  const draft = useAppSelector(selectWizardDraft);

  const {
    data: categories,
    isLoading: isCategoriesLoading,
    isError: isCategoriesError,
    refetch: refetchCategories,
  } = useGetCategoriesQuery();

  const categoryOptions = useMemo(
    () =>
      categories?.map((item) => ({ value: item.slug, label: item.name })) ?? [],
    [categories],
  );

  const methods = useForm<CreateProductFormValues>({
    resolver: yupResolver(productWizardSchema),
    defaultValues: draft,
    mode: 'onTouched',
  });

  const { trigger, getValues } = methods;

  const handleSelectStep = (step: WizardStep) => {
    if (step > currentStep) {
      return;
    }

    dispatch(saveWizardDraft({ values: getValues() }));
    dispatch(setWizardStep(step));
  };

  const handleNextStep = async () => {
    const fieldsToValidate = WIZARD_STEP_FIELDS[currentStep];
    if (fieldsToValidate.length > 0) {
      const isValid = await trigger(fieldsToValidate);
      if (!isValid) {
        return;
      }
    }

    dispatch(saveWizardDraft({ values: getValues() }));

    if (currentStep < 4) {
      dispatch(setWizardStep((currentStep + 1) as WizardStep));
    }
  };

  const handlePreviousStep = () => {
    if (currentStep <= 1) {
      return;
    }

    dispatch(saveWizardDraft({ values: getValues() }));
    dispatch(setWizardStep((currentStep - 1) as WizardStep));
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <BasicInfoStep
            categoryOptions={categoryOptions}
            isCategoriesLoading={isCategoriesLoading}
            isCategoriesError={isCategoriesError}
            onRetryCategories={() => void refetchCategories()}
          />
        );
      case 2:
        return <PricingVariationsStep />;
      case 3:
      case 4:
        return (
          <WizardStepPlaceholder
            title={STEP_PLACEHOLDERS[currentStep].title}
            description={STEP_PLACEHOLDERS[currentStep].description}
          />
        );
    }
  };

  return (
    <FormProvider {...methods}>
      <div className='space-y-6'>
        <WizardStepper
          currentStep={currentStep}
          onSelectStep={handleSelectStep}
        />

        <section className='rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6'>
          <form onSubmit={(event) => event.preventDefault()} noValidate>
            {renderStepContent()}

            <div className='mt-8 flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between'>
              {currentStep === 1 ? (
                <Link
                  href={ROUTES.products}
                  className='inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50'
                >
                  <ArrowLeft size={15} aria-hidden='true' />
                  <span>Back to Inventory</span>
                </Link>
              ) : (
                <Button variant='outline' onClick={handlePreviousStep}>
                  <ArrowLeft size={15} aria-hidden='true' />
                  <span>Previous</span>
                </Button>
              )}

              {currentStep < 4 && (
                <Button onClick={() => void handleNextStep()}>
                  <span>Next Step</span>
                  <ArrowRight size={15} aria-hidden='true' />
                </Button>
              )}
            </div>
          </form>
        </section>
      </div>
    </FormProvider>
  );
}
