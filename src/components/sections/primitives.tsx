import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { getPhoto, type PhotoId } from '@/lib/photos';
import { useSite } from '@/lib/use-site';
import { cn } from '@/lib/utils';
import { hyphenate } from '@/lib/hyphenate';

type Tone = 'default' | 'muted' | 'dark';

const toneClass: Record<Tone, string> = {
  default: 'bg-background',
  muted: 'bg-muted',
  dark: 'blueprint bg-steel-900 text-white',
};

/** Every content block uses the same container width and vertical rhythm. */
export function Section({
  tone = 'default',
  className,
  containerClassName,
  children,
  ...props
}: {
  tone?: Tone;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
} & React.ComponentProps<'section'>) {
  return (
    <section className={cn('section-y', toneClass[tone], className)} {...props}>
      <div className={cn('container-site', containerClassName)}>{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  action,
  align = 'left',
  dark = false,
  as: Heading = 'h2',
  className,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  action?: ReactNode;
  align?: 'left' | 'center';
  dark?: boolean;
  as?: 'h1' | 'h2';
  className?: string;
}) {
  return (
    <div
      className={cn(
        'mb-12 flex flex-col gap-6 md:mb-14',
        action && 'lg:flex-row lg:items-end lg:justify-between',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      <div className={cn('max-w-3xl', align === 'center' && 'mx-auto')}>
        {eyebrow && <p className={cn('eyebrow', dark && 'eyebrow-light')}>{eyebrow}</p>}
        <Heading
          className={cn(
            'mt-4 text-[1.875rem] leading-[1.12] font-semibold sm:text-4xl lg:text-[2.625rem] lg:leading-[1.08]',
            !eyebrow && 'mt-0',
          )}
        >
          {hyphenate(title)}
        </Heading>
        {lead && (
          <p className={cn('mt-5 text-lg leading-relaxed', dark ? 'text-white/70' : 'text-muted-foreground')}>{lead}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function Photo({
  id,
  alt,
  sizes,
  className,
  priority = false,
}: {
  id: PhotoId;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  const photo = getPhoto(id);
  return (
    <img
      src={photo.src}
      srcSet={photo.srcSet}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={cn('object-cover', className)}
    />
  );
}

export type Crumb = { label: string; to?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const { m, href } = useSite();
  const all: Crumb[] = [{ label: m.nav.home, to: href() }, ...items];
  return (
    <Breadcrumb aria-label={m.nav.breadcrumb}>
      <BreadcrumbList>
        {all.map((item, index) => (
          // The separator is its own list item: a <li> inside a <li> is invalid HTML and breaks hydration.
          <Fragment key={`${item.label}-${index}`}>
            {index > 0 && <BreadcrumbSeparator />}
            <BreadcrumbItem>
              {item.to && index < all.length - 1 ? (
                <BreadcrumbLink asChild>
                  <Link to={item.to}>{item.label}</Link>
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage>{item.label}</BreadcrumbPage>
              )}
            </BreadcrumbItem>
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}

/** Header for inner pages: breadcrumbs, title, lead and an optional image or aside. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  children,
  aside,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  lead?: string;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="blueprint-light relative border-b bg-muted/70">
      <div className="container-site py-10 md:py-14 lg:py-16">
        <Breadcrumbs items={crumbs} />
        <div
          className={cn(
            'mt-10 grid gap-10 md:mt-12',
            aside && 'lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14',
          )}
        >
          <div className="max-w-3xl">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-5 text-[2.125rem] leading-[1.06] font-semibold sm:text-5xl lg:text-[3.5rem] lg:leading-[1.04]">
              {hyphenate(title)}
            </h1>
            {lead && (
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl sm:leading-relaxed">{lead}</p>
            )}
            {children}
          </div>
          {aside}
        </div>
      </div>
    </section>
  );
}

/** Framed photo with a thin orange corner — used next to page headings. */
export function FeaturePhoto({
  id,
  alt,
  priority,
  className,
}: {
  id: PhotoId;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={cn('relative', className)}>
      <div
        className="absolute -top-3 -right-3 hidden size-24 border-t-2 border-r-2 border-brand sm:block"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-3 -left-3 hidden size-24 border-b-2 border-l-2 border-brand sm:block"
        aria-hidden="true"
      />
      <Photo
        id={id}
        alt={alt}
        priority={priority}
        sizes="(min-width: 1280px) 560px, (min-width: 1024px) 45vw, 100vw"
        className="relative aspect-[4/3] w-full rounded-md shadow-xl shadow-steel-950/15"
      />
    </div>
  );
}
