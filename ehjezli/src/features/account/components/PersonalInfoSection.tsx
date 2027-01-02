import { Pencil, User } from 'lucide-react';
import { FormField, inputClass } from '@/shared/components/FormField';
import { FormSection } from '@/shared/components/FormSection';
import { cn } from '@/shared/utils/cn';
import type { EditProfileApi } from '../hooks/useEditProfile';

type Props = Pick<EditProfileApi, 't' | 'draft' | 'setField'>;

export function PersonalInfoSection({ t, draft, setField }: Props) {
  return (
    <FormSection icon={User} title={t.personal}>
      <FormField label={t.fullName}>
        <div className="relative">
          <input
            className={cn(inputClass, 'ps-9')}
            value={draft.fullName}
            placeholder={t.namePlaceholder}
            onChange={(e) => setField('fullName', e.target.value)}
          />
          <Pencil className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" />
        </div>
      </FormField>

      <FormField label={t.nickname} hint={t.nicknameHint}>
        <input
          className={inputClass}
          value={draft.nickname}
          onChange={(e) => setField('nickname', e.target.value)}
        />
      </FormField>

      <div className="grid grid-cols-2 gap-3">
        <FormField label={t.birthDate}>
          <input
            type="date"
            className={inputClass}
            value={draft.birthDate}
            onChange={(e) => setField('birthDate', e.target.value)}
          />
        </FormField>
        <FormField label={t.city}>
          <select
            className={inputClass}
            value={draft.city}
            onChange={(e) => setField('city', e.target.value)}
          >
            {Object.entries(t.cities).map(([value, label]) => (
              <option key={value} value={value} className="bg-surface">
                {label}
              </option>
            ))}
          </select>
        </FormField>
      </div>
    </FormSection>
  );
}
