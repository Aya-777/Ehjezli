import { cn } from '@/shared/utils/cn';

interface CarouselDotsProps {
  count: number;
  active: number;
  onSelect: (index: number) => void;
  className?: string;
}

export function CarouselDots({ count, active, onSelect, className }: CarouselDotsProps) {
  return (
    <div className={cn('flex items-center justify-center gap-1.5', className)}>
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`Slide ${i + 1}`}
          onClick={() => onSelect(i)}
          className={cn(
            'h-1.5 rounded-full transition-all',
            i === active ? 'w-5 bg-warning' : 'w-1.5 bg-white/50',
          )}
        />
      ))}
    </div>
  );
}
