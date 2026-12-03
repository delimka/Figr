import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { serviceIcons } from '@/components/layout/icons';
import { productMedia } from '@/lib/catalog';
import { paths, type ProductId, type ServiceId } from '@/lib/routes';
import { useSite } from '@/lib/use-site';
import { cn } from '@/lib/utils';
import { Photo } from './primitives';
import { hyphenate } from '@/lib/hyphenate';

export function ProductCard({ id, className }: { id: ProductId; className?: string }) {
  const { m, href } = useSite();
  const item = m.products.items[id];
  return (
    <Link
      to={href(paths.product(id))}
      className={cn(
        'group flex flex-col overflow-hidden rounded-md border bg-card transition-[border-color,box-shadow,transform] hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-xl hover:shadow-steel-950/10',
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Photo
          id={productMedia[id].cover}
          alt={m.photos[productMedia[id].cover]}
          sizes="(min-width: 1280px) 300px, (min-width: 640px) 50vw, 100vw"
          className="size-full transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold">{hyphenate(item.name)}</h3>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{item.short}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {item.highlights.map((highlight) => (
            <li key={highlight} className="rounded-sm bg-muted px-2 py-1 text-xs font-medium text-foreground/80">
              {highlight}
            </li>
          ))}
        </ul>
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-brand-ink">
          {m.common.learnMore}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export function ServiceCard({ id, dark = false }: { id: ServiceId; dark?: boolean }) {
  const { m, href } = useSite();
  const item = m.services.items[id];
  const Icon = serviceIcons[id];
  return (
    <Link
      to={href(paths.service(id))}
      className={cn(
        'group flex flex-col rounded-md border p-7 transition-[border-color,box-shadow,background-color] lg:p-8',
        dark
          ? 'border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]'
          : 'bg-card hover:border-foreground/20 hover:shadow-xl hover:shadow-steel-950/10',
      )}
    >
      <span className="flex size-12 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <Icon className="size-6" aria-hidden="true" />
      </span>
      <h3 className="mt-7 text-xl font-semibold">{hyphenate(item.name)}</h3>
      <p className={cn('mt-3 text-[0.9375rem] leading-relaxed', dark ? 'text-white/65' : 'text-muted-foreground')}>
        {item.lead}
      </p>
      <ul className="mt-6 grid gap-2.5">
        {item.included.slice(0, 3).map((line) => (
          <li key={line} className={cn('flex gap-2.5 text-sm', dark ? 'text-white/80' : 'text-foreground/85')}>
            <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
            {line}
          </li>
        ))}
      </ul>
      <span
        className={cn(
          'mt-auto inline-flex items-center gap-2 pt-8 text-sm font-semibold',
          dark ? 'text-brand' : 'text-brand-ink',
        )}
      >
        {m.common.learnMore}
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}
