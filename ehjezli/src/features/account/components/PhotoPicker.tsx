import { useRef } from 'react';
import { Camera, User } from 'lucide-react';
import { cn } from '@/shared/utils/cn';
import { readImageAsDataUrl } from '../store';

interface PhotoPickerProps {
  photo: string | null;
  onChange: (photo: string | null) => void;
  size?: 'sm' | 'lg';
  /** Show only the avatar + camera badge (no buttons). */
  badgeOnly?: boolean;
  uploadLabel?: string;
  removeLabel?: string;
}

export function PhotoPicker({
  photo,
  onChange,
  size = 'lg',
  badgeOnly,
  uploadLabel = 'Upload',
  removeLabel = 'Remove',
}: PhotoPickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const dim = size === 'lg' ? 'h-28 w-28' : 'h-16 w-16';

  const handleFile = async (file?: File) => {
    if (!file || !file.type.startsWith('image/')) return;
    try {
      onChange(await readImageAsDataUrl(file));
    } catch {
      // Ignore unreadable files.
    }
  };

  const pick = () => inputRef.current?.click();

  return (
    <div className="flex flex-col items-center">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          void handleFile(e.target.files?.[0]);
          e.target.value = '';
        }}
      />
      <div className="relative">
        <div
          className={cn(
            'flex items-center justify-center overflow-hidden rounded-full border-2 border-primary bg-primary/10 text-primary',
            dim,
          )}
        >
          {photo ? (
            <img src={photo} alt="" className="h-full w-full object-cover" />
          ) : (
            <User className={size === 'lg' ? 'h-12 w-12' : 'h-8 w-8'} />
          )}
        </div>
        <button
          type="button"
          onClick={pick}
          aria-label={uploadLabel}
          className="absolute -end-1 -bottom-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-surface bg-primary text-white"
        >
          <Camera className="h-3.5 w-3.5" />
        </button>
      </div>
      {!badgeOnly && (
        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={pick}
            className="smallSemiBold rounded-full bg-primary/10 px-4 py-2 text-primary"
          >
            {uploadLabel}
          </button>
          <button
            type="button"
            disabled={!photo}
            onClick={() => onChange(null)}
            className="smallMedium px-3 py-2 text-text-secondary disabled:opacity-40"
          >
            {removeLabel}
          </button>
        </div>
      )}
    </div>
  );
}
