import { screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ProductsPageClient } from '@/features/products/components/products-page-client';
import { renderWithProviders } from '@/test/utils/render-with-providers';

const mockReplace = vi.fn();
let currentSearchParams = new URLSearchParams();

vi.mock('next/navigation', () => ({
  useRouter: () => ({
    replace: mockReplace,
  }),
  usePathname: () => '/products',
  useSearchParams: () => currentSearchParams,
}));

describe('ProductsPageClient integration', () => {
  beforeEach(() => {
    currentSearchParams = new URLSearchParams();
    mockReplace.mockReset();
    mockReplace.mockImplementation((nextUrl: string) => {
      const query = nextUrl.split('?')[1] ?? '';
      currentSearchParams = new URLSearchParams(query);
    });
  });

  it('renders products from MSW, toggles table/card view, and syncs sort to URL', async () => {
    const { user } = renderWithProviders(<ProductsPageClient />);

    expect(await screen.findByText('iPhone 15')).toBeInTheDocument();

    await user.selectOptions(
      screen.getByLabelText('Sort products'),
      'price_desc',
    );
    expect(mockReplace).toHaveBeenCalledWith('/products?sort=price_desc', {
      scroll: false,
    });

    await user.click(screen.getByRole('button', { name: /cards/i }));
    expect(screen.getByRole('button', { name: /cards/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('optimistically updates product, rolls back on failure, and succeeds on toast Retry', async () => {
    const randomSpy = vi.spyOn(Math, 'random').mockReturnValue(0.05);

    const { user } = renderWithProviders(<ProductsPageClient />, {
      withToaster: true,
    });

    expect(await screen.findByText('iPhone 15')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /edit iphone 15/i }));

    const priceInput = screen.getByLabelText('Price (USD)');
    await user.clear(priceInput);
    await user.type(priceInput, '1299');
    await user.click(screen.getByRole('button', { name: /save changes/i }));

    expect(
      await screen.findByText('Failed to update product'),
    ).toBeInTheDocument();
    expect(screen.getByText('$999.00')).toBeInTheDocument();
    expect(screen.getByText('Restored')).toBeInTheDocument();

    randomSpy.mockReturnValue(0.95);
    await user.click(screen.getByRole('button', { name: /^retry$/i }));

    await waitFor(() => {
      expect(screen.getByText('Product updated')).toBeInTheDocument();
    });
    expect(screen.getByText('$1,299.00')).toBeInTheDocument();
  });
});
