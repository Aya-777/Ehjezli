import { useState } from 'react';
import { CalendarDays, Clock, Search, Users } from 'lucide-react';
import { Button } from '@/shared/components/Button';
import { SelectField, type SelectOption } from '@/shared/components/SelectField';
import { DEFAULT_GUESTS, GUEST_OPTIONS, TIME_OPTIONS } from '../constants';
import type { BookingSearchValues } from '../types/home.types';

interface BookingSearchCardProps {
  labels: {
    date: string;
    guests: string;
    time: string;
    submit: string;
  };
  dateOptions: SelectOption[];
  formatGuests: (count: number) => string;
  formatTime: (time: string) => string;
  onSubmit: (values: BookingSearchValues) => void;
}

export function BookingSearchCard({
  labels,
  dateOptions,
  formatGuests,
  formatTime,
  onSubmit,
}: BookingSearchCardProps) {
  const [date, setDate] = useState(dateOptions[0]?.value ?? '');
  const [guests, setGuests] = useState(DEFAULT_GUESTS);
  const [time, setTime] = useState(TIME_OPTIONS[0]);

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
          options={GUEST_OPTIONS.map((n) => ({ value: String(n), label: formatGuests(n) }))}
        />
        <SelectField
          icon={Clock}
          label={labels.time}
          value={time}
          onChange={setTime}
          options={TIME_OPTIONS.map((t) => ({ value: t, label: formatTime(t) }))}
        />
      </div>

      <Button fullWidth className="mt-4" onClick={() => onSubmit({ date, guests, time })}>
        <Search className="h-4 w-4" />
        {labels.submit}
      </Button>
    </section>
  );
}
