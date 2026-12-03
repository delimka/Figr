import { useEffect, useRef } from 'react';
import { Navigate, Outlet, useLocation, useParams } from 'react-router-dom';
import { isLanguage, legacyRedirects, localePath, preferredLanguage } from '@/lib/routes';
import { useSite } from '@/lib/use-site';
import { DocumentHead } from './document-head';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';

/** Sends old or language-less addresses to the right localised page. */
export function LanguageRedirect() {
  const location = useLocation();
  const target = legacyRedirects[location.pathname.replace(/\/+$/, '')] ?? location.pathname;
  return <Navigate to={`${localePath(preferredLanguage(), target)}${location.search}${location.hash}`} replace />;
}

function useRouteFocus() {
  const { pathname, hash } = useLocation();
  const previous = useRef(pathname);

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    // Move focus to the new page for keyboard and screen-reader users.
    document.getElementById('main-content')?.focus({ preventScroll: true });
  }, [pathname, hash]);
}

export function SiteLayout() {
  const { lang } = useParams();
  const { m } = useSite();
  useRouteFocus();

  if (!isLanguage(lang)) return <LanguageRedirect />;

  return (
    <div className="flex min-h-svh flex-col">
      <DocumentHead />
      <a
        href="#main-content"
        className="sr-only z-50 rounded-md bg-steel-950 px-4 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {m.nav.skip}
      </a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}
