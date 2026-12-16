export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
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
