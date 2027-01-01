import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/shared/utils/cn';

type IconButtonTone = 'onPrimary' | 'glass' | 'plain';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  'aria-label': string;
  tone?: IconButtonTone;
}

const tones: Record<IconButtonTone, string> = {
  onPrimary: 'relative h-9 w-9 bg-white/15 text-white hover:bg-white/25',
  glass: 'h-8 w-8 bg-white/80 text-text-primary backdrop-blur-xs',
  plain: 'h-9 w-9 text-text-primary hover:bg-background',
};

export function IconButton({ tone = 'plain', className, type = 'button', ...rest }: IconButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center rounded-full transition-colors',
        tones[tone],
        className,
      )}
      {...rest}
    />
  );
}
