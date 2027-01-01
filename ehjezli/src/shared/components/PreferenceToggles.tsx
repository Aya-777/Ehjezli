import { Globe, Moon, Sun } from 'lucide-react';
import { useLanguage } from '@/app/providers/LanguageProvider';
import { useTheme } from '@/app/providers/ThemeProvider';
import { IconButton } from './IconButton';

interface PreferenceTogglesProps {
  tone?: 'onPrimary' | 'plain';
}

/** Language + theme switchers. Not mounted yet (hidden from the home header). */
export function PreferenceToggles({ tone = 'onPrimary' }: PreferenceTogglesProps) {
  const { theme, toggleTheme } = useTheme();
  const { toggleLanguage } = useLanguage();

  return (
    <>
      <IconButton tone={tone} aria-label="Toggle language" onClick={toggleLanguage}>
        <Globe className="h-4 w-4" />
      </IconButton>
      <IconButton tone={tone} aria-label="Toggle theme" onClick={toggleTheme}>
        {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </IconButton>
    </>
  );
}
