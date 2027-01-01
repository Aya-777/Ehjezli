import type { SelectOption } from '@/shared/components/SelectField';
import { DATE_OPTIONS_COUNT } from '../constants';

/** Next N days as select options; today is prefixed with `todayLabel`. */
export function buildDateOptions(locale: string, todayLabel: string): SelectOption[] {
  return Array.from({ length: DATE_OPTIONS_COUNT }).map((_, offset) => {
    const date = new Date();
    date.setDate(date.getDate() + offset);
    const label = date.toLocaleDateString(locale, { day: 'numeric', month: 'long' });

    return {
      value: date.toISOString().slice(0, 10),
      label: offset === 0 ? `${todayLabel} • ${label}` : label,
    };
  });
}
