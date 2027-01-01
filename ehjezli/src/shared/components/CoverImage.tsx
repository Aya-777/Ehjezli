import type { ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';

interface CoverImageProps {
  imageUrl?: string;
  /** Must set a height, e.g. `h-44`. */
  className?: string;
  /** Overlay content (badges, titles...). */
  children?: ReactNode;
}

/** Image with a branded gradient placeholder while no image is available. */
export function CoverImage({ imageUrl, className, children }: CoverImageProps) {
  return (
    <div
      className={cn(
        'relative bg-linear-to-br from-primary/80 via-secondary/60 to-background',
        className,
      )}
    >
      {imageUrl && <img src={imageUrl} alt="" className="h-full w-full object-cover" />}
      {children}
    </div>
  );
}
