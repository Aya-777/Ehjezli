import { Link } from 'react-router-dom';
import { useBottomNav } from '@/app/navigation/useBottomNav';
import { useLocale } from '@/shared/hooks/useLocale';
import { cn } from '@/shared/utils/cn';
import { layoutLocales } from '../locales';

export function BottomNav() {
  const { t } = useLocale(layoutLocales);
  const items = useBottomNav();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 mx-auto w-full max-w-md border-t border-border bg-surface/95 px-3 py-2 backdrop-blur-sm">
      <ul className="grid grid-cols-4 gap-1">
        {items.map(({ id, icon: Icon, to, disabled, active }) => {
          const className = cn(
            'smallBold flex w-full flex-col items-center rounded-4xl transition-colors',
            disabled && 'cursor-not-allowed text-text-secondary opacity-50 blur-[1px]',
            !disabled && active && 'justify-around bg-primary/10 text-primary',
            !disabled && !active && 'text-text-secondary hover:text-text-primary',
          );
          const content = (
            <>
              <span className="flex h-8 w-8 items-center justify-center">
                <Icon className="h-5 w-5" />
              </span>
              {t.nav[id]}
            </>
          );

          return (
            <li key={id}>
              {disabled ? (
                <span aria-disabled="true" className={className}>
                  {content}
                </span>
              ) : (
                <Link to={to} aria-current={active ? 'page' : undefined} className={className}>
                  {content}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
