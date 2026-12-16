import i18next from 'i18next';

import en from '../locales/en.json';
import es from '../locales/es.json';

export const i18n: typeof i18next = i18next.createInstance();

void i18n.init({
  resources: {
    en: { translation: en },
    es: { translation: es },
  },
  lng: 'en',
  fallbackLng: 'en',
  compatibilityJSON: 'v3',
});
