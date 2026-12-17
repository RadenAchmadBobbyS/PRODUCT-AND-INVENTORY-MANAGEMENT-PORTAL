'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Package, Plus, Boxes } from 'lucide-react';
import { cn } from '@/lib/cn';

interface SidebarProps {
  onNavigate?: () => void;
}

const navigationItems = [
  {
    label: 'Inventory',
    href: '/products',
    icon: Package,
  },
  {
    label: 'Add Product',
    href: '/products/new',
    icon: Plus,
  },
];

export function Sidebar({ onNavigate }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className='flex h-full w-full flex-col bg-slate-950 text-white'>
      <div className='flex h-16 items-center gap-3 border-b border-white/10 px-5'>
        <div className='flex size-9 items-center justify-center rounded-xl bg-white text-slate-950'>
          <Boxes size={21} strokeWidth={2.2} />
        </div>

        <div className='min-w-0'>
          <p className='truncate text-sm font-semibold tracking-tight'>
            Inventory Portal
          </p>

          <p className='text-[11px] text-slate-400'>Management Workspace</p>
        </div>
      </div>

      <nav className='flex-1 space-y-7 overflow-y-auto px-3 py-6'>
        <div>
          <p className='mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500'>
            Workspace
          </p>

          <div className='space-y-1'>
            {navigationItems.map((item) => {
              const Icon = item.icon;

              const isActive =
                item.href === '/products'
                  ? pathname === '/products'
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5',
                    'text-sm font-medium transition-colors duration-200',
                    isActive
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-400 hover:bg-white/10 hover:text-white',
                  )}
                >
                  <Icon size={18} strokeWidth={1.8} />

                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

        <div>
          <p className='mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500'>
            System
          </p>

          <div className='rounded-xl border border-white/10 bg-white/5 p-3'>
            <div className='flex items-center gap-2'>
              <span className='size-2 rounded-full bg-emerald-400' />
              <span className='text-xs font-medium text-slate-200'>
                Demo Environment
              </span>
            </div>

            <p className='mt-2 text-[11px] leading-5 text-slate-500'>
              Connected to DummyJSON public API.
            </p>
          </div>
        </div>
      </nav>

      <div className='border-t border-white/10 px-5 py-4'>
        <p className='text-xs font-medium text-slate-300'>Product Management</p>
        <p className='mt-1 text-[11px] text-slate-500'>Inventory Portal v1.0</p>
      </div>
    </aside>
  );
}
