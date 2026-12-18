import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {
  DEFAULT_PRODUCT_WIZARD_VALUES,
  type WizardStep,
} from '@/features/product-wizard/constants/wizard-steps';
import type { CreateProductFormValues } from '@/features/product-wizard/types/product-form';
import type { RootState } from '@/store/store';

export interface ProductWizardState {
  currentStep: WizardStep;
  draft: CreateProductFormValues;
  lastSavedAt: string | null;
}

const initialState: ProductWizardState = {
  currentStep: 1,
  draft: DEFAULT_PRODUCT_WIZARD_VALUES,
  lastSavedAt: null,
};

function cloneVariations(
  variations: CreateProductFormValues['variations'],
): CreateProductFormValues['variations'] {
  return variations.map((variation) => ({ ...variation }));
}

const productWizardSlice = createSlice({
  name: 'productWizard',
  initialState,
  reducers: {
    setWizardStep(state, action: PayloadAction<WizardStep>) {
      state.currentStep = action.payload;
    },
    saveWizardDraft(
      state,
      action: PayloadAction<{
        values: Partial<CreateProductFormValues>;
        savedAt?: string;
      }>,
    ) {
      state.draft = {
        ...state.draft,
        ...action.payload.values,
        dimensions: {
          ...state.draft.dimensions,
          ...action.payload.values.dimensions,
        },
        variations: cloneVariations(
          action.payload.values.variations ?? state.draft.variations,
        ),
      };
      state.lastSavedAt = action.payload.savedAt ?? new Date().toISOString();
    },
    restoreWizardDraft(
      state,
      action: PayloadAction<{
        draft: CreateProductFormValues;
        step?: WizardStep;
        savedAt?: string | null;
      }>,
    ) {
      state.draft = {
        ...action.payload.draft,
        dimensions: { ...action.payload.draft.dimensions },
        variations: cloneVariations(action.payload.draft.variations),
      };
      state.currentStep = action.payload.step ?? 1;
      state.lastSavedAt = action.payload.savedAt ?? null;
    },
    resetWizard() {
      return initialState;
    },
  },
});

export const {
  setWizardStep,
  saveWizardDraft,
  restoreWizardDraft,
  resetWizard,
} = productWizardSlice.actions;

export const selectWizardStep = (state: RootState) =>
  state.productWizard.currentStep;

export const selectWizardDraft = (state: RootState) =>
  state.productWizard.draft;

export const selectWizardLastSavedAt = (state: RootState) =>
  state.productWizard.lastSavedAt;

export default productWizardSlice.reducer;
