'use client';

import { useCallback, useMemo, type FormEvent } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import {
  WIZARD_STEP_FIELDS,
  type WizardStep,
} from '@/features/product-wizard/constants/wizard-steps';
import { useProductWizardSubmit } from '@/features/product-wizard/hooks/use-product-wizard-submit';
import { useWizardDraftPersistence } from '@/features/product-wizard/hooks/use-wizard-draft-persistence';
import { productWizardSchema } from '@/features/product-wizard/schemas/product-wizard-schema';
import {
  selectWizardDraft,
  selectWizardStep,
  setWizardStep,
} from '@/features/product-wizard/store/product-wizard-slice';
import type { CreateProductFormValues } from '@/features/product-wizard/types/product-form';
import { useGetCategoriesQuery } from '@/features/products/api/products-api';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useProductWizard() {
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

  const { trigger, getValues, watch, reset, handleSubmit } = methods;

  const {
    pendingDraft,
    persistDraft,
    resumeSavedDraft,
    clearPersistedDraft,
  } = useWizardDraftPersistence({
    currentStep,
    watch,
    getValues,
    reset,
  });

  const { submitError, isSubmitting, clearSubmitError, submitProduct } =
    useProductWizardSubmit({
      onSuccessClearDraft: clearPersistedDraft,
    });

  const goToStep = useCallback(
    (step: WizardStep) => {
      clearSubmitError();
      persistDraft(getValues(), step);
      dispatch(setWizardStep(step));
    },
    [clearSubmitError, dispatch, getValues, persistDraft],
  );

  const handleSelectStep = useCallback(
    (step: WizardStep) => {
      if (step > currentStep || isSubmitting) {
        return;
      }

      goToStep(step);
    },
    [currentStep, goToStep, isSubmitting],
  );

  const handleNextStep = useCallback(async () => {
    const fieldsToValidate = WIZARD_STEP_FIELDS[currentStep];
    if (fieldsToValidate.length > 0) {
      const isValid = await trigger(fieldsToValidate);
      if (!isValid) {
        return;
      }
    }

    if (currentStep < 4) {
      goToStep((currentStep + 1) as WizardStep);
    }
  }, [currentStep, goToStep, trigger]);

  const handlePreviousStep = useCallback(() => {
    if (currentStep <= 1 || isSubmitting) {
      return;
    }

    goToStep((currentStep - 1) as WizardStep);
  }, [currentStep, goToStep, isSubmitting]);

  const handleRetryCategories = useCallback(() => {
    void refetchCategories();
  }, [refetchCategories]);

  const handleRetrySubmit = useCallback(() => {
    void handleSubmit(submitProduct)();
  }, [handleSubmit, submitProduct]);

  const handleFormSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      if (currentStep < 4) {
        event.preventDefault();
        void handleNextStep();
        return;
      }

      void handleSubmit(submitProduct)(event);
    },
    [currentStep, handleNextStep, handleSubmit, submitProduct],
  );

  return {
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
  };
}
