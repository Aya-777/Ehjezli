import { Bell, ChevronDown, Filter, MapPin, Search } from 'lucide-react';
import { IconButton } from '@/shared/components/IconButton';
import { useLocale } from '@/shared/hooks/useLocale';
import { layoutLocales } from '../locales';

export function HomeHeader() {
  const { t } = useLocale(layoutLocales);

  return (
    <header className="rounded-b-3xl bg-primary px-4 pt-5 pb-6 text-white shadow-md">
      <div className="flex items-center justify-evenly gap-2">
        <div className="flex items-center gap-2">
          <div className="leading-tight">
            <p className="h1Bold">{t.brand}</p>
            <p className="captionRegular text-warning">{t.tagline}</p>
          </div>
        </div>

        <div className="flex justify-between gap-2">
          <button
            type="button"
            className="smallMedium hidden items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 min-[400px]:inline-flex"
          >
            <ChevronDown className="h-3 w-3" />
            {t.city}
            <MapPin className="h-3 w-3 text-warning" />
          </button>
          <IconButton tone="onPrimary" aria-label={t.notifications}>
            <Bell className="h-4 w-4" />
            <span className="absolute end-2 top-2 h-2 w-2 rounded-full bg-warning" />
          </IconButton>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-xl bg-surface px-3 py-2.5 text-text-secondary shadow-sm">
        <Search className="h-4 w-4 shrink-0" />
        <input
          type="search"
          placeholder={t.search}
          className="smallRegular min-w-0 flex-1 bg-transparent text-text-primary outline-none placeholder:text-text-secondary"
        />
        <Filter className="h-4 w-4 shrink-0 text-primary" />
      </div>
    </header>
  );
}
