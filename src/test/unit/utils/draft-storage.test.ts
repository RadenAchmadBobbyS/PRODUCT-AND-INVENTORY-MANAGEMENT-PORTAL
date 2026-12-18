import { beforeEach, describe, expect, it } from 'vitest';
import {
  DEFAULT_PRODUCT_WIZARD_VALUES,
  WIZARD_DRAFT_STORAGE_KEY,
} from '@/features/product-wizard/constants/wizard-steps';
import {
  clearWizardDraftStorage,
  hasMeaningfulDraft,
  normalizeWizardDraft,
  readWizardDraftStorage,
  writeWizardDraftStorage,
} from '@/features/product-wizard/utils/draft-storage';
import { createValidWizardValues } from '@/test/fixtures/product-wizard';

describe('draft-storage', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('normalizes malformed draft payloads safely to defaults', () => {
    expect(normalizeWizardDraft(null)).toEqual(DEFAULT_PRODUCT_WIZARD_VALUES);

    const normalized = normalizeWizardDraft({
      title: 123,
      price: Number.NaN,
      discountPercentage: 'invalid',
      dimensions: { width: 12, height: 'bad' },
      requiresFragileHandling: 1,
      variations: [
        null,
        { color: 'Red', size: 'L', skuCode: 'SKU-RED-1001', extraPrice: 'bad' },
      ],
    });

    expect(normalized).toEqual({
      ...DEFAULT_PRODUCT_WIZARD_VALUES,
      dimensions: { width: 12, height: 0, depth: 0 },
      requiresFragileHandling: true,
      variations: [
        { color: 'Red', size: 'L', skuCode: 'SKU-RED-1001', extraPrice: 0 },
      ],
    });
  });

  it('detects meaningful drafts across text, positive numbers, booleans, and variations', () => {
    expect(hasMeaningfulDraft(DEFAULT_PRODUCT_WIZARD_VALUES)).toBe(false);
    expect(
      hasMeaningfulDraft({ ...DEFAULT_PRODUCT_WIZARD_VALUES, title: 'Phone' }),
    ).toBe(true);
    expect(
      hasMeaningfulDraft({ ...DEFAULT_PRODUCT_WIZARD_VALUES, price: 10 }),
    ).toBe(true);
    expect(
      hasMeaningfulDraft({
        ...DEFAULT_PRODUCT_WIZARD_VALUES,
        discountPercentage: 0,
      }),
    ).toBe(true);
  });

  it('writes, reads, normalizes invalid step, and clears draft storage', () => {
    const emptyPayload = {
      draft: DEFAULT_PRODUCT_WIZARD_VALUES,
      step: 1 as const,
      savedAt: '2026-01-01T00:00:00.000Z',
    };
    writeWizardDraftStorage(emptyPayload);
    expect(window.localStorage.getItem(WIZARD_DRAFT_STORAGE_KEY)).toBeNull();

    const validDraft = createValidWizardValues();
    writeWizardDraftStorage({
      draft: validDraft,
      step: 3,
      savedAt: '2026-01-01T00:00:00.000Z',
    });

    expect(readWizardDraftStorage()).toEqual({
      draft: validDraft,
      step: 3,
      savedAt: '2026-01-01T00:00:00.000Z',
    });

    window.localStorage.setItem(
      WIZARD_DRAFT_STORAGE_KEY,
      JSON.stringify({ draft: { title: 'Saved' }, step: 99, savedAt: '' }),
    );
    const recovered = readWizardDraftStorage();
    expect(recovered?.step).toBe(1);
    expect(recovered?.savedAt).toBeTruthy();

    clearWizardDraftStorage();
    expect(readWizardDraftStorage()).toBeNull();
  });
});
