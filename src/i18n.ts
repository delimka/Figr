import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './languages/en.json';
import ru from './languages/ru.json';
import et from './languages/est.json';

export const languages = ['et', 'en', 'ru'] as const;
export type Language = typeof languages[number];
export const isLanguage = (value: string | undefined): value is Language =>
  languages.includes(value as Language);

export function savedLanguage(): Language {
  try {
    const saved = localStorage.getItem('i18nextLng');
    if (saved === 'est') return 'et';
    return isLanguage(saved ?? undefined) ? saved as Language : 'et';
  } catch { return 'et'; }
}

void i18n.use(initReactI18next).init({
  resources: { et: { translation: et }, en: { translation: en }, ru: { translation: ru } },
  lng: savedLanguage(), fallbackLng: 'et', supportedLngs: languages,
  interpolation: { escapeValue: false }, returnNull: false,
});

export default i18n;
