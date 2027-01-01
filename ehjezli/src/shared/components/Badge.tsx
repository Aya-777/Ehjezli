import type { ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';

export type BadgeTone = 'primary' | 'warning' | 'success' | 'danger' | 'dark';

interface BadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
}

const tones: Record<BadgeTone, string> = {
  primary: 'bg-primary/50',
  warning: 'bg-warning/50',
  success: 'bg-green-600/50',
  danger: 'bg-red-600/50',
  dark: 'bg-black/50',
};

/** Small pill meant to sit on top of images. Position it via `className`. */
export function Badge({ tone = 'primary', children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'captionBold inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-white',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
