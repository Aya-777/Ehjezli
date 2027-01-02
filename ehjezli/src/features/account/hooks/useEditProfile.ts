import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/app/navigation/routes';
import { useLocale } from '@/shared/hooks/useLocale';
import { accountLocales } from '../locales';
import { accountActions, useAccount, type Profile } from '../store';

/** State and actions for the edit-profile screen. No UI here. */
export function useEditProfile() {
  const { t, lang } = useLocale(accountLocales);
  const navigate = useNavigate();
  const { profile, isGuest } = useAccount();

  const [draft, setDraft] = useState<Profile>(() => ({
    ...profile,
    fullName: profile.fullName || t.name,
    nickname: profile.nickname || (t.name.split(' ')[0] ?? ''),
  }));

  const setField = <K extends keyof Profile>(key: K, value: Profile[K]) =>
    setDraft((d) => ({ ...d, [key]: value }));

  const save = () => {
    accountActions.updateProfile(draft);
    navigate(ROUTES.account);
  };

  return { t: t.edit, lang, isGuest, draft, setField, save };
}

export type EditProfileApi = ReturnType<typeof useEditProfile>;
