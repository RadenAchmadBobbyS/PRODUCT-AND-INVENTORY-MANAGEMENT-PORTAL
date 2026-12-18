'use client';

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from 'react';
import type { UseFormGetValues, UseFormReset, UseFormWatch } from 'react-hook-form';
import {
  DEFAULT_PRODUCT_WIZARD_VALUES,
  DRAFT_AUTOSAVE_DEBOUNCE_MS,
  type WizardStep,
} from '@/features/product-wizard/constants/wizard-steps';
import {
  resetWizard,
  restoreWizardDraft,
  saveWizardDraft,
  selectWizardLastSavedAt,
} from '@/features/product-wizard/store/product-wizard-slice';
import type { CreateProductFormValues } from '@/features/product-wizard/types/product-form';
import {
  clearWizardDraftStorage,
  readWizardDraftStorage,
  writeWizardDraftStorage,
} from '@/features/product-wizard/utils/draft-storage';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

const emptySubscribe = () => () => {};

interface UseWizardDraftPersistenceParams {
  currentStep: WizardStep;
  watch: UseFormWatch<CreateProductFormValues>;
  getValues: UseFormGetValues<CreateProductFormValues>;
  reset: UseFormReset<CreateProductFormValues>;
}

export function useWizardDraftPersistence({
  currentStep,
  watch,
  getValues,
  reset,
}: UseWizardDraftPersistenceParams) {
  const dispatch = useAppDispatch();
  const lastSavedAt = useAppSelector(selectWizardLastSavedAt);

  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const [promptStatus, setPromptStatus] = useState<'pending' | 'resolved'>(
    'pending',
  );

  const initialSavedDraft = useMemo(
    () => (isHydrated && !lastSavedAt ? readWizardDraftStorage() : null),
    [isHydrated, lastSavedAt],
  );

  const pendingDraft =
    promptStatus === 'pending' ? initialSavedDraft : null;

  const persistDraft = useCallback(
    (values: CreateProductFormValues, step: WizardStep) => {
      const savedAt = new Date().toISOString();
      setPromptStatus('resolved');
      dispatch(saveWizardDraft({ values, savedAt }));
      writeWizardDraftStorage({ draft: values, step, savedAt });
    },
    [dispatch],
  );

  useEffect(() => {
    if (!isHydrated || pendingDraft) {
      return;
    }

    let timeoutId: number | undefined;

    const flushDraft = () => {
      if (timeoutId === undefined) {
        return;
      }

      window.clearTimeout(timeoutId);
      timeoutId = undefined;
      writeWizardDraftStorage({
        draft: getValues(),
        step: currentStep,
        savedAt: new Date().toISOString(),
      });
    };

    const subscription = watch((_values, { type }) => {
      if (type !== 'change') {
        return;
      }

      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => {
        timeoutId = undefined;
        persistDraft(getValues(), currentStep);
      }, DRAFT_AUTOSAVE_DEBOUNCE_MS);
    });

    window.addEventListener('pagehide', flushDraft);
    window.addEventListener('beforeunload', flushDraft);

    return () => {
      window.removeEventListener('pagehide', flushDraft);
      window.removeEventListener('beforeunload', flushDraft);
      window.clearTimeout(timeoutId);
      subscription.unsubscribe();
    };
  }, [currentStep, getValues, isHydrated, pendingDraft, persistDraft, watch]);

  const resumeSavedDraft = useCallback(() => {
    if (!pendingDraft) {
      return;
    }

    setPromptStatus('resolved');
    dispatch(
      restoreWizardDraft({
        draft: pendingDraft.draft,
        step: pendingDraft.step,
        savedAt: pendingDraft.savedAt,
      }),
    );
    reset(pendingDraft.draft);
  }, [dispatch, pendingDraft, reset]);

  const clearPersistedDraft = useCallback(() => {
    setPromptStatus('resolved');
    clearWizardDraftStorage();
    dispatch(resetWizard());
    reset(DEFAULT_PRODUCT_WIZARD_VALUES);
  }, [dispatch, reset]);

  return {
    pendingDraft,
    lastSavedAt,
    persistDraft,
    resumeSavedDraft,
    clearPersistedDraft,
  };
}
