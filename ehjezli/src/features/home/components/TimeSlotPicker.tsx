import { cn } from '@/shared/utils/cn';

interface TimeSlotPickerProps {
  title: string;
  slots: string[];
  selected: string;
  formatTime: (time: string) => string;
  onSelect: (slot: string) => void;
}

export function TimeSlotPicker({ title, slots, selected, formatTime, onSelect }: TimeSlotPickerProps) {
  return (
    <>
      <p className="smallMedium mt-4 text-text-secondary">{title}</p>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {slots.map((slot) => (
          <button
            key={slot}
            type="button"
            onClick={() => onSelect(slot)}
            className={cn(
              'bodyMedium rounded-lg border py-2 transition-colors',
              slot === selected
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-border text-text-primary hover:border-primary/40',
            )}
          >
            {formatTime(slot)}
          </button>
        ))}
      </div>
    </>
  );
}
