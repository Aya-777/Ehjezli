import { PhotoPicker } from './PhotoPicker';

interface ProfilePhotoCardProps {
  photo: string | null;
  name: string;
  uploadLabel: string;
  removeLabel: string;
  onChange: (photo: string | null) => void;
}

export function ProfilePhotoCard({
  photo,
  name,
  uploadLabel,
  removeLabel,
  onChange,
}: ProfilePhotoCardProps) {
  return (
    <section className="mt-4 rounded-2xl border border-border bg-surface p-5 text-center shadow-sm">
      <PhotoPicker
        photo={photo}
        onChange={onChange}
        uploadLabel={uploadLabel}
        removeLabel={removeLabel}
      />
      <p className="h2Bold mt-4 text-text-primary">{name}</p>
    </section>
  );
}
