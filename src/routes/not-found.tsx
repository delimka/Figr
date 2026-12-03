import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import markUrl from '@/assets/brand/mark.svg';
import { paths } from '@/lib/routes';
import { useSite } from '@/lib/use-site';
import { hyphenate } from '@/lib/hyphenate';

export function NotFoundPage() {
  const { m, href } = useSite();
  const n = m.notFound;
  return (
    <section className="blueprint-light bg-muted/60">
      <div className="container-site flex min-h-[60svh] flex-col items-center justify-center py-24 text-center">
        <img src={markUrl} alt="" aria-hidden="true" width={112} height={112} className="size-20" />
        <p className="eyebrow mt-8 justify-center">{n.eyebrow}</p>
        <h1 className="mt-5 text-4xl font-semibold sm:text-5xl">{hyphenate(n.title)}</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">{n.text}</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" variant="dark">
            <Link to={href()}>{n.home}</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to={href(paths.products)}>
              {n.products}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
