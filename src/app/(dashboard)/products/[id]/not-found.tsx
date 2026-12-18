import Link from 'next/link';
import { PackageX } from 'lucide-react';
import { ROUTES } from '@/lib/constants/app';

export default function ProductNotFoundPage() {
  return (
    <section className='mx-auto flex max-w-md flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-center'>
      <div className='flex size-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500'>
        <PackageX size={24} aria-hidden='true' />
      </div>

      <h2 className='mt-4 text-lg font-semibold text-slate-900'>
        Product Not Found
      </h2>

      <p className='mt-1.5 text-sm leading-6 text-slate-500'>
        The product you are looking for does not exist or has been removed.
      </p>

      <Link
        href={ROUTES.products}
        className='mt-5 inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800'
      >
        Back to Inventory
      </Link>
    </section>
  );
}
