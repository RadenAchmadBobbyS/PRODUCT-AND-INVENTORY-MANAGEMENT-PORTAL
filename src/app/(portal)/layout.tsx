import { ReactNode, Suspense } from 'react';
import StoreProvider from '@/providers/store-providers';
import Loading from './loading';

export default function PortalLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <main className="mx-auto max-w-7xl px-4 py-6">
        <Suspense fallback={<Loading />}>
          <StoreProvider>{children}</StoreProvider>
        </Suspense>
      </main>
    </div>
  );
}
