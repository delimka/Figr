import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { company } from '@/lib/company';
import { hyphenate } from '@/lib/hyphenate';
import { paths, productIds, serviceIds } from '@/lib/routes';
import { useSite } from '@/lib/use-site';
import { FacebookIcon } from './icons';
import { Logo } from './logo';

export function SiteFooter() {
  const { m, href } = useSite();
  const linkClass = 'text-white/65 transition-colors [overflow-wrap:anywhere] hyphens-auto hover:text-white';
  const headingClass = 'mb-4 text-xs font-semibold tracking-[0.14em] text-white uppercase';
  const [emailUser, emailDomain] = company.email.split('@');

  return (
    <footer className="blueprint bg-steel-950 text-sm text-white/65">
      <div className="container-site grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-[1fr_1fr_0.8fr_1.3fr] md:gap-x-8 lg:grid-cols-[1.4fr_1fr_1fr_0.8fr_1.3fr] lg:gap-10 lg:py-20">
        <div className="col-span-2 flex flex-col gap-5 md:col-span-4 lg:col-span-1 lg:gap-6">
          <div className="flex items-center justify-between gap-6 lg:contents">
            <Link to={href()} aria-label={`FIGR OÜ — ${m.nav.home}`} className="inline-block self-start">
              <Logo variant="light" className="h-10 lg:h-11" />
            </Link>
            <a
              href={company.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={m.footer.facebook}
              className="inline-flex items-center gap-2.5 font-medium text-white/80 transition-colors hover:text-white lg:order-last lg:self-start"
            >
              <span className="flex size-9 items-center justify-center rounded-md border border-white/15 bg-white/5">
                <FacebookIcon className="size-[1.125rem]" />
              </span>
              <span className="hidden lg:inline">{m.footer.facebook}</span>
            </a>
          </div>
          <p className="max-w-md leading-relaxed lg:max-w-sm">{m.footer.description}</p>
        </div>

        <nav aria-label={m.footer.products}>
          <h2 className={headingClass}>{m.footer.products}</h2>
          <ul className="grid gap-2.5">
            {productIds.map((id) => (
              <li key={id}>
                <Link to={href(paths.product(id))} className={linkClass}>
                  {hyphenate(m.products.items[id].name)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={m.footer.services}>
          <h2 className={headingClass}>{m.footer.services}</h2>
          <ul className="grid gap-2.5">
            {serviceIds.map((id) => (
              <li key={id}>
                <Link to={href(paths.service(id))} className={linkClass}>
                  {hyphenate(m.services.items[id].name)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={m.footer.company}>
          <h2 className={headingClass}>{m.footer.company}</h2>
          <ul className="grid gap-2.5">
            <li>
              <Link to={href(paths.about)} className={linkClass}>
                {hyphenate(m.nav.about)}
              </Link>
            </li>
            <li>
              <Link to={href(paths.gallery)} className={linkClass}>
                {hyphenate(m.nav.gallery)}
              </Link>
            </li>
            <li>
              <Link to={href(paths.contact)} className={linkClass}>
                {hyphenate(m.nav.contact)}
              </Link>
            </li>
            <li>
              <Link to={href(paths.privacy)} className={linkClass}>
                {hyphenate(m.privacy.title)}
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className={headingClass}>{m.footer.contact}</h2>
          <ul className="grid gap-3">
            <li>
              <a
                href={company.phoneHref}
                className="inline-flex items-center gap-3 font-semibold whitespace-nowrap text-white transition-colors hover:text-brand"
              >
                <Phone className="size-4 shrink-0 text-brand" aria-hidden="true" />
                {company.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${company.email}`}
                className="inline-flex items-start gap-3 transition-colors hover:text-white"
              >
                <Mail className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                <span>
                  {emailUser}
                  <wbr />@{emailDomain}
                </span>
              </a>
            </li>
            <li>
              <a
                href={company.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-3 transition-colors hover:text-white"
              >
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                <span>
                  {company.address.street}, {company.address.locality}
                  <br />
                  {company.address.postalCode} {company.address.region}
                </span>
              </a>
            </li>
            <li className="inline-flex items-center gap-3">
              <Clock className="size-4 shrink-0 text-brand" aria-hidden="true" />
              {m.common.hours}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-1.5 py-5 text-[0.8125rem] text-white/50 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {company.legalName}. {m.footer.rights}
          </p>
          <p>
            {m.common.registryCode} {company.registryCode} · {m.common.vat} {company.vat}
          </p>
        </div>
      </div>
    </footer>
  );
}
