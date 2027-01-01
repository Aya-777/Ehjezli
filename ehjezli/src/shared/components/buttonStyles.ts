import { cn } from '@/shared/utils/cn';

export type ButtonVariant = 'primary' | 'soft' | 'tonal';
export type ButtonSize = 'xs' | 'sm' | 'md';
export type ButtonShape = 'rounded' | 'pill';

export interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  fullWidth?: boolean;
}

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-white hover:bg-secondary',
  soft: 'bg-primary/10 text-primary hover:bg-primary/20',
  tonal: 'bg-primary/15 text-primary hover:bg-primary/25',
};

const sizes: Record<ButtonSize, string> = {
  xs: 'captionBold gap-1.5 px-4 py-1.5',
  sm: 'smallMedium gap-1.5 py-2.5',
  md: 'bodySemiBold gap-2 py-3',
};

const shapes: Record<ButtonShape, string> = {
  rounded: 'rounded-xl',
  pill: 'rounded-full',
};

/** Shared class builder so anchors and buttons can look identical. */
export function buttonStyles({
  variant = 'primary',
  size = 'md',
  shape = 'rounded',
  fullWidth = false,
}: ButtonStyleOptions = {}): string {
  return cn(
    'inline-flex items-center justify-center transition-colors',
    variants[variant],
    sizes[size],
    shapes[shape],
    fullWidth && 'w-full',
  );
}
