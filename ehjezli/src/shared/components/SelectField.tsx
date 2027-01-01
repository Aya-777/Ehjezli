import { ChevronDown, type LucideIcon } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectFieldProps {
  icon: LucideIcon;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
}

export function SelectField({ icon: Icon, label, value, onChange, options }: SelectFieldProps) {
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
