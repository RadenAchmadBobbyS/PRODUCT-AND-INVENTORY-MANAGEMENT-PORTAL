'use client';

import { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { CreateProductFormValues } from '@/features/product-wizard/types/product-form';
import { buildCreateProductPayload } from '@/features/product-wizard/utils/build-create-product-payload';
import { useAddProductMutation } from '@/features/products/api/products-api';
import { getApiErrorMessage } from '@/lib/api/error-message';
import { ROUTES } from '@/lib/constants/app';
import { useAppDispatch } from '@/store/hooks';
import { addToast } from '@/store/toast-slice';

interface UseProductWizardSubmitParams {
  onSuccessClearDraft: () => void;
}

export function useProductWizardSubmit({
  onSuccessClearDraft,
}: UseProductWizardSubmitParams) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [addProduct, { isLoading: isSubmitting }] = useAddProductMutation();

  const clearSubmitError = useCallback(() => {
    setSubmitError(null);
  }, []);

  const submitProduct = useCallback(
    async (values: CreateProductFormValues) => {
      setSubmitError(null);

      try {
        const payload = buildCreateProductPayload(values);
        const created = await addProduct(payload).unwrap();

        onSuccessClearDraft();
        dispatch(
          addToast({
            variant: 'success',
            title: 'Product created',
            description: `${created.title} (ID #${created.id}) has been added to inventory.`,
          }),
        );
        router.push(ROUTES.products);
      } catch (error) {
        const message = getApiErrorMessage(
          error,
          'Failed to publish product. Please try again.',
        );
        setSubmitError(message);
        dispatch(
          addToast({
            variant: 'error',
            title: 'Failed to create product',
            description: message,
          }),
        );
      }
    },
    [addProduct, dispatch, onSuccessClearDraft, router],
  );

  return {
    submitError,
    isSubmitting,
    clearSubmitError,
    submitProduct,
  };
}
