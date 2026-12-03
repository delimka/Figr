import { use } from 'react';
import { useParams } from 'react-router-dom';
import { loadMessages, peekMessages } from '@/locales';
import { defaultLanguage, isLanguage, localePath, type Language } from './routes';

/** Current language (from the URL), its copy and a helper for localised links. */
export function useSite() {
  const { lang } = useParams();
  const language: Language = isLanguage(lang) ? lang : defaultLanguage;
  // Already loaded on first paint; suspends only when switching to a language not fetched yet.
  const m = peekMessages(language) ?? use(loadMessages(language));
  return {
    language,
    m,
    href: (path = '') => localePath(language, path),
  };
}
