import {
  DEFAULT_PRODUCT_WIZARD_VALUES,
  WIZARD_DRAFT_STORAGE_KEY,
  type WizardStep,
} from '@/features/product-wizard/constants/wizard-steps';
import type {
  CreateProductFormValues,
  ProductVariation,
} from '@/features/product-wizard/types/product-form';
import { readStorage, removeStorage, writeStorage } from '@/lib/storage';

export interface StoredWizardDraft {
  draft: CreateProductFormValues;
  step: WizardStep;
  savedAt: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function toWizardStep(value: unknown): WizardStep {
  return value === 1 || value === 2 || value === 3 || value === 4 ? value : 1;
}

function toStringOrEmpty(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

function toNumberOrDefault(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function toOptionalNumber(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value)
    ? value
    : undefined;
}

function normalizeVariations(value: unknown): ProductVariation[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter(isRecord).map((item) => ({
    color: toStringOrEmpty(item.color),
    size: toStringOrEmpty(item.size),
    skuCode: toStringOrEmpty(item.skuCode),
    extraPrice: toNumberOrDefault(item.extraPrice, 0),
  }));
}

export function normalizeWizardDraft(raw: unknown): CreateProductFormValues {
  if (!isRecord(raw)) {
    return DEFAULT_PRODUCT_WIZARD_VALUES;
  }

  const rawDimensions = isRecord(raw.dimensions) ? raw.dimensions : {};

  return {
    title: toStringOrEmpty(raw.title),
    brand: toStringOrEmpty(raw.brand),
    category: toStringOrEmpty(raw.category),
    description: toStringOrEmpty(raw.description),
    price: toNumberOrDefault(raw.price, 0),
    stock: toNumberOrDefault(raw.stock, 0),
    discountPercentage: toOptionalNumber(raw.discountPercentage),
    weight: toNumberOrDefault(raw.weight, 0),
    dimensions: {
      width: toNumberOrDefault(rawDimensions.width, 0),
      height: toNumberOrDefault(rawDimensions.height, 0),
      depth: toNumberOrDefault(rawDimensions.depth, 0),
    },
    requiresFragileHandling: Boolean(raw.requiresFragileHandling),
    hazardousDisclaimer: Boolean(raw.hazardousDisclaimer),
    specialShippingNotes: toStringOrEmpty(raw.specialShippingNotes),
    variations: normalizeVariations(raw.variations),
  };
}

export function hasMeaningfulDraft(draft: CreateProductFormValues): boolean {
  const textFields = [
    draft.title,
    draft.brand,
    draft.category,
    draft.description,
    draft.specialShippingNotes,
  ];
  if (textFields.some((value) => Boolean(value?.trim()))) {
    return true;
  }

  const positiveNumbers = [
    draft.price,
    draft.stock,
    draft.weight,
    draft.dimensions.width,
    draft.dimensions.height,
    draft.dimensions.depth,
  ];
  if (positiveNumbers.some((value) => value > 0)) {
    return true;
  }

  return (
    draft.discountPercentage !== undefined ||
    draft.requiresFragileHandling ||
    Boolean(draft.hazardousDisclaimer) ||
    draft.variations.length > 0
  );
}

export function readWizardDraftStorage(): StoredWizardDraft | null {
  const stored = readStorage<unknown>(WIZARD_DRAFT_STORAGE_KEY);
  if (!isRecord(stored) || !isRecord(stored.draft)) {
    return null;
  }

  const draft = normalizeWizardDraft(stored.draft);
  if (!hasMeaningfulDraft(draft)) {
    return null;
  }

  return {
    draft,
    step: toWizardStep(stored.step),
    savedAt:
      typeof stored.savedAt === 'string' && stored.savedAt
        ? stored.savedAt
        : new Date().toISOString(),
  };
}

export function writeWizardDraftStorage(payload: StoredWizardDraft): void {
  if (!hasMeaningfulDraft(payload.draft)) {
    removeStorage(WIZARD_DRAFT_STORAGE_KEY);
    return;
  }

  writeStorage<StoredWizardDraft>(WIZARD_DRAFT_STORAGE_KEY, payload);
}

export function clearWizardDraftStorage(): void {
  removeStorage(WIZARD_DRAFT_STORAGE_KEY);
}
