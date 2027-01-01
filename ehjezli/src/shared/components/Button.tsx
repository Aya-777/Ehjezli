import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/shared/utils/cn';
import { buttonStyles, type ButtonStyleOptions } from './buttonStyles';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, ButtonStyleOptions {}

export function Button({
  variant,
  size,
  shape,
  fullWidth,
  className,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonStyles({ variant, size, shape, fullWidth }), className)}
      {...rest}
    />
  );
}
