import { useState } from 'react';
import { CalendarDays, ChevronDown, Clock, Search, Users, type LucideIcon } from 'lucide-react';

export interface BookingSearchValues {
  date: string;
  guests: number;
  time: string;
}

interface BookingSearchCardProps {
  labels: {
    date: string;
    guests: string;
    time: string;
    submit: string;
  };
  dateOptions: { value: string; label: string }[];
  formatGuests: (count: number) => string;
  formatTime: (time: string) => string;
  timeOptions: string[];
  onSubmit: (values: BookingSearchValues) => void;
}

interface FieldProps {
  icon: LucideIcon;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}

function SelectField({ icon: Icon, label, value, onChange, options }: FieldProps) {
  return (
    <label className="relative flex items-center gap-3 rounded-xl border border-border bg-background/60 px-3 py-2">
      <Icon className="h-4 w-4 shrink-0 text-text-secondary" />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="captionRegular text-text-secondary">{label}</span>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="bodyMedium w-full cursor-pointer appearance-none bg-transparent text-text-primary outline-none"
        >
          {options.map((o) => (
            <option key={o.value} value={o.value} className="bg-surface">
              {o.label}
            </option>
          ))}
        </select>
      </span>
      <ChevronDown className="pointer-events-none h-4 w-4 shrink-0 text-text-secondary" />
    </label>
  );
}

export function BookingSearchCard({
  labels,
  dateOptions,
  formatGuests,
  formatTime,
  timeOptions,
  onSubmit,
}: BookingSearchCardProps) {
  const [date, setDate] = useState(dateOptions[0]?.value ?? '');
  const [guests, setGuests] = useState(2);
  const [time, setTime] = useState(timeOptions[0] ?? '');

  return (
    <section className="mx-4 mt-5 rounded-2xl border border-border bg-surface p-4 shadow-sm">
      <div className="flex flex-col gap-2.5">
        <SelectField
          icon={CalendarDays}
          label={labels.date}
          value={date}
          onChange={setDate}
          options={dateOptions}
        />
        <SelectField
          icon={Users}
          label={labels.guests}
          value={String(guests)}
          onChange={(v) => setGuests(Number(v))}
          options={[1, 2, 3, 4, 5, 6, 8, 10].map((n) => ({ value: String(n), label: formatGuests(n) }))}
        />
        <SelectField
          icon={Clock}
          label={labels.time}
          value={time}
          onChange={setTime}
          options={timeOptions.map((t) => ({ value: t, label: formatTime(t) }))}
        />
      </div>

      <button
        type="button"
        onClick={() => onSubmit({ date, guests, time })}
        className="bodySemiBold mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-white transition-colors hover:bg-secondary"
      >
        <Search className="h-4 w-4" />
        {labels.submit}
      </button>
    </section>
  );
}
