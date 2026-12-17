'use client';

import { useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { MobileNavigation } from '@/components/layout/mobile-navigation';
import { Sidebar } from './sidebar';
import { Header } from './header';

interface ShellProps {
  children: ReactNode;
}

export function Shell({ children }: ShellProps) {
  const [isMobileNavigationOpen, setMobileNavigationOpen] = useState(false);

  const pathname = usePathname();

  const pageTitle = pathname.startsWith('/products/new')
    ? 'Create Product'
    : 'Inventory';

  const closeMobileNavigation = () => {
    setMobileNavigationOpen(false);
  };

  return (
    <div className='min-h-screen bg-slate-50'>
      <div className='fixed inset-y-0 left-0 z-40 hidden w-64 md:block'>
        <Sidebar />
      </div>

      <div className='min-h-screen md:pl-64'>
        <Header
          title={pageTitle}
          onMenuClick={() => setMobileNavigationOpen(true)}
        />

        <main className='mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8'>
          {children}
        </main>
      </div>

      <MobileNavigation
        open={isMobileNavigationOpen}
        onClose={closeMobileNavigation}
      />
    </div>
  );
}
