import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import HttpBackend from 'i18next-http-backend';
// English is bundled into the app so its text never depends on a second
// download. Search engines cache /locales files separately from the app
// code; a stale copy once made Google show raw keys like "seo.homeTitle".
import en from '../public/locales/en/common.json';

i18n
  .use(HttpBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    load: 'languageOnly',
    // Only English and Tagalog are offered; anything else falls back to English.
    supportedLngs: ['en', 'fil'],
    debug: import.meta.env.DEV,
    defaultNS: 'common',
    ns: ['common'],
    resources: { en: { common: en } },
    // Other languages (Tagalog) still load from /locales.
    partialBundledLanguages: true,

    backend: {
      // The build id changes on every deploy, so browsers and crawlers
      // never mix new app code with an old translation file.
      loadPath: `/locales/{{lng}}/{{ns}}.json?v=${__BUILD_ID__}`,
    },

    interpolation: {
      escapeValue: false,
    },

    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },
  });

// Keep <html lang> in step with the chosen language (for screen readers).
i18n.on('languageChanged', lng => {
  document.documentElement.lang = lng;
});

export default i18n;
