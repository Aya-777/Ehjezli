import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@/app/providers/ThemeProvider';
import { httpClient } from '@/shared/api/httpClient';

interface Post {
  id: number;
  title: string;
  body: string;
}

export function SmokeTestPage() {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();

  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ['smoke-post'],
    queryFn: async () => {
      const { data } = await httpClient.get<Post>('/posts/1');
      return data;
    },
  });

  const switchLanguage = () => {
    const nextLang = i18n.language.startsWith('ar') ? 'en' : 'ar';
    i18n.changeLanguage(nextLang);
  };

  return (
    <main className="min-h-screen p-8 bg-bg text-fg">
      <div className="max-w-2xl mx-auto space-y-6 rounded-xl border border-border bg-card p-6 shadow-sm">
        <header className="space-y-2">
          <h1 className="text-2xl font-bold">{t('smoke.title')}</h1>
          <p className="text-sm opacity-80">{t('smoke.description')}</p>
        </header>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={toggleTheme}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-fg hover:opacity-90"
          >
            {t('smoke.themeLabel')} ({theme})
          </button>

          <button
            onClick={switchLanguage}
            className="rounded-lg border border-border bg-bg px-4 py-2 text-sm font-medium hover:opacity-90"
          >
            {t('smoke.langLabel')}
          </button>
        </div>

        <section className="rounded-lg border border-border bg-bg p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">{t('smoke.apiTitle')}</h2>
            <button
              onClick={() => refetch()}
              disabled={isFetching}
              className="text-xs text-primary underline disabled:opacity-50"
            >
              {t('smoke.refetch')}
            </button>
          </div>

          {isLoading && <p className="text-sm opacity-75">{t('smoke.loading')}</p>}
          {isError && (
            <p className="text-sm text-red-500">
              {t('smoke.error')} ({error.message})
            </p>
          )}
          {data && (
            <div className="space-y-1 text-start">
              <p className="font-medium">
                #{data.id} — {data.title}
              </p>
              <p className="text-sm opacity-80">{data.body}</p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}