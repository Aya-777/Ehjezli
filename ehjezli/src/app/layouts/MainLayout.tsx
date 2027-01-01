import { useState, type ReactNode } from 'react';
import {
  Bell,
  BedDouble,
  CalendarCheck,
  ChevronDown,
  Filter,
  Globe,
  MapPin,
  Moon,
  Search,
  Sun,
  User,
  UtensilsCrossed,
  type LucideIcon,
} from 'lucide-react';
import logo from '@/features/auth/assets/logo.png';
import { useLanguage } from '../providers/LanguageProvider';
import { useTheme } from '../providers/ThemeProvider';

type NavId = 'restaurants' | 'hotels' | 'bookings' | 'account';

const text = {
  ar: {
    brand: 'احجزلي',
    tagline: 'سهرات ومطاعم الشام',
    city: 'المزة • دمشق',
    search: 'ابحث عن مطعم، سهرة، تراس أو كافيه...',
    nav: { restaurants: 'مطاعم', hotels: 'فنادق', bookings: 'حجوزاتي', account: 'حسابي' },
  },
  en: {
    brand: 'Ehjezly',
    tagline: 'Damascus nights & restaurants',
    city: 'Mezzeh • Damascus',
    search: 'Search restaurant, night, terrace or cafe...',
    nav: { restaurants: 'Restaurants', hotels: 'Hotels', bookings: 'Bookings', account: 'Account' },
  },
};

const navItems: { id: NavId; icon: LucideIcon }[] = [
  { id: 'restaurants', icon: UtensilsCrossed },
  { id: 'hotels', icon: BedDouble },
  { id: 'bookings', icon: CalendarCheck },
  { id: 'account', icon: User },
];

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLanguage } = useLanguage();
  const [activeNav, setActiveNav] = useState<NavId>('restaurants');
  const t = text[lang];

  const iconBtn =
    'relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25';

  return (
    <div className="min-h-svh w-full bg-background text-text-primary transition-colors">
      <div className="relative mx-auto min-h-svh w-full max-w-md pb-24">
        {/* Header */}
        <header className="rounded-b-3xl bg-primary px-4 pt-5 pb-6 text-white shadow-md">
          <div className="flex items-center justify-evenly gap-2">
            <div className="flex items-center gap-2">
              {/* <img src={logo} alt="" className="h-9 w-9 rounded-lg bg-white/90 object-contain p-1" /> */}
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
              {/* <button type="button" onClick={toggleLanguage} aria-label="Toggle language" className={iconBtn}>
                <Globe className="h-4 w-4" />
              </button>
              <button type="button" onClick={toggleTheme} aria-label="Toggle theme" className={iconBtn}>
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button> */}
              <button type="button" aria-label="Notifications" className={iconBtn}>
                <Bell className="h-4 w-4" />
                <span className="absolute end-2 top-2 h-2 w-2 rounded-full bg-warning" />
              </button>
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

        <main>{children}</main>

        {/* Bottom navigation */}
        <nav className="fixed inset-x-0 bottom-0 z-20 mx-auto w-full max-w-md border-t border-border bg-surface/95 px-3 py-2 backdrop-blur-sm">
          <ul className="grid grid-cols-4 gap-1">
            {navItems.map(({ id, icon: Icon }) => {
              const active = id === activeNav;
              return (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => setActiveNav(id)}
                    aria-current={active ? 'page' : undefined}
                    className={`smallBold flex w-full flex-col items-center rounded-4xl transition-colors ${
                      active ? 'text-primary bg-primary/10 justify-around' : 'text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 items-center justify-center`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    {t.nav[id]}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
