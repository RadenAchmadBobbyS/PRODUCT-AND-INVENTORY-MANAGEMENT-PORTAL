'use client';

import { useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { MobileNavigation } from '@/components/layout/mobile-navigation';
import { Header } from './header';
import { getHeaderTitle } from './navigation';
import { Sidebar } from './sidebar';
import { Toaster } from './toaster';

interface ShellProps {
  children: ReactNode;
}

export function Shell({ children }: ShellProps) {
  const [isMobileNavigationOpen, setMobileNavigationOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className='min-h-screen bg-slate-50'>
      <div className='fixed inset-y-0 left-0 z-40 hidden w-64 md:block'>
        <Sidebar />
      </div>

      <div className='min-h-screen md:pl-64'>
        <Header
          title={getHeaderTitle(pathname)}
          onMenuClick={() => setMobileNavigationOpen(true)}
        />

        <main className='mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8'>
          {children}
        </main>
      </div>

      <MobileNavigation
        open={isMobileNavigationOpen}
        onClose={() => setMobileNavigationOpen(false)}
      />

      <Toaster />
    </div>
  );
}
