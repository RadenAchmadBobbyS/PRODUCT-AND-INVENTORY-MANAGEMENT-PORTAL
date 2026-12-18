import { describe, expect, it } from 'vitest';
import { DEFAULT_PRODUCT_WIZARD_VALUES } from '@/features/product-wizard/constants/wizard-steps';
import {
  resetWizard,
  restoreWizardDraft,
  saveWizardDraft,
  selectWizardDraft,
  selectWizardLastSavedAt,
  selectWizardStep,
  setWizardStep,
} from '@/features/product-wizard/store/product-wizard-slice';
import { makeStore } from '@/store/store';
import {
  createValidVariation,
  createValidWizardValues,
} from '@/test/fixtures/product-wizard';

describe('productWizardSlice', () => {
  it('navigates steps and merges partial draft updates including nested dimensions', () => {
    const store = makeStore();

    store.dispatch(setWizardStep(2));
    expect(selectWizardStep(store.getState())).toBe(2);

    store.dispatch(
      saveWizardDraft({
        values: {
          title: 'Mechanical Keyboard',
          dimensions: { width: 35, height: 4, depth: 12 },
          variations: [createValidVariation()],
        },
        savedAt: '2026-01-10T10:00:00.000Z',
      }),
    );

    expect(selectWizardDraft(store.getState())).toMatchObject({
      title: 'Mechanical Keyboard',
      dimensions: { width: 35, height: 4, depth: 12 },
    });
    expect(selectWizardDraft(store.getState()).variations).toHaveLength(1);
    expect(selectWizardLastSavedAt(store.getState())).toBe(
      '2026-01-10T10:00:00.000Z',
    );
  });

  it('restores saved draft and resets wizard back to initial state', () => {
    const store = makeStore();
    const restoredDraft = createValidWizardValues();

    store.dispatch(
      restoreWizardDraft({
        draft: restoredDraft,
        step: 3,
        savedAt: '2026-01-11T12:00:00.000Z',
      }),
    );

    expect(selectWizardStep(store.getState())).toBe(3);
    expect(selectWizardDraft(store.getState())).toEqual(restoredDraft);
    expect(selectWizardLastSavedAt(store.getState())).toBe(
      '2026-01-11T12:00:00.000Z',
    );

    store.dispatch(resetWizard());
    expect(selectWizardStep(store.getState())).toBe(1);
    expect(selectWizardDraft(store.getState())).toEqual(
      DEFAULT_PRODUCT_WIZARD_VALUES,
    );
    expect(selectWizardLastSavedAt(store.getState())).toBeNull();
  });
});
