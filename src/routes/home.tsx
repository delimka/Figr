import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Compass, ShieldCheck, Ruler, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CtaBand, ProcessSteps, Qualifications } from '@/components/sections/blocks';
import { ProductCard, ServiceCard } from '@/components/sections/cards';
import { Photo, Section, SectionHeading } from '@/components/sections/primitives';
import { WeldingScene } from '@/components/sections/welding-scene';
import type { RealPhotoId } from '@/lib/photos';
import { paths, productIds, serviceIds } from '@/lib/routes';
import { useSite } from '@/lib/use-site';
import { cn } from '@/lib/utils';
import { hyphenate } from '@/lib/hyphenate';

function Hero() {
  const { m, href } = useSite();
  const hero = m.home.hero;
  const arcAnchor = useRef<HTMLDivElement>(null);
  return (
    <section className="relative isolate overflow-hidden bg-steel-950 text-white">
      <div className="relative isolate">
        <WeldingScene anchor={arcAnchor} />
        {/* Keeps the copy readable when sparks fly behind it. */}
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-steel-950/90 via-steel-950/40 to-transparent max-lg:hidden"
          aria-hidden="true"
        />

        <div className="container-site grid lg:min-h-[min(46rem,calc(100svh-7rem))] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-10">
          <div className="flex flex-col justify-center pt-8 pb-14 sm:pt-10 lg:py-24">
            <p className="eyebrow eyebrow-light">{hero.eyebrow}</p>
            <h1 className="mt-6 max-w-[15ch] text-[2.375rem] leading-[1.02] font-semibold sm:text-6xl lg:text-7xl">
              {hyphenate(hero.title)}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl sm:leading-relaxed">
              {hero.lead}
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link to={href(paths.contact)}>
                  {hero.primary}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outlineLight">
                <Link to={href(paths.products)}>{hero.secondary}</Link>
              </Button>
            </div>
          </div>
          {/* The welding scene is anchored here: a band above the copy on phones and tablets, the right column on desktops. */}
          <div
            ref={arcAnchor}
            aria-hidden="true"
            className="order-first -mx-5 h-[clamp(14rem,40svh,20rem)] sm:-mx-8 sm:h-[22rem] lg:order-none lg:mx-0 lg:h-auto"
          />
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-steel-950">
        <ul className="container-site grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {hero.badges.map((badge, index) => (
            <li
              key={badge}
              className={cn(
                'flex items-center gap-3 py-4 text-sm font-medium text-white/85 sm:py-5',
                index > 0 && 'border-t border-white/10 sm:border-t-0',
                index % 2 === 1 && 'sm:border-l sm:pl-6',
                index >= 2 && 'sm:border-t lg:border-t-0',
                index > 0 && 'lg:border-l lg:pl-6',
              )}
            >
              <Check className="size-4 shrink-0 text-brand" aria-hidden="true" />
              {badge}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Intro() {
  const { m, href } = useSite();
  const intro = m.home.intro;
  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <p className="eyebrow">{intro.eyebrow}</p>
          <h2 className="mt-4 text-[1.875rem] leading-[1.12] font-semibold sm:text-4xl lg:text-[2.625rem] lg:leading-[1.08]">
            {hyphenate(intro.title)}
          </h2>
          <div className="prose-figr mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {intro.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Button asChild variant="outline" className="mt-9">
            <Link to={href(paths.about)}>
              {intro.cta}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <dl className="grid content-start gap-px self-start overflow-hidden rounded-md border bg-border sm:grid-cols-2">
          {intro.facts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse gap-2 bg-background p-7">
              <dt className="text-[0.9375rem] leading-snug text-muted-foreground">{fact.label}</dt>
              <dd className="font-display text-3xl font-semibold tracking-tight lg:text-[2.25rem]">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

function Products() {
  const { m, href } = useSite();
  const s = m.home.products;
  return (
    <Section tone="muted">
      <SectionHeading
        eyebrow={s.eyebrow}
        title={s.title}
        lead={s.lead}
        action={
          <Button asChild variant="outline">
            <Link to={href(paths.products)}>
              {m.nav.allProducts}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        }
      />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {productIds.map((id) => (
          <ProductCard key={id} id={id} />
        ))}
      </div>
    </Section>
  );
}

const whyIcons = [Ruler, ShieldCheck, Compass, Wrench];

function WhyFigr() {
  const { m } = useSite();
  const why = m.home.why;
  return (
    <Section tone="dark">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow={why.eyebrow} title={why.title} dark className="mb-10 md:mb-10" />
          <Photo
            id="overhead-crane-installation"
            alt={m.photos['overhead-crane-installation']}
            sizes="(min-width: 1024px) 480px, 100vw"
            className="aspect-[16/10] w-full rounded-md"
          />
        </div>
        <ul className="grid gap-px self-start overflow-hidden rounded-md border border-white/10 bg-white/10 sm:grid-cols-2">
          {why.items.map((item, index) => {
            const Icon = whyIcons[index % whyIcons.length];
            return (
              <li key={item.title} className="flex flex-col bg-steel-900 p-7 lg:p-8">
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-md border border-white/10 bg-white/5 text-brand">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-sm text-white/40 tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-8 text-xl font-semibold">{hyphenate(item.title)}</h3>
                <p className="mt-3 leading-relaxed text-white/65">{item.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}

function Services() {
  const { m, href } = useSite();
  const s = m.home.services;
  return (
    <Section>
      <SectionHeading
        eyebrow={s.eyebrow}
        title={s.title}
        lead={s.lead}
        action={
          <Button asChild variant="outline">
            <Link to={href(paths.services)}>
              {m.nav.allServices}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        }
      />
      <div className="grid gap-5 lg:grid-cols-3">
        {serviceIds.map((id) => (
          <ServiceCard key={id} id={id} />
        ))}
      </div>
    </Section>
  );
}

const teaser: RealPhotoId[] = [
  'girders-workshop',
  'lifting-clamp-2000',
  'steel-structure-installation',
  'jib-crane-column',
  'girder-unloading-crane-truck',
];

function GalleryTeaser() {
  const { m, href } = useSite();
  const g = m.home.gallery;
  return (
    <Section tone="muted">
      <SectionHeading
        eyebrow={g.eyebrow}
        title={g.title}
        lead={g.lead}
        action={
          <Button asChild variant="dark">
            <Link to={href(paths.gallery)}>
              {g.cta}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        }
      />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:grid-rows-2">
        {teaser.map((id, index) => (
          <Link
            key={id}
            to={href(paths.gallery)}
            className={cn(
              'group relative overflow-hidden rounded-md bg-steel-900',
              index === 0 ? 'col-span-2 aspect-[4/3] lg:row-span-2 lg:aspect-auto' : 'aspect-square',
            )}
          >
            <Photo
              id={id}
              alt={m.photos[id]}
              sizes={index === 0 ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'}
              className="size-full transition-transform duration-500 group-hover:scale-[1.04]"
            />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-steel-950/85 to-transparent p-4 pt-12 text-sm font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              {m.photos[id]}
            </span>
          </Link>
        ))}
      </div>
    </Section>
  );
}

export function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Products />
      <WhyFigr />
      <Services />
      <ProcessSteps tone="muted" />
      <Qualifications />
      <GalleryTeaser />
      <CtaBand />
    </>
  );
}
