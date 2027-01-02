import { Phone } from 'lucide-react';
import { FormField, inputClass } from '@/shared/components/FormField';
import { FormSection } from '@/shared/components/FormSection';
import type { EditProfileApi } from '../hooks/useEditProfile';

type Props = Pick<EditProfileApi, 't' | 'draft' | 'setField'>;

export function ContactSection({ t, draft, setField }: Props) {
  return (
    <FormSection icon={Phone} title={t.contact}>
      <FormField label={t.phone}>
        <div className="flex items-center gap-2 rounded-xl border border-border bg-background/60 px-3 py-3">
          <span className="bodyRegular flex-1 text-start" dir="ltr">
            {draft.phone}
          </span>
          <span className="captionBold rounded-full bg-green-500/10 px-2 py-0.5 text-green-600">
            {t.verified}
          </span>
          <button type="button" className="smallMedium text-primary">
            {t.change}
          </button>
        </div>
      </FormField>

      <FormField label={t.email} hint={t.emailHint}>
        <input
          type="email"
          dir="ltr"
          className={inputClass}
          value={draft.email}
          onChange={(e) => setField('email', e.target.value)}
        />
      </FormField>
    </FormSection>
  );
}
