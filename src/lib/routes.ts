export const languages = ['et', 'fi', 'en', 'ru'] as const;
export type Language = (typeof languages)[number];
export const defaultLanguage: Language = 'et';

export const languageMeta: Record<Language, { label: string; short: string; locale: string; htmlLang: string }> = {
  et: { label: 'Eesti', short: 'ET', locale: 'et_EE', htmlLang: 'et' },
  fi: { label: 'Suomi', short: 'FI', locale: 'fi_FI', htmlLang: 'fi' },
  en: { label: 'English', short: 'EN', locale: 'en_GB', htmlLang: 'en' },
  ru: { label: 'Русский', short: 'RU', locale: 'ru_RU', htmlLang: 'ru' },
};

export function isLanguage(value: unknown): value is Language {
  return typeof value === 'string' && (languages as readonly string[]).includes(value);
}

export const productSlugs = {
  jib: 'jib-cranes',
  gantry: 'gantry-cranes',
  beams: 'lifting-beams',
  overhead: 'overhead-cranes',
} as const;
export type ProductId = keyof typeof productSlugs;
export const productIds = Object.keys(productSlugs) as ProductId[];

export const serviceSlugs = {
  metalwork: 'welding-and-fabrication',
  installation: 'installation',
  inspection: 'inspection-and-testing',
} as const;
export type ServiceId = keyof typeof serviceSlugs;
export const serviceIds = Object.keys(serviceSlugs) as ServiceId[];

/** Paths without the language prefix. '' is the language home page. */
export const paths = {
  home: '',
  products: 'products',
  product: (id: ProductId) => `products/${productSlugs[id]}`,
  services: 'services',
  service: (id: ServiceId) => `services/${serviceSlugs[id]}`,
  gallery: 'gallery',
  about: 'about',
  contact: 'contact',
  privacy: 'privacy',
};

export function localePath(language: Language, path = '') {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return clean ? `/${language}/${clean}` : `/${language}`;
}

/** Every indexable page, used by the prerenderer and the sitemap. */
export const sitePaths: string[] = [
  paths.home,
  paths.products,
  ...productIds.map(paths.product),
  paths.services,
  ...serviceIds.map(paths.service),
  paths.gallery,
  paths.about,
  paths.contact,
  paths.privacy,
];

/** Addresses used by the previous version of the site. */
export const legacyRedirects: Record<string, string> = {
  '/consoleCranes': paths.product('jib'),
  '/gantryCranes': paths.product('gantry'),
  '/overheadCranes': paths.product('overhead'),
  '/liftingBeams': paths.product('beams'),
  '/production': paths.service('metalwork'),
  '/installation': paths.service('installation'),
  '/maintenance': paths.service('inspection'),
  '/ourProjects': paths.gallery,
  '/gallery': paths.gallery,
  '/contact': paths.contact,
};

/** Splits '/ru/products/x' into its language and the path after it. */
export function splitLocalePath(pathname: string): { language: Language | null; path: string } {
  const [, first = '', ...rest] = pathname.split('/');
  if (isLanguage(first)) return { language: first, path: rest.filter(Boolean).join('/') };
  return { language: null, path: pathname.replace(/^\/+|\/+$/g, '') };
}

export const languageStorageKey = 'figr-language';

export function preferredLanguage(): Language {
  if (typeof window === 'undefined') return defaultLanguage;
  try {
    const saved = window.localStorage.getItem(languageStorageKey);
    if (isLanguage(saved)) return saved;
  } catch {
    // Storage can be blocked; fall back to the browser language.
  }
  for (const candidate of window.navigator.languages ?? [window.navigator.language]) {
    const code = candidate.slice(0, 2).toLowerCase();
    if (isLanguage(code)) return code;
  }
  return defaultLanguage;
}

export function rememberLanguage(language: Language) {
  try {
    window.localStorage.setItem(languageStorageKey, language);
  } catch {
    // Not critical: the language is also part of every URL.
  }
}
