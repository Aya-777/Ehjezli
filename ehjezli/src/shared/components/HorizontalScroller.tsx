import type { ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';

interface HorizontalScrollerProps {
  children: ReactNode;
  className?: string;
}

/** Edge-padded horizontal list with the scrollbar hidden. */
export function HorizontalScroller({ children, className }: HorizontalScrollerProps) {
  return (
    <div className={cn('no-scrollbar flex gap-3 overflow-x-auto px-4 pb-1', className)}>{children}</div>
  );
}
