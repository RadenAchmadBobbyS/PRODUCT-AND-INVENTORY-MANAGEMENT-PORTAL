import type { DummyJsonProduct } from '@/features/products/types/product';

interface ProductDetailSpecsProps {
  product: DummyJsonProduct;
}

export function ProductDetailSpecs({ product }: ProductDetailSpecsProps) {
  const specs = [
    { label: 'SKU', value: product.sku || '—' },
    { label: 'Weight', value: `${product.weight} kg` },
    {
      label: 'Dimensions (W × H × D)',
      value: `${product.dimensions.width} × ${product.dimensions.height} × ${product.dimensions.depth} cm`,
    },
    { label: 'Shipping', value: product.shippingInformation || '—' },
    { label: 'Warranty', value: product.warrantyInformation || '—' },
    { label: 'Return Policy', value: product.returnPolicy || '—' },
  ];

  return (
    <dl className='grid grid-cols-1 gap-4 border-t border-slate-200 pt-5 sm:grid-cols-2'>
      {specs.map((spec) => (
        <div key={spec.label}>
          <dt className='text-xs font-medium text-slate-500'>{spec.label}</dt>
          <dd className='mt-1 text-sm text-slate-900'>{spec.value}</dd>
        </div>
      ))}
    </dl>
  );
}
