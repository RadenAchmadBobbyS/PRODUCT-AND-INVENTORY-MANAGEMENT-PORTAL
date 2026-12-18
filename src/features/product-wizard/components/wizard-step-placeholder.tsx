import { Layers } from 'lucide-react';
import { EmptyState } from '@/components/ui/empty-state';

interface WizardStepPlaceholderProps {
  title: string;
  description: string;
}

export function WizardStepPlaceholder({
  title,
  description,
}: WizardStepPlaceholderProps) {
  return (
    <EmptyState
      icon={<Layers size={26} strokeWidth={1.6} aria-hidden='true' />}
      title={title}
      description={description}
    />
  );
}
