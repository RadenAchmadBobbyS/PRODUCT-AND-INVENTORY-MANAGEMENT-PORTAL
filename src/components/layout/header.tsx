import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  title: string;
  onMenuClick: () => void;
}

export function Header({ title, onMenuClick }: HeaderProps) {
  return (
    <header className='sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8'>
      <div className='flex min-w-0 items-center gap-3'>
        <Button
          variant='ghost'
          size='icon'
          className='md:hidden'
          onClick={onMenuClick}
          aria-label='Open navigation menu'
        >
          <Menu size={21} />
        </Button>

        <div className='min-w-0'>
          <p className='hidden text-[11px] font-medium uppercase tracking-wider text-slate-400 sm:block'>
            Workspace / Management
          </p>

          <h1 className='truncate text-base font-semibold text-slate-900 sm:mt-0.5 sm:text-lg'>
            {title}
          </h1>
        </div>
      </div>

      <div className='flex items-center gap-3'>
        <div className='hidden text-right sm:block'>
          <p className='text-sm font-semibold text-slate-800'>Administrator</p>
          <p className='text-[11px] text-slate-500'>Workspace Account</p>
        </div>

        <div
          aria-label='Administrator avatar'
          className='flex size-9 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white'
        >
          AD
        </div>
      </div>
    </header>
  );
}
