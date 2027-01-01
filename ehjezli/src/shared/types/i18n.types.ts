import type { Language } from '@/app/providers/LanguageProvider';

/** A user-facing string available in every supported language. */
export type Localized = Record<Language, string>;
