import type { ReactNode } from 'react';

interface ReviewFieldProps {
  label: string;
  value: ReactNode;
  fullWidth?: boolean;
}

export function ReviewField({
  label,
  value,
  fullWidth = false,
}: ReviewFieldProps) {
  return (
    <div className={fullWidth ? 'sm:col-span-2' : undefined}>
      <dt className='text-xs font-medium text-slate-500'>{label}</dt>
      <dd className='mt-1 text-sm text-slate-900'>{value}</dd>
    </div>
  );
}
