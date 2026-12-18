export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatCategoryName(category: string): string {
  return category.replace(/-/g, ' ');
}

export function formatProductMeta(brand?: string, sku?: string): string {
  const normalizedBrand = brand?.trim() || 'Unbranded';
  return sku?.trim() ? `${normalizedBrand} · ${sku.trim()}` : normalizedBrand;
}

export function getStockBadge(stock: number): {
  label: string;
  tone: 'success' | 'warning' | 'danger';
} {
  if (stock <= 0) {
    return { label: 'Out of Stock', tone: 'danger' };
  }
  if (stock <= 10) {
    return { label: `Low (${stock})`, tone: 'warning' };
  }
  return { label: `In Stock (${stock})`, tone: 'success' };
}

export function formatSavedTimestamp(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return 'recently';
  }

  return parsed.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
