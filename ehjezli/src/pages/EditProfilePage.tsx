import { Navigate } from 'react-router-dom';
import { TitleHeader } from '@/app/layouts/components/TitleHeader';
import { ROUTES } from '@/app/navigation/routes';
import { ContactSection } from '@/features/account/components/ContactSection';
import { PersonalInfoSection } from '@/features/account/components/PersonalInfoSection';
import { ProfilePhotoCard } from '@/features/account/components/ProfilePhotoCard';
import { SecuritySection } from '@/features/account/components/SecuritySection';
import { useEditProfile } from '@/features/account/hooks/useEditProfile';

export function EditProfilePage() {
  const { t, isGuest, draft, setField, save } = useEditProfile();

  if (isGuest) return <Navigate to={ROUTES.account} replace />;

  return (
    <div className="min-h-svh w-full bg-background text-text-primary">
      <div className="mx-auto w-full max-w-md pb-10">
        <TitleHeader
          title={t.title}
          action={
            <button type="button" onClick={save} className="smallBold text-primary">
              {t.save}
            </button>
          }
        />

        <div className="px-4">
          <ProfilePhotoCard
            photo={draft.photo}
            name={draft.fullName}
            uploadLabel={t.uploadPhoto}
            removeLabel={t.removePhoto}
            onChange={(photo) => setField('photo', photo)}
          />
          <PersonalInfoSection t={t} draft={draft} setField={setField} />
          <ContactSection t={t} draft={draft} setField={setField} />
          <SecuritySection t={t} draft={draft} setField={setField} />
        </div>
      </div>
    </div>
  );
}
