import type { ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  size?: 'md' | 'lg';
  className?: string;
}

export function SectionHeader({ title, subtitle, action, size = 'md', className }: SectionHeaderProps) {
  return (
    <div className={cn('flex items-center justify-between gap-3 px-4', className)}>
      <div>
        <h3 className={cn(size === 'lg' ? 'h2SemiBold' : 'h3SemiBold', 'text-text-primary')}>{title}</h3>
        {subtitle && <p className="smallRegular text-text-secondary">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
