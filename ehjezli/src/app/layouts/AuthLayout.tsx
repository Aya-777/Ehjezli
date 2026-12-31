import { useEffect, useState, type ReactNode } from 'react';
import { Globe, Moon, Sun } from 'lucide-react';

interface AuthLayoutProps {
  children: ReactNode;
  currentLang: 'ar' | 'en';
  onToggleLanguage: () => void;
}

type Theme = 'light' | 'dark';

function getInitialTheme(): Theme {
  const saved = localStorage.getItem('ehjezli-theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function AuthLayout({
  children,
  currentLang,
  onToggleLanguage,
}: AuthLayoutProps) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('ehjezli-theme', theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="relative min-h-svh w-full overflow-x-hidden bg-background text-text-primary transition-colors">
      {/* Subtle top brand ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-primary/15 via-primary/5 to-transparent"
      />

      <div className="relative mx-auto flex min-h-svh w-full max-w-md flex-col px-4 py-6 sm:px-6">
        {/* Top bar with theme & language switchers */}
        <header className="mb-4 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={handleToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface/90 text-text-primary shadow-xs backdrop-blur-xs transition-colors hover:border-primary/40 hover:text-primary"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-primary" />
            ) : (
              <Moon className="h-4 w-4 text-primary" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleLanguage}
            className="captionMedium inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/90 px-3 py-1.5 text-text-primary shadow-xs backdrop-blur-xs transition-colors hover:border-primary/40 hover:text-primary"
          >
            <Globe className="h-3.5 w-3.5 text-primary" />
            <span>{currentLang === 'ar' ? 'العربية' : 'English'}</span>
          </button>
        </header>

        <main className="flex flex-1 flex-col justify-center">{children}</main>
      </div>
    </div>
  );
}