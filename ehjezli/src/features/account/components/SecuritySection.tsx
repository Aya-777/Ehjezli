import { Lock } from 'lucide-react';
import { FormSection } from '@/shared/components/FormSection';
import { ToggleSwitch } from '@/shared/components/ToggleSwitch';
import type { EditProfileApi } from '../hooks/useEditProfile';

type Props = Pick<EditProfileApi, 't' | 'draft' | 'setField'>;

export function SecuritySection({ t, draft, setField }: Props) {
  return (
    <FormSection icon={Lock} title={t.security}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="bodyMedium text-text-primary">{t.password}</p>
          <p className="captionRegular text-text-secondary">{t.passwordHint}</p>
        </div>
        <button type="button" className="smallMedium text-primary">
          {t.update}
        </button>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
        <div>
          <p className="bodyMedium text-text-primary">{t.sms}</p>
          <p className="captionRegular text-text-secondary">{t.smsHint}</p>
        </div>
        <ToggleSwitch
          checked={draft.smsTwoFactor}
          onChange={(v) => setField('smsTwoFactor', v)}
          aria-label={t.sms}
        />
      </div>
    </FormSection>
  );
}
