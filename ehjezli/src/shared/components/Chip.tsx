import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/shared/utils/cn';

interface ChipProps {
  active: boolean;
  onClick: () => void;
  icon?: LucideIcon;
  children: ReactNode;
}

export function Chip({ active, onClick, icon: Icon, children }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'smallMedium inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 transition-colors',
        active
          ? 'border-primary bg-primary text-white'
          : 'border-border bg-surface text-text-primary hover:border-primary/40',
      )}
    >
      {Icon && <Icon className="h-3.5 w-3.5" />}
      {children}
    </button>
  );
}
