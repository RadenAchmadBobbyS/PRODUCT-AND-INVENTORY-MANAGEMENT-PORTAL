import { screen, waitFor, within } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ProductWizardClient } from '@/features/product-wizard/components/product-wizard-client';
import { WIZARD_DRAFT_STORAGE_KEY } from '@/features/product-wizard/constants/wizard-steps';
import {
  readWizardDraftStorage,
  writeWizardDraftStorage,
} from '@/features/product-wizard/utils/draft-storage';
import { API_CONFIG, ROUTES } from '@/lib/constants/app';
import { createValidWizardValues } from '@/test/fixtures/product-wizard';
import { server } from '@/test/mocks/server';
import {
  addAndFillVariation,
  clickNextStep,
  fillBasicInfoStep,
  fillPricingStep,
  fillShippingStep,
  replaceInputValue,
} from '@/test/utils/product-wizard-helpers';
import { renderWithProviders } from '@/test/utils/render-with-providers';

const mockPush = vi.fn();

vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

const BASE_URL = API_CONFIG.baseUrl;

describe('ProductWizardClient integration', () => {
  beforeEach(() => {
    window.localStorage.clear();
    mockPush.mockReset();
  });

  it('completes all 4 steps and submits product payload to DummyJSON via MSW', async () => {
    let capturedBody: Record<string, unknown> | null = null;

    server.use(
      http.post(`${BASE_URL}/products/add`, async ({ request }) => {
        capturedBody = (await request.json()) as Record<string, unknown>;
        return HttpResponse.json({
          id: 250,
          ...capturedBody,
        });
      }),
    );

    const { user } = renderWithProviders(<ProductWizardClient />, {
      withToaster: true,
    });

    const values = await fillBasicInfoStep(user);
    await clickNextStep(user);

    expect(
      screen.getByRole('heading', { name: /pricing, stock & sku variations/i }),
    ).toBeInTheDocument();

    await fillPricingStep(user);
    await addAndFillVariation(user, {
      color: 'Midnight Black',
      size: 'M',
      skuCode: 'SKU-BLK-1001',
      extraPrice: 15,
    });
    await clickNextStep(user);

    expect(
      screen.getByRole('heading', { name: /shipping & supplier details/i }),
    ).toBeInTheDocument();

    await fillShippingStep(user);
    await clickNextStep(user);

    expect(
      screen.getByRole('heading', { name: /review & submit product/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(values.title)).toBeInTheDocument();
    expect(screen.getByText('SKU-BLK-1001')).toBeInTheDocument();
    expect(screen.getByText('Standard Handling')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^submit product$/i }));

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith(ROUTES.products);
    });

    expect(capturedBody).toEqual({
      title: values.title,
      brand: values.brand,
      category: values.category,
      description: values.description,
      price: values.price,
      stock: values.stock,
      discountPercentage: values.discountPercentage,
      weight: values.weight,
      dimensions: values.dimensions,
      shippingInformation: 'Standard shipping',
      sku: 'SKU-BLK-1001',
    });

    expect(screen.getByText('Product created')).toBeInTheDocument();
    expect(window.localStorage.getItem(WIZARD_DRAFT_STORAGE_KEY)).toBeNull();
  });

  it('validates Step 1 fields and enforces unique/formatted SKUs in dynamic variations', async () => {
    const { user } = renderWithProviders(<ProductWizardClient />);

    await screen.findByRole('option', { name: 'Smartphones' });
    await clickNextStep(user);

    expect(screen.getByText('Product title is required')).toBeInTheDocument();
    expect(screen.getByText('Brand is required')).toBeInTheDocument();
    expect(screen.getByText('Category is required')).toBeInTheDocument();
    expect(screen.getByText('Description is required')).toBeInTheDocument();

    await fillBasicInfoStep(user);
    await clickNextStep(user);

    await fillPricingStep(user);
    await addAndFillVariation(user, { skuCode: 'BAD-SKU' }, 0);
    await clickNextStep(user);

    expect(
      screen.getByText(
        'SKU must follow format SKU-XXX-0000 (e.g. SKU-RED-1001)',
      ),
    ).toBeInTheDocument();

    const firstSkuInput = screen.getAllByLabelText(/^sku code$/i)[0];
    if (!firstSkuInput) {
      throw new Error('Expected first SKU input to exist');
    }
    await replaceInputValue(user, firstSkuInput, 'SKU-RED-1001');

    await addAndFillVariation(
      user,
      { color: 'Ocean Blue', size: 'L', skuCode: 'SKU-RED-1001' },
      1,
    );
    await clickNextStep(user);

    expect(
      screen.getAllByText(
        'Duplicate SKU code "SKU-RED-1001" within variations',
      ),
    ).toHaveLength(2);

    await user.click(
      screen.getByRole('button', { name: /remove variation 2/i }),
    );
    await clickNextStep(user);

    expect(
      screen.getByRole('heading', { name: /shipping & supplier details/i }),
    ).toBeInTheDocument();
  });

  it('enforces conditional fragile handling validation and submits fragile notes', async () => {
    let capturedBody: Record<string, unknown> | null = null;

    server.use(
      http.post(`${BASE_URL}/products/add`, async ({ request }) => {
        capturedBody = (await request.json()) as Record<string, unknown>;
        return HttpResponse.json({ id: 251, ...capturedBody });
      }),
    );

    const { user } = renderWithProviders(<ProductWizardClient />);

    await fillBasicInfoStep(user);
    await clickNextStep(user);

    await fillPricingStep(user);
    await clickNextStep(user);

    await fillShippingStep(user, {
      requiresFragileHandling: true,
      hazardousDisclaimer: false,
      specialShippingNotes: 'Short',
    });
    await clickNextStep(user);

    expect(
      screen.getByText(
        'You must acknowledge the hazardous material disclaimer',
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Special shipping notes must be at least 10 characters'),
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole('checkbox', {
        name: /hazardous material disclaimer/i,
      }),
    );
    await replaceInputValue(
      user,
      screen.getByLabelText(/special shipping notes/i),
      'Double-boxed with foam cushioning.',
    );
    await clickNextStep(user);

    expect(screen.getByText('Fragile Handling Required')).toBeInTheDocument();
    expect(screen.getByText('Acknowledged')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^submit product$/i }));

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith(ROUTES.products);
    });

    expect(capturedBody).toMatchObject({
      shippingInformation:
        'Fragile handling required: Double-boxed with foam cushioning.',
    });
  });

  it('allows navigating back via Review Edit buttons without losing data', async () => {
    const { user } = renderWithProviders(<ProductWizardClient />);

    await fillBasicInfoStep(user, { title: 'Studio Monitor Alpha' });
    await clickNextStep(user);

    await fillPricingStep(user, { price: 450, stock: 12 });
    await clickNextStep(user);

    await fillShippingStep(user);
    await clickNextStep(user);

    await user.click(
      screen.getByRole('button', { name: /edit step 1: basic information/i }),
    );

    const titleInput = screen.getByLabelText(/product title/i);
    expect(titleInput).toHaveValue('Studio Monitor Alpha');

    await replaceInputValue(user, titleInput, 'Studio Monitor Pro');
    await clickNextStep(user);

    expect(screen.getByLabelText(/base price/i)).toHaveValue(450);
    await clickNextStep(user);

    expect(screen.getByLabelText(/weight \(kg\)/i)).toHaveValue(0.45);
    await clickNextStep(user);

    expect(screen.getByText('Studio Monitor Pro')).toBeInTheDocument();
  });

  it('resumes a saved product draft from localStorage', async () => {
    const savedDraft = createValidWizardValues({
      title: 'Saved Mechanical Keyboard',
      weight: 1.4,
    });

    writeWizardDraftStorage({
      draft: savedDraft,
      step: 3,
      savedAt: '2026-01-15T10:30:00.000Z',
    });

    const { user } = renderWithProviders(<ProductWizardClient />);

    const banner = await screen.findByRole('region', {
      name: /saved product draft prompt/i,
    });
    expect(
      within(banner).getByText('Resume saved product draft?'),
    ).toBeInTheDocument();
    expect(within(banner).getByText('Step 3 of 4')).toBeInTheDocument();

    await user.click(
      within(banner).getByRole('button', { name: /resume draft/i }),
    );

    expect(
      screen.getByRole('heading', { name: /shipping & supplier details/i }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/weight \(kg\)/i)).toHaveValue(1.4);
  });

  it('discards a saved product draft and resets back to Step 1', async () => {
    writeWizardDraftStorage({
      draft: createValidWizardValues({ title: 'Outdated Draft' }),
      step: 2,
      savedAt: '2026-01-15T10:31:00.000Z',
    });

    const { user } = renderWithProviders(<ProductWizardClient />);

    const banner = await screen.findByRole('region', {
      name: /saved product draft prompt/i,
    });
    await user.click(within(banner).getByRole('button', { name: /discard/i }));

    expect(readWizardDraftStorage()).toBeNull();
    expect(
      screen.getByRole('heading', { name: /basic product information/i }),
    ).toBeInTheDocument();
  });

  it('recovers from categories fetch failure and submit failure with retry', async () => {
    let categoryAttempt = 0;
    let submitAttempt = 0;

    server.use(
      http.get(`${BASE_URL}/products/categories`, () => {
        categoryAttempt += 1;
        if (categoryAttempt === 1) {
          return HttpResponse.json(
            { message: 'Service unavailable' },
            { status: 500 },
          );
        }

        return HttpResponse.json([
          {
            slug: 'smartphones',
            name: 'Smartphones',
            url: `${BASE_URL}/products/category/smartphones`,
          },
        ]);
      }),
      http.post(`${BASE_URL}/products/add`, async ({ request }) => {
        submitAttempt += 1;
        if (submitAttempt === 1) {
          return HttpResponse.json(
            { message: 'Upstream write timeout' },
            { status: 500 },
          );
        }

        const body = (await request.json()) as Record<string, unknown>;
        return HttpResponse.json({ id: 300, ...body });
      }),
    );

    const { user } = renderWithProviders(<ProductWizardClient />, {
      withToaster: true,
    });

    expect(
      await screen.findByText('Failed to load categories from API.'),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^retry$/i }));
    await fillBasicInfoStep(user);
    await clickNextStep(user);

    await fillPricingStep(user);
    await clickNextStep(user);

    await fillShippingStep(user);
    await clickNextStep(user);

    await user.click(screen.getByRole('button', { name: /^submit product$/i }));

    const retrySubmitButton = await screen.findByRole('button', {
      name: /retry submit/i,
    });
    expect(retrySubmitButton).toBeInTheDocument();
    expect(
      screen.getAllByText('Upstream write timeout').length,
    ).toBeGreaterThan(0);
    expect(mockPush).not.toHaveBeenCalled();

    await user.click(retrySubmitButton);

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith(ROUTES.products);
    });
    expect(screen.getByText('Product created')).toBeInTheDocument();
  });
});
