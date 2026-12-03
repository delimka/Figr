import { lazy, Suspense, useState } from 'react';
import { Expand } from 'lucide-react';
import { isRealPhoto, type PhotoId } from '@/lib/photos';
import { useSite } from '@/lib/use-site';
import { cn } from '@/lib/utils';
import { Photo } from './primitives';

export type GalleryItem = { id: PhotoId };

const Lightbox = lazy(() => import('./lightbox'));

/** Photo tiles that open a full-screen viewer. Masonry keeps natural proportions. */
export function PhotoGrid({
  items,
  layout = 'grid',
  className,
}: {
  items: GalleryItem[];
  layout?: 'grid' | 'masonry';
  className?: string;
}) {
  const { m } = useSite();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <ul
        className={cn(
          layout === 'masonry'
            ? 'columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4 [&>li]:break-inside-avoid'
            : 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3',
          className,
        )}
      >
        {items.map((item, index) => {
          const caption = m.photos[item.id];
          return (
            <li key={item.id}>
              <figure>
                <button
                  type="button"
                  onClick={() => setOpen(index)}
                  aria-label={m.gallery.open(caption)}
                  className="group relative block w-full cursor-zoom-in overflow-hidden rounded-md bg-muted"
                >
                  <Photo
                    id={item.id}
                    alt={caption}
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className={cn(
                      'w-full transition-transform duration-500 group-hover:scale-[1.03]',
                      layout === 'grid' ? 'aspect-[4/3]' : 'h-auto',
                    )}
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-steel-950/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
                  <span className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-md bg-steel-950/60 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Expand className="size-4" aria-hidden="true" />
                  </span>
                </button>
                <figcaption className="mt-2.5 text-sm leading-snug text-muted-foreground">
                  {caption}
                  {!isRealPhoto(item.id) && (
                    <span className="ml-1.5 text-xs text-muted-foreground/70">· {m.common.stockNote}</span>
                  )}
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
      {open !== null && (
        <Suspense fallback={null}>
          <Lightbox key={open} items={items} start={open} onClose={() => setOpen(null)} />
        </Suspense>
      )}
    </>
  );
}
