import type { Language } from '@/lib/routes';
import type { Messages } from './en';

export type { Messages };

// Only the visitor's language is downloaded up front; the others load in the background.
const importers: Record<Language, () => Promise<Messages>> = {
  et: () => import('./et').then((module) => module.et),
  fi: () => import('./fi').then((module) => module.fi),
  en: () => import('./en').then((module) => module.en),
  ru: () => import('./ru').then((module) => module.ru),
};

const loaded: Partial<Record<Language, Messages>> = {};
const pending: Partial<Record<Language, Promise<Messages>>> = {};

export function registerMessages(language: Language, value: Messages) {
  loaded[language] = value;
}

export function loadMessages(language: Language): Promise<Messages> {
  const ready = loaded[language];
  if (ready) return Promise.resolve(ready);
  pending[language] ??= importers[language]().then((value) => (loaded[language] = value));
  return pending[language];
}

/** Synchronous access; undefined until the language has been loaded. */
export function peekMessages(language: Language): Messages | undefined {
  return loaded[language];
}

export function getMessages(language: Language): Messages {
  const value = loaded[language];
  if (!value) throw new Error(`Messages for "${language}" are not loaded yet.`);
  return value;
}
