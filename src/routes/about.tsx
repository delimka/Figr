import { Link } from 'react-router-dom';
import { ArrowUpRight, HandHeart, KeySquare, PencilRuler } from 'lucide-react';
import { Button } from '@/components/ui/button';
import markUrl from '@/assets/brand/mark.svg';
import { CheckList, CtaBand } from '@/components/sections/blocks';
import { FeaturePhoto, PageHero, Photo, Section, SectionHeading } from '@/components/sections/primitives';
import { company } from '@/lib/company';
import { paths } from '@/lib/routes';
import { useSite } from '@/lib/use-site';
import { hyphenate } from '@/lib/hyphenate';

const advantageIcons = [KeySquare, PencilRuler, HandHeart];

export function AboutPage() {
  const { m, href } = useSite();
  const a = m.about;
  return (
    <>
      <PageHero
        crumbs={[{ label: m.nav.about }]}
        eyebrow={a.eyebrow}
        title={a.title}
        lead={a.lead}
        aside={<FeaturePhoto id="girders-workshop" alt={m.photos['girders-workshop']} priority />}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <h2 className="text-[1.875rem] leading-[1.12] font-semibold sm:text-4xl">{hyphenate(a.storyTitle)}</h2>
            <dl className="mt-10 grid gap-px overflow-hidden rounded-md border bg-border">
              {a.facts.map((fact) => (
                <div key={fact.label} className="flex flex-col-reverse gap-1.5 bg-background p-6">
                  <dt className="text-[0.9375rem] text-muted-foreground">{fact.label}</dt>
                  <dd className="font-display text-3xl font-semibold tracking-tight">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="prose-figr text-lg leading-relaxed text-muted-foreground lg:pt-2">
            {a.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="dark">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow={a.capabilityEyebrow} title={a.capabilityTitle} dark className="mb-8 md:mb-8" />
            <div className="prose-figr leading-relaxed text-white/70">
              {a.capability.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <CheckList items={a.licences} dark className="mt-7" />
          </div>
          <div className="grid gap-4 self-start sm:grid-cols-2">
            <Photo
              id="steel-structure-installation"
              alt={m.photos['steel-structure-installation']}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="aspect-[16/10] w-full rounded-md sm:col-span-2"
            />
            <Photo
              id="workshop-steel-beams"
              alt={m.photos['workshop-steel-beams']}
              sizes="(min-width: 1024px) 280px, 50vw"
              className="aspect-square w-full rounded-md"
            />
            <Photo
              id="welding"
              alt={m.photos.welding}
              sizes="(min-width: 1024px) 280px, 50vw"
              className="aspect-square w-full rounded-md"
            />
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow={a.advantagesEyebrow} title={a.advantagesTitle} />
        <div className="grid gap-5 lg:grid-cols-3">
          {a.advantages.map((advantage, index) => {
            const Icon = advantageIcons[index % advantageIcons.length];
            return (
              <article key={advantage.title} className="rounded-md border bg-card p-7 lg:p-8">
                <span className="flex size-12 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-7 text-xl font-semibold">{hyphenate(advantage.title)}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{advantage.text}</p>
              </article>
            );
          })}
        </div>
      </Section>

      <section className="relative isolate overflow-hidden bg-steel-950 text-white">
        <img
          src={markUrl}
          alt=""
          aria-hidden="true"
          width={112}
          height={112}
          className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-[42rem] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[0.06]"
        />
        <div className="container-site section-y text-center">
          <p className="eyebrow eyebrow-light justify-center">{a.mottoEyebrow}</p>
          <h2 className="mt-6 text-4xl font-semibold sm:text-6xl lg:text-7xl">
            <span className="text-brand">“</span>
            {hyphenate(a.mottoTitle)}
            <span className="text-brand">”</span>
          </h2>
          <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-white/70 sm:text-xl sm:leading-relaxed">
            {a.motto}
          </p>
        </div>
      </section>

      <Section tone="muted">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Photo
            id="hall-support-columns"
            alt={m.photos['hall-support-columns']}
            sizes="(min-width: 1024px) 600px, 100vw"
            className="aspect-[4/3] w-full rounded-md"
          />
          <div>
            <h2 className="text-3xl font-semibold sm:text-4xl">{hyphenate(a.locationTitle)}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{a.locationText}</p>
            <address className="mt-8 rounded-md border bg-background p-6 text-[0.9375rem] leading-relaxed not-italic">
              <strong className="block text-base">{company.legalName}</strong>
              {company.address.line}
              <br />
              {m.common.hours}
            </address>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild variant="dark">
                <a href={company.mapsUrl} target="_blank" rel="noopener noreferrer">
                  {m.common.directions}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline">
                <Link to={href(paths.contact)}>{m.nav.contact}</Link>
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
