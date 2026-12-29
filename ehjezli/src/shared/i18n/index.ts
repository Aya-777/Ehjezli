import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import resourcesToBackend from 'i18next-resources-to-backend';

const LANG_STORAGE_KEY = 'app-lang';

function syncDocumentDirection(lng: string = 'en') {
  const isRtl = lng.startsWith('ar');
  document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  document.documentElement.lang = lng;
}

const savedLang = localStorage.getItem(LANG_STORAGE_KEY) || 'en';

i18n
  .use(
    resourcesToBackend((language: string, namespace: string) => {
      if (namespace === 'common') {
        return import(`./locales/${language}/common.json`);
      }
      return import(`../../features/${namespace}/locales/${language}.json`);
    })
  )
  .use(initReactI18next)
  .init({
    lng: savedLang,
    fallbackLng: 'en',
    ns: ['common'],
    defaultNS: 'common',
    interpolation: {
      escapeValue: false,
    },
  });

syncDocumentDirection(i18n.language);

i18n.on('languageChanged', (lng) => {
  localStorage.setItem(LANG_STORAGE_KEY, lng);
  syncDocumentDirection(lng);
});

export default i18n;