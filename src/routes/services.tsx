import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { serviceIcons } from '@/components/layout/icons';
import { CheckList, CtaBand, ProcessSteps, Qualifications } from '@/components/sections/blocks';
import { ServiceCard } from '@/components/sections/cards';
import { PhotoGrid } from '@/components/sections/gallery';
import { FeaturePhoto, PageHero, Photo, Section, SectionHeading } from '@/components/sections/primitives';
import { serviceMedia } from '@/lib/catalog';
import { company } from '@/lib/company';
import { paths, serviceIds, serviceSlugs, type ServiceId } from '@/lib/routes';
import { useSite } from '@/lib/use-site';
import { cn } from '@/lib/utils';
import { NotFoundPage } from './not-found';
import { hyphenate } from '@/lib/hyphenate';

export function ServicesPage() {
  const { m, href } = useSite();
  const s = m.services;
  return (
    <>
      <PageHero crumbs={[{ label: m.nav.services }]} eyebrow={s.eyebrow} title={s.title} lead={s.lead} />

      <Section>
        <div className="grid gap-20 lg:gap-28">
          {serviceIds.map((id, index) => {
            const item = s.items[id];
            const Icon = serviceIcons[id];
            return (
              <article key={id} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <Link
                  to={href(paths.service(id))}
                  className={cn('group block overflow-hidden rounded-md bg-muted', index % 2 === 1 && 'lg:order-2')}
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <Photo
                    id={serviceMedia[id].cover}
                    alt=""
                    sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw"
                    className="aspect-[4/3] w-full transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>
                <div>
                  <span className="flex size-12 items-center justify-center rounded-md bg-primary text-primary-foreground">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-6 text-3xl font-semibold sm:text-4xl">
                    <Link to={href(paths.service(id))} className="hover:text-brand-ink">
                      {hyphenate(item.name)}
                    </Link>
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{item.lead}</p>
                  <CheckList items={item.included.slice(0, 4)} className="mt-8 sm:grid-cols-2" />
                  <Button asChild variant="dark" className="mt-9">
                    <Link to={href(paths.service(id))}>
                      {m.common.viewDetails}
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <ProcessSteps tone="muted" />
      <Qualifications />
      <CtaBand />
    </>
  );
}

export function ServicePage() {
  const { slug } = useParams();
  const id = (Object.keys(serviceSlugs) as ServiceId[]).find((key) => serviceSlugs[key] === slug);
  if (!id) return <NotFoundPage />;
  return <ServiceDetail id={id} />;
}

function ServiceDetail({ id }: { id: ServiceId }) {
  const { m, href } = useSite();
  const s = m.services;
  const item = s.items[id];
  const media = serviceMedia[id];
  const related = serviceIds.filter((other) => other !== id);

  return (
    <>
      <PageHero
        crumbs={[{ label: m.nav.services, to: href(paths.services) }, { label: item.name }]}
        eyebrow={s.eyebrow}
        title={item.name}
        lead={item.lead}
        aside={<FeaturePhoto id={media.cover} alt={m.photos[media.cover]} priority />}
      >
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link to={`${href(paths.contact)}?topic=${id}`}>
              {m.common.requestQuote}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={company.phoneHref}>
              <Phone aria-hidden="true" />
              {company.phone}
            </a>
          </Button>
        </div>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <div className="prose-figr text-lg leading-relaxed text-muted-foreground">
              {item.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ul className="mt-10 grid gap-4 sm:grid-cols-3">
              {item.highlights.map((highlight) => (
                <li key={highlight.title} className="border-t-2 border-brand pt-4">
                  <h3 className="font-semibold">{hyphenate(highlight.title)}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{highlight.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-md border bg-muted/60 p-7 lg:p-9">
            <h2 className="text-xl font-semibold">{hyphenate(s.includedTitle)}</h2>
            <CheckList items={item.included} className="mt-6" />
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading title={s.photosTitle} />
        <PhotoGrid
          items={media.photos.map((photo) => ({ id: photo }))}
          className={media.photos.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}
        />
      </Section>

      <ProcessSteps />

      <Section tone="muted">
        <SectionHeading title={s.relatedTitle} />
        <div className="grid gap-5 md:grid-cols-2">
          {related.map((other) => (
            <ServiceCard key={other} id={other} />
          ))}
        </div>
      </Section>

      <CtaBand topic={id} />
    </>
  );
}
