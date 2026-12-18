import type { Path } from 'react-hook-form';
import type {
  CreateProductFormValues,
  ProductVariation,
} from '@/features/product-wizard/types/product-form';

export type WizardStep = 1 | 2 | 3 | 4;

export interface WizardStepMeta {
  step: WizardStep;
  title: string;
  description: string;
}

export const WIZARD_DRAFT_STORAGE_KEY = 'inventory_portal_product_wizard_draft';
export const DRAFT_AUTOSAVE_DEBOUNCE_MS = 300;

export const WIZARD_STEPS: readonly WizardStepMeta[] = [
  {
    step: 1,
    title: 'Basic Info',
    description: 'Title, brand & category',
  },
  {
    step: 2,
    title: 'Pricing & SKUs',
    description: 'Price, stock & variations',
  },
  {
    step: 3,
    title: 'Shipping',
    description: 'Weight, size & handling',
  },
  {
    step: 4,
    title: 'Review',
    description: 'Verify & submit product',
  },
];

export const WIZARD_STEP_FIELDS: Record<
  WizardStep,
  Path<CreateProductFormValues>[]
> = {
  1: ['title', 'brand', 'category', 'description'],
  2: ['price', 'stock', 'discountPercentage', 'variations'],
  3: [
    'weight',
    'dimensions.width',
    'dimensions.height',
    'dimensions.depth',
    'requiresFragileHandling',
    'hazardousDisclaimer',
    'specialShippingNotes',
  ],
  4: [],
};

export const DEFAULT_PRODUCT_VARIATION: ProductVariation = {
  color: '',
  size: '',
  skuCode: '',
  extraPrice: 0,
};

export const DEFAULT_PRODUCT_WIZARD_VALUES: CreateProductFormValues = {
  title: '',
  brand: '',
  category: '',
  description: '',
  price: 0,
  stock: 0,
  discountPercentage: undefined,
  weight: 0,
  dimensions: {
    width: 0,
    height: 0,
    depth: 0,
  },
  requiresFragileHandling: false,
  hazardousDisclaimer: false,
  specialShippingNotes: '',
  variations: [],
};
