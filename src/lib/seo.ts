import { getMessages } from '@/locales';
import { company } from './company';
import {
  languageMeta,
  languages,
  localePath,
  productIds,
  productSlugs,
  serviceIds,
  serviceSlugs,
  splitLocalePath,
  type Language,
  type ProductId,
  type ServiceId,
} from './routes';

export const siteOrigin = (import.meta.env.VITE_SITE_URL || 'https://figr.ee').replace(/\/+$/, '');

export type PageMeta = {
  language: Language;
  title: string;
  description: string;
  canonical: string;
  alternates: { hreflang: string; href: string }[];
  image: string;
  locale: string;
  noindex: boolean;
};

type Resolved =
  | { page: 'home' | 'products' | 'services' | 'gallery' | 'about' | 'contact' | 'privacy' | 'notFound' }
  | { page: 'product'; id: ProductId }
  | { page: 'service'; id: ServiceId };

export function resolvePath(path: string): Resolved {
  const clean = path.replace(/^\/+|\/+$/g, '');
  if (clean === '') return { page: 'home' };
  if (['products', 'services', 'gallery', 'about', 'contact', 'privacy'].includes(clean)) {
    return { page: clean as 'products' };
  }
  const [section, slug, ...rest] = clean.split('/');
  if (rest.length === 0 && section === 'products') {
    const id = productIds.find((key) => productSlugs[key] === slug);
    if (id) return { page: 'product', id };
  }
  if (rest.length === 0 && section === 'services') {
    const id = serviceIds.find((key) => serviceSlugs[key] === slug);
    if (id) return { page: 'service', id };
  }
  return { page: 'notFound' };
}

export function getPageMeta(pathname: string, fallbackLanguage: Language = 'et'): PageMeta {
  const { language: urlLanguage, path } = splitLocalePath(pathname);
  const language = urlLanguage ?? fallbackLanguage;
  const m = getMessages(language);
  const resolved = resolvePath(path);
  const suffix = ` | ${m.meta.siteName}`;

  let title: string;
  let description: string;
  if (resolved.page === 'product') {
    const item = m.products.items[resolved.id];
    title = `${item.name}${suffix}`;
    description = item.lead;
  } else if (resolved.page === 'service') {
    const item = m.services.items[resolved.id];
    title = `${item.name}${suffix}`;
    description = item.lead;
  } else if (resolved.page === 'home') {
    title = m.meta.home.title;
    description = m.meta.home.description;
  } else {
    title = `${m.meta[resolved.page].title}${suffix}`;
    description = m.meta[resolved.page].description;
  }

  const notFound = resolved.page === 'notFound';
  return {
    language,
    title,
    description,
    canonical: `${siteOrigin}${localePath(language, path)}`,
    alternates: notFound
      ? []
      : [
          ...languages.map((lang) => ({ hreflang: lang, href: `${siteOrigin}${localePath(lang, path)}` })),
          { hreflang: 'x-default', href: `${siteOrigin}${localePath('et', path)}` },
        ],
    image: `${siteOrigin}/og-image.jpg`,
    locale: languageMeta[language].locale,
    noindex: notFound || urlLanguage === null,
  };
}

export function organizationJsonLd(language: Language) {
  const m = getMessages(language);
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${siteOrigin}/#organization`,
    name: company.legalName,
    slogan: company.motto,
    description: m.meta.home.description,
    url: `${siteOrigin}${localePath(language)}`,
    logo: `${siteOrigin}/icon-512.png`,
    image: `${siteOrigin}/og-image.jpg`,
    telephone: company.phone.replace(/\s/g, ''),
    email: company.email,
    foundingDate: String(company.founded),
    vatID: company.vat,
    address: {
      '@type': 'PostalAddress',
      streetAddress: company.address.street,
      addressLocality: company.address.locality,
      postalCode: company.address.postalCode,
      addressRegion: company.address.region,
      addressCountry: company.address.country,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: company.hours.opens,
        closes: company.hours.closes,
      },
    ],
    areaServed: ['EE', 'FI'],
    sameAs: [company.facebook],
  };
}

const escapeAttr = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Head tags for prerendered HTML. The client keeps them in sync on navigation. */
export function renderHeadTags(meta: PageMeta) {
  const tags = [
    `<title>${escapeAttr(meta.title)}</title>`,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    meta.noindex ? '<meta name="robots" content="noindex" />' : '',
    `<link rel="canonical" href="${meta.canonical}" />`,
    ...meta.alternates.map((alt) => `<link rel="alternate" hreflang="${alt.hreflang}" href="${alt.href}" />`),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="FIGR OÜ" />`,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
    `<meta property="og:url" content="${meta.canonical}" />`,
    `<meta property="og:image" content="${meta.image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:locale" content="${meta.locale}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(organizationJsonLd(meta.language)).replace(/</g, '\\u003c')}</script>`,
  ];
  return tags.filter(Boolean).join('\n    ');
}
