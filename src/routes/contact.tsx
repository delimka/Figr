import type { ReactNode } from 'react';
import { ArrowUpRight, Building2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { FacebookIcon } from '@/components/layout/icons';
import { FaqSection } from '@/components/sections/blocks';
import { InquiryForm } from '@/components/sections/inquiry-form';
import { PageHero, Section } from '@/components/sections/primitives';
import { company } from '@/lib/company';
import { useSite } from '@/lib/use-site';
import { hyphenate } from '@/lib/hyphenate';

function DetailRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-4 py-5">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/15 text-brand-ink">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-sm text-muted-foreground">{label}</p>
        <div className="mt-1 text-[0.9375rem] font-medium">{children}</div>
      </div>
    </div>
  );
}

export function ContactPage() {
  const { m } = useSite();
  const c = m.contact;
  return (
    <>
      <PageHero crumbs={[{ label: m.nav.contact }]} eyebrow={c.eyebrow} title={c.title} lead={c.lead} />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <aside>
            <h2 className="text-2xl font-semibold">{hyphenate(c.detailsTitle)}</h2>
            <div className="mt-4 divide-y border-y">
              <DetailRow icon={<Phone className="size-5" aria-hidden="true" />} label={m.common.phone}>
                <a href={company.phoneHref} className="font-display text-xl font-semibold hover:text-brand-ink">
                  {company.phone}
                </a>
              </DetailRow>
              <DetailRow icon={<Mail className="size-5" aria-hidden="true" />} label={m.common.email}>
                <a href={`mailto:${company.email}`} className="break-all hover:text-brand-ink">
                  {company.email}
                </a>
              </DetailRow>
              <DetailRow icon={<MapPin className="size-5" aria-hidden="true" />} label={m.common.address}>
                <address className="not-italic">
                  {company.address.street}, {company.address.locality}
                  <br />
                  {company.address.postalCode} {company.address.region}
                </address>
                <a
                  href={company.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink hover:underline"
                >
                  {m.common.directions}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </DetailRow>
              <DetailRow icon={<Clock className="size-5" aria-hidden="true" />} label={m.common.hoursLabel}>
                {m.common.hours}
                <span className="block font-normal text-muted-foreground">{m.common.weekend}</span>
              </DetailRow>
              <DetailRow icon={<Building2 className="size-5" aria-hidden="true" />} label={m.common.companyDetails}>
                {company.legalName}
                <span className="block font-normal text-muted-foreground">
                  {m.common.registryCode}: {company.registryCode}
                </span>
                <span className="block font-normal text-muted-foreground">
                  {m.common.vat}: {company.vat}
                </span>
              </DetailRow>
            </div>
            <a
              href={company.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2.5 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <FacebookIcon className="size-5" />
              {m.footer.facebook}
            </a>
          </aside>

          <div className="rounded-md border bg-card p-6 shadow-sm sm:p-8 lg:p-10">
            <h2 className="text-2xl font-semibold">{hyphenate(c.formTitle)}</h2>
            <p className="mt-2 mb-8 leading-relaxed text-muted-foreground">{c.formLead}</p>
            <InquiryForm />
          </div>
        </div>
      </Section>

      <FaqSection tone="muted" />
    </>
  );
}
