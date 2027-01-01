import { ArrowLeft, ArrowRight, ChevronDown, MapPin } from 'lucide-react';
import { useGoBack } from '@/app/navigation/useGoBack';
import { IconButton } from '@/shared/components/IconButton';
import { useLocale } from '@/shared/hooks/useLocale';
import { layoutLocales } from '../locales';

export function SimpleHeader() {
  const { t, lang } = useLocale(layoutLocales);
  const goBack = useGoBack();
  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;

  return (
    <header className="flex items-center justify-between gap-2 border-b border-border bg-surface px-4 py-4">
      <IconButton aria-label={t.back} onClick={goBack}>
        <BackIcon className="h-5 w-5" />
      </IconButton>
      <button
        type="button"
        className="smallMedium inline-flex items-center gap-1 rounded-full bg-background px-3 py-1.5 text-text-primary"
      >
        <ChevronDown className="h-3 w-3" />
        {t.cityOld}
        <MapPin className="h-3 w-3 text-primary" />
      </button>
      <p className="h2Bold text-primary">{t.brand}</p>
    </header>
  );
}
