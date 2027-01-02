import { useSyncExternalStore } from 'react';

export interface Profile {
  fullName: string;
  nickname: string;
  birthDate: string;
  city: string;
  phone: string;
  email: string;
  smsTwoFactor: boolean;
  /** Data URL of the uploaded photo, or null for the default avatar. */
  photo: string | null;
}

export interface AccountState {
  isGuest: boolean;
  profile: Profile;
}

const KEY = 'ehjezli.account';

const DEFAULT_STATE: AccountState = {
  isGuest: false,
  profile: {
    fullName: '',
    nickname: '',
    birthDate: '1992-06-15',
    city: 'damascus',
    phone: '+963 944 123 812',
    email: 'majd.alshami@domain.com',
    smsTwoFactor: false,
    photo: null,
  },
};

function load(): AccountState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<AccountState>;
    return {
      isGuest: parsed.isGuest ?? false,
      profile: { ...DEFAULT_STATE.profile, ...parsed.profile },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

let state: AccountState = load();
const listeners = new Set<() => void>();

function commit(next: AccountState) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage full or unavailable: keep in-memory state only.
  }
  listeners.forEach((l) => l());
}

export const accountActions = {
  setGuest: (isGuest: boolean) => commit({ ...state, isGuest }),
  updateProfile: (patch: Partial<Profile>) =>
    commit({ ...state, profile: { ...state.profile, ...patch } }),
};

export function useAccount(): AccountState {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => state,
  );
}

/** Reads an image file and downsizes it to a square-bounded JPEG data URL. */
export function readImageAsDataUrl(file: File, maxSize = 320): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d')?.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/jpeg', 0.85));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Invalid image'));
    };
    img.src = url;
  });
}
