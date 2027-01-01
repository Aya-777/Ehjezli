import { useLanguage, type Language } from '@/app/providers/LanguageProvider';
import { formatTime } from '@/shared/utils/format';

/**
 * Picks the active-language resources and exposes locale-aware helpers.
 * Usage: const { t, lang, formatTime } = useLocale({ ar, en });
 */
export function useLocale<T>(resources: Record<Language, T>) {
  const { lang } = useLanguage();
  const locale = lang === 'ar' ? 'ar-SY' : 'en-US';

  return {
    lang,
    locale,
    t: resources[lang],
    formatTime: (time: string) => formatTime(time, locale),
  };
}
