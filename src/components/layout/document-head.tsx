import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { languageMeta } from '@/lib/routes';
import { getPageMeta, organizationJsonLd } from '@/lib/seo';

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.append(element);
  }
  element.content = content;
}

/** Keeps <head> in sync with the route after client-side navigation. */
export function DocumentHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getPageMeta(pathname);
    document.title = meta.title;
    document.documentElement.lang = languageMeta[meta.language].htmlLang;

    upsertMeta('name', 'description', meta.description);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', meta.canonical);
    upsertMeta('property', 'og:locale', meta.locale);

    const robots = document.head.querySelector('meta[name="robots"]');
    if (meta.noindex && !robots) upsertMeta('name', 'robots', 'noindex');
    if (!meta.noindex && robots) robots.remove();

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.append(canonical);
    }
    canonical.href = meta.canonical;

    document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((node) => node.remove());
    for (const alternate of meta.alternates) {
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = alternate.hreflang;
      link.href = alternate.href;
      document.head.append(link);
    }

    let jsonLd = document.head.querySelector<HTMLScriptElement>('script[type="application/ld+json"]');
    if (!jsonLd) {
      jsonLd = document.createElement('script');
      jsonLd.type = 'application/ld+json';
      document.head.append(jsonLd);
    }
    jsonLd.textContent = JSON.stringify(organizationJsonLd(meta.language));
  }, [pathname]);

  return null;
}
