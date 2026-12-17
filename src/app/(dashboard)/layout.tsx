import { Suspense, type ReactNode } from 'react';
import { Shell } from '@/components/layout/shell';
import StoreProvider from '@/providers/store-provider';
import Loading from './loading';

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <Suspense fallback={<Loading />}>
      <StoreProvider>
        <Shell>{children}</Shell>
      </StoreProvider>
    </Suspense>
  );
}
