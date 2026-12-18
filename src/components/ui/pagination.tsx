import { ChevronLeft, ChevronRight } from 'lucide-react';
import { buildPaginationRange } from '@/lib/pagination';
import { Button } from './button';

interface PaginationProps {
  page: number;
  pageSize: number;
  total: number;
  itemLabel?: string;
  ariaLabel?: string;
  isFetching?: boolean;
  onPageChange: (page: number) => void;
}

export function Pagination({
  page,
  pageSize,
  total,
  itemLabel = 'items',
  ariaLabel = 'Pagination',
  isFetching = false,
  onPageChange,
}: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  if (total <= pageSize && page === 1) {
    return null;
  }

  const startItem = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const endItem = Math.min(page * pageSize, total);
  const paginationItems = buildPaginationRange(page, totalPages);

  return (
    <nav
      aria-label={ariaLabel}
      className='flex flex-col items-center justify-between gap-3 pt-1 sm:flex-row'
    >
      <p className='text-xs text-slate-500'>
        Showing <span className='font-medium text-slate-900'>{startItem}</span>–
        <span className='font-medium text-slate-900'>{endItem}</span> of{' '}
        <span className='font-medium text-slate-900'>{total}</span> {itemLabel}
      </p>

      <div className='flex flex-wrap items-center gap-1'>
        <Button
          variant='outline'
          size='sm'
          disabled={page <= 1 || isFetching}
          onClick={() => onPageChange(page - 1)}
          aria-label='Previous page'
        >
          <ChevronLeft size={14} />
          <span className='hidden sm:inline'>Prev</span>
        </Button>

        {paginationItems.map((item, index) =>
          item === 'ellipsis' ? (
            <span
              key={`ellipsis-${index}`}
              className='px-1.5 text-xs text-slate-400'
              aria-hidden='true'
            >
              ...
            </span>
          ) : (
            <Button
              key={`page-${item}`}
              variant={item === page ? 'primary' : 'ghost'}
              size='sm'
              disabled={isFetching}
              aria-current={item === page ? 'page' : undefined}
              onClick={() => onPageChange(item)}
              className='min-w-8'
            >
              {item}
            </Button>
          ),
        )}

        <Button
          variant='outline'
          size='sm'
          disabled={page >= totalPages || isFetching}
          onClick={() => onPageChange(page + 1)}
          aria-label='Next page'
        >
          <span className='hidden sm:inline'>Next</span>
          <ChevronRight size={14} />
        </Button>
      </div>
    </nav>
  );
}
