'use client';

import { Drawer } from '@/components/ui/drawer';
import { Sidebar } from './sidebar';

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNavigation({ open, onClose }: MobileNavigationProps) {
  return (
    <Drawer
      open={open}
      onClose={onClose}
      title='Navigation'
      description='Navigate through your workspace.'
      side='left'
    >
      <div className='h-full'>
        <Sidebar onNavigate={onClose} />
      </div>
    </Drawer>
  );
}
