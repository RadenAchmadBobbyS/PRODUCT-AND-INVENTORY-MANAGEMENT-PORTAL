'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { FormProvider } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { BasicInfoStep } from '@/features/product-wizard/components/basic-info-step';
import { DraftResumeBanner } from '@/features/product-wizard/components/draft-resume-banner';
import { PricingVariationsStep } from '@/features/product-wizard/components/pricing-variations-step';
import { ReviewStep } from '@/features/product-wizard/components/review-step';
import { ShippingDetailsStep } from '@/features/product-wizard/components/shipping-details-step';
import { WizardStepper } from '@/features/product-wizard/components/wizard-stepper';
import { useProductWizard } from '@/features/product-wizard/hooks/use-product-wizard';
import { ROUTES } from '@/lib/constants/app';

export function ProductWizardClient() {
  const {
    methods,
    currentStep,
    categoryOptions,
    isCategoriesLoading,
    isCategoriesError,
    pendingDraft,
    submitError,
    isSubmitting,
    goToStep,
    handleSelectStep,
    handleNextStep,
    handlePreviousStep,
    handleRetryCategories,
    handleRetrySubmit,
    handleFormSubmit,
    resumeSavedDraft,
    clearPersistedDraft,
  } = useProductWizard();

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <BasicInfoStep
            categoryOptions={categoryOptions}
            isCategoriesLoading={isCategoriesLoading}
            isCategoriesError={isCategoriesError}
            onRetryCategories={handleRetryCategories}
          />
        );
      case 2:
        return <PricingVariationsStep />;
      case 3:
        return <ShippingDetailsStep />;
      case 4:
        return (
          <ReviewStep
            categoryOptions={categoryOptions}
            submitError={submitError}
            onEditStep={goToStep}
            onRetrySubmit={handleRetrySubmit}
          />
        );
    }
  };

  return (
    <FormProvider {...methods}>
      <div className='space-y-6'>
        {pendingDraft && (
          <DraftResumeBanner
            title={pendingDraft.draft.title}
            step={pendingDraft.step}
            savedAt={pendingDraft.savedAt}
            onResume={resumeSavedDraft}
            onDiscard={clearPersistedDraft}
          />
        )}

        <WizardStepper
          currentStep={currentStep}
          onSelectStep={handleSelectStep}
        />

        <section className='rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6'>
          <form onSubmit={handleFormSubmit} noValidate>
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
                <Button
                  variant='outline'
                  onClick={handlePreviousStep}
                  disabled={isSubmitting}
                >
                  <ArrowLeft size={15} aria-hidden='true' />
                  <span>Previous</span>
                </Button>
              )}

              {currentStep < 4 ? (
                <Button
                  key='next-step-button'
                  type='button'
                  onClick={() => void handleNextStep()}
                >
                  <span>Next Step</span>
                  <ArrowRight size={15} aria-hidden='true' />
                </Button>
              ) : (
                <Button
                  key='submit-product-button'
                  type='submit'
                  disabled={isSubmitting}
                >
                  <CheckCircle2 size={15} aria-hidden='true' />
                  <span>
                    {isSubmitting ? 'Creating Product...' : 'Submit Product'}
                  </span>
                </Button>
              )}
            </div>
          </form>
        </section>
      </div>
    </FormProvider>
  );
}
