import type { ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useGoBack } from '@/app/navigation/useGoBack';
import { IconButton } from '@/shared/components/IconButton';
import { useLocale } from '@/shared/hooks/useLocale';
import { layoutLocales } from '../locales';

interface TitleHeaderProps {
  title: string;
  action?: ReactNode;
}

/** Compact header: back button, centered title, optional action. */
export function TitleHeader({ title, action }: TitleHeaderProps) {
  const { t, lang } = useLocale(layoutLocales);
  const goBack = useGoBack();
  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;

  return (
    <header className="sticky top-0 z-10 grid grid-cols-[auto_1fr] items-center border-b border-border bg-surface px-4 py-3">
      <div className="flex items-center">
      <IconButton aria-label={t.back} onClick={goBack} className="justify-self-start">
        <BackIcon className="h-5 w-5" />
      </IconButton>
      <h1 className="bodyBold text-text-primary">{title}</h1>
      </div>
      <div className="justify-self-end">{action}</div>
    </header>
  );
}
