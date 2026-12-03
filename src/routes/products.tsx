import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CheckList, CtaBand, FaqSection } from '@/components/sections/blocks';
import { ProductCard } from '@/components/sections/cards';
import { PhotoGrid } from '@/components/sections/gallery';
import { FeaturePhoto, PageHero, Photo, Section, SectionHeading } from '@/components/sections/primitives';
import { productMedia } from '@/lib/catalog';
import { company } from '@/lib/company';
import { paths, productIds, productSlugs, type ProductId } from '@/lib/routes';
import { useSite } from '@/lib/use-site';
import { cn } from '@/lib/utils';
import { NotFoundPage } from './not-found';
import { hyphenate } from '@/lib/hyphenate';

function SpecTable({ specs, className }: { specs: string[][]; className?: string }) {
  return (
    <dl className={cn('divide-y rounded-md border bg-card', className)}>
      {specs.map(([label, value]) => (
        <div key={label} className="grid gap-1 px-5 py-4 sm:grid-cols-[0.9fr_1.1fr] sm:gap-6">
          <dt className="text-sm text-muted-foreground">{label}</dt>
          <dd className="text-[0.9375rem] font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ProductsPage() {
  const { m, href } = useSite();
  const p = m.products;
  return (
    <>
      <PageHero crumbs={[{ label: m.nav.products }]} eyebrow={p.eyebrow} title={p.title} lead={p.lead} />

      <Section>
        <div className="grid gap-20 lg:gap-28">
          {productIds.map((id, index) => {
            const item = p.items[id];
            const cover = productMedia[id].cover;
            return (
              <article key={id} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <Link
                  to={href(paths.product(id))}
                  className={cn('group block overflow-hidden rounded-md bg-muted', index % 2 === 1 && 'lg:order-2')}
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <Photo
                    id={cover}
                    alt=""
                    sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw"
                    className="aspect-[4/3] w-full transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>
                <div>
                  <span className="font-display text-sm font-semibold text-brand-ink tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                    <Link to={href(paths.product(id))} className="hover:text-brand-ink">
                      {hyphenate(item.name)}
                    </Link>
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{item.lead}</p>
                  <SpecTable specs={item.specs.slice(0, 3)} className="mt-8" />
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button asChild variant="dark">
                      <Link to={href(paths.product(id))}>
                        {m.common.viewDetails}
                        <ArrowRight aria-hidden="true" />
                      </Link>
                    </Button>
                    <Button asChild variant="outline">
                      <Link to={`${href(paths.contact)}?topic=${id}`}>{m.common.requestQuote}</Link>
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <Section tone="dark">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <h2 className="text-3xl leading-tight font-semibold sm:text-4xl">{hyphenate(p.customTitle)}</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70">{p.customText}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <Button asChild size="lg">
              <Link to={href(paths.contact)}>
                {m.common.requestQuote}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outlineLight">
              <a href={company.phoneHref}>
                <Phone aria-hidden="true" />
                {company.phone}
              </a>
            </Button>
          </div>
        </div>
      </Section>

      <FaqSection />
      <CtaBand />
    </>
  );
}

export function ProductPage() {
  const { slug } = useParams();
  const id = (Object.keys(productSlugs) as ProductId[]).find((key) => productSlugs[key] === slug);
  if (!id) return <NotFoundPage />;
  return <ProductDetail id={id} />;
}

function ProductDetail({ id }: { id: ProductId }) {
  const { m, href } = useSite();
  const p = m.products;
  const item = p.items[id];
  const media = productMedia[id];
  const related = productIds.filter((other) => other !== id);

  return (
    <>
      <PageHero
        crumbs={[{ label: m.nav.products, to: href(paths.products) }, { label: item.name }]}
        eyebrow={p.eyebrow}
        title={item.name}
        lead={item.lead}
        aside={<FeaturePhoto id={media.cover} alt={m.photos[media.cover]} priority />}
      >
        <ul className="mt-7 flex flex-wrap gap-2" aria-label={p.keySpecs}>
          {item.highlights.map((highlight) => (
            <li key={highlight} className="rounded-sm border bg-background px-3 py-1.5 text-sm font-medium">
              {highlight}
            </li>
          ))}
        </ul>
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
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <h2 className="text-2xl font-semibold sm:text-3xl">{hyphenate(p.overviewTitle)}</h2>
            <div className="prose-figr mt-6 text-lg leading-relaxed text-muted-foreground">
              {item.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <h3 className="mt-12 text-lg font-semibold">{hyphenate(p.applicationsTitle)}</h3>
            <CheckList items={item.applications} className="mt-5 sm:grid-cols-2" />
          </div>
          <div>
            <h2 className="text-2xl font-semibold sm:text-3xl">{hyphenate(p.specsTitle)}</h2>
            <SpecTable specs={item.specs} className="mt-6" />
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading title={p.typesTitle} />
        <div className={cn('grid gap-5 sm:grid-cols-2', item.types.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3')}>
          {item.types.map((type, index) => (
            <article key={type.title} className="rounded-md border bg-card p-7">
              <span className="font-display text-sm font-semibold text-brand-ink tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{hyphenate(type.title)}</h3>
              <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted-foreground">{type.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <SectionHeading title={p.photosTitle} className="mb-8 md:mb-8" />
            <PhotoGrid items={media.photos.map((photo) => ({ id: photo }))} className="lg:grid-cols-2" />
          </div>
          <aside className="blueprint self-start rounded-md bg-steel-900 p-8 text-white lg:sticky lg:top-28 lg:p-10">
            <h2 className="text-2xl leading-tight font-semibold">{hyphenate(p.checklistTitle)}</h2>
            <CheckList items={item.checklist} dark className="mt-7" />
            <p className="mt-7 text-sm leading-relaxed text-white/60">{p.checklistNote}</p>
            <Button asChild className="mt-8 w-full" size="lg">
              <Link to={`${href(paths.contact)}?topic=${id}`}>
                {m.common.requestQuote}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </aside>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading title={p.relatedTitle} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((other) => (
            <ProductCard key={other} id={other} />
          ))}
        </div>
      </Section>

      <CtaBand topic={id} />
    </>
  );
}
