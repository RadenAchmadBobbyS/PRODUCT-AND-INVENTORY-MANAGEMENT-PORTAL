import { screen } from '@testing-library/react';
import type { UserEvent } from '@testing-library/user-event';
import type {
  CreateProductFormValues,
  ProductVariation,
} from '@/features/product-wizard/types/product-form';
import {
  createValidVariation,
  createValidWizardValues,
} from '@/test/fixtures/product-wizard';

function getElementAt<T extends HTMLElement>(
  elements: readonly T[],
  index: number,
  label: string,
): T {
  const element = elements[index];
  if (!element) {
    throw new Error(`Missing "${label}" element at index ${index}`);
  }
  return element;
}

export async function replaceInputValue(
  user: UserEvent,
  element: HTMLElement,
  value: string | number,
): Promise<void> {
  await user.clear(element);
  await user.type(element, String(value));
}

export async function clickNextStep(user: UserEvent): Promise<void> {
  await user.click(screen.getByRole('button', { name: /next step/i }));
}

export async function fillBasicInfoStep(
  user: UserEvent,
  overrides: Partial<CreateProductFormValues> = {},
): Promise<CreateProductFormValues> {
  const values = createValidWizardValues(overrides);

  await screen.findByRole('option', { name: 'Smartphones' });

  await replaceInputValue(
    user,
    screen.getByLabelText(/product title/i),
    values.title,
  );
  await replaceInputValue(
    user,
    screen.getByLabelText(/^brand$/i),
    values.brand,
  );
  await user.selectOptions(
    screen.getByLabelText(/^category$/i),
    values.category,
  );
  await replaceInputValue(
    user,
    screen.getByLabelText(/^description$/i),
    values.description,
  );

  return values;
}

export async function fillPricingStep(
  user: UserEvent,
  overrides: Partial<
    Pick<CreateProductFormValues, 'price' | 'stock' | 'discountPercentage'>
  > = {},
): Promise<void> {
  const defaults = createValidWizardValues(overrides);

  await replaceInputValue(
    user,
    screen.getByLabelText(/base price/i),
    defaults.price,
  );
  await replaceInputValue(
    user,
    screen.getByLabelText(/stock quantity/i),
    defaults.stock,
  );

  const discountInput = screen.getByLabelText(/discount/i);
  await user.clear(discountInput);
  if (defaults.discountPercentage !== undefined) {
    await user.type(discountInput, String(defaults.discountPercentage));
  }
}

export async function addAndFillVariation(
  user: UserEvent,
  overrides: Partial<ProductVariation> = {},
  rowIndex = 0,
): Promise<ProductVariation> {
  const variation = createValidVariation(overrides);

  await user.click(screen.getByRole('button', { name: /^add variation$/i }));

  const colorInput = getElementAt(
    screen.getAllByLabelText(/^color$/i),
    rowIndex,
    'Color',
  );
  const sizeInput = getElementAt(
    screen.getAllByLabelText(/^size$/i),
    rowIndex,
    'Size',
  );
  const skuInput = getElementAt(
    screen.getAllByLabelText(/^sku code$/i),
    rowIndex,
    'SKU Code',
  );
  const extraPriceInput = getElementAt(
    screen.getAllByLabelText(/extra price/i),
    rowIndex,
    'Extra Price (USD)',
  );

  await replaceInputValue(user, colorInput, variation.color);
  await replaceInputValue(user, sizeInput, variation.size);
  await replaceInputValue(user, skuInput, variation.skuCode);
  await replaceInputValue(user, extraPriceInput, variation.extraPrice);

  return variation;
}

export async function fillShippingStep(
  user: UserEvent,
  overrides: Partial<
    Pick<
      CreateProductFormValues,
      | 'weight'
      | 'dimensions'
      | 'requiresFragileHandling'
      | 'hazardousDisclaimer'
      | 'specialShippingNotes'
    >
  > = {},
): Promise<void> {
  const defaults = createValidWizardValues(overrides);

  await replaceInputValue(
    user,
    screen.getByLabelText(/weight \(kg\)/i),
    defaults.weight,
  );
  await replaceInputValue(
    user,
    screen.getByLabelText(/width \(cm\)/i),
    defaults.dimensions.width,
  );
  await replaceInputValue(
    user,
    screen.getByLabelText(/height \(cm\)/i),
    defaults.dimensions.height,
  );
  await replaceInputValue(
    user,
    screen.getByLabelText(/depth \(cm\)/i),
    defaults.dimensions.depth,
  );

  if (defaults.requiresFragileHandling) {
    await user.click(
      screen.getByRole('checkbox', {
        name: /requires special fragile handling/i,
      }),
    );

    if (defaults.hazardousDisclaimer) {
      await user.click(
        screen.getByRole('checkbox', {
          name: /hazardous material disclaimer/i,
        }),
      );
    }

    if (defaults.specialShippingNotes) {
      await replaceInputValue(
        user,
        screen.getByLabelText(/special shipping notes/i),
        defaults.specialShippingNotes,
      );
    }
  }
}
