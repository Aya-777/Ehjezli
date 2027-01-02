import type { ReactNode } from 'react';

export const inputClass =
  'bodyRegular w-full rounded-xl border border-border bg-background/60 px-3 py-3 text-text-primary outline-none focus:border-primary';

interface FormFieldProps {
  label: string;
  hint?: string;
  children: ReactNode;
}

export function FormField({ label, hint, children }: FormFieldProps) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="smallMedium text-text-primary">{label}</span>
      {children}
      {hint && <span className="captionRegular text-text-secondary">{hint}</span>}
    </label>
  );
}
