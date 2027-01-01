import { cn } from '@/shared/utils/cn';

export interface TabItem<T extends string> {
  id: T;
  label: string;
}

interface SegmentedTabsProps<T extends string> {
  items: TabItem<T>[];
  activeId: T;
  onChange: (id: T) => void;
  className?: string;
}

export function SegmentedTabs<T extends string>({
  items,
  activeId,
  onChange,
  className,
}: SegmentedTabsProps<T>) {
  return (
    <div
      role="tablist"
      style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
      className={cn('grid gap-1 rounded-full border border-border bg-surface p-1', className)}
    >
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          role="tab"
          aria-selected={item.id === activeId}
          onClick={() => onChange(item.id)}
          className={cn(
            'smallSemiBold rounded-full py-2 transition-colors',
            item.id === activeId ? 'bg-primary text-white' : 'text-text-secondary hover:text-text-primary',
          )}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
