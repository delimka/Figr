import { useCallback, useRef, useState, type MouseEvent, type TouchEvent } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { getPhoto, isRealPhoto, type PhotoId } from '@/lib/photos';
import { useSite } from '@/lib/use-site';

/** Full-screen photo viewer. Loaded on demand the first time a photo is opened. */
export default function Lightbox({
  items,
  start,
  onClose,
}: {
  items: { id: PhotoId }[];
  start: number;
  onClose: () => void;
}) {
  const { m } = useSite();
  const [current, setCurrent] = useState(start);

  const setApi = useCallback((api: CarouselApi) => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    api.on('select', () => setCurrent(api.selectedScrollSnap()));
  }, []);

  const active = items[Math.min(current, items.length - 1)];

  // The viewer fills the screen, so "outside" means the empty space around the photo and controls.
  // Embla swallows the click that ends a swipe, so changing photos never closes the viewer.
  const closeOnBackdrop = (event: MouseEvent<HTMLElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  // Swipe down to close on touch screens.
  const touchStart = useRef<{ x: number; y: number; time: number } | null>(null);
  const onTouchStart = (event: TouchEvent) => {
    const touch = event.touches[0];
    touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY, time: Date.now() } : null;
  };
  const onTouchEnd = (event: TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    const touch = event.changedTouches[0];
    if (!start || !touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (dy > 90 && Math.abs(dy) > Math.abs(dx) * 1.5 && Date.now() - start.time < 700) onClose();
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="flex h-svh max-w-none flex-col text-white"
        aria-describedby="lightbox-caption"
        onClick={closeOnBackdrop}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <DialogTitle className="sr-only">{m.gallery.viewer}</DialogTitle>
        <div className="flex items-start justify-between gap-6 px-4 pt-4 sm:px-6" onClick={closeOnBackdrop}>
          <div className="min-w-0 pt-2">
            <p className="font-display text-sm text-white/60 tabular-nums">
              {m.common.photoCounter(current + 1, items.length)}
            </p>
            <DialogDescription id="lightbox-caption" className="mt-1 text-base font-medium text-white sm:text-lg">
              {active ? m.photos[active.id] : ''}
              {active && !isRealPhoto(active.id) && (
                <span className="ml-2 text-sm font-normal text-white/50">({m.common.stockNote})</span>
              )}
            </DialogDescription>
          </div>
          <DialogClose asChild>
            <Button variant="ghostLight" size="icon" aria-label={m.common.close}>
              <X className="size-6" aria-hidden="true" />
            </Button>
          </DialogClose>
        </div>

        <Carousel
          opts={{ startIndex: start, loop: items.length > 1 }}
          setApi={setApi}
          className="flex min-h-0 flex-1 flex-col"
          aria-label={m.gallery.viewer}
        >
          <CarouselContent className="ml-0 h-full" onClick={closeOnBackdrop}>
            {items.map((item) => {
              const photo = getPhoto(item.id);
              return (
                <CarouselItem
                  key={item.id}
                  className="flex h-full cursor-zoom-out items-center justify-center p-4 sm:p-8"
                  onClick={closeOnBackdrop}
                >
                  <img
                    src={photo.src}
                    srcSet={photo.srcSet}
                    sizes="100vw"
                    width={photo.width}
                    height={photo.height}
                    alt={m.photos[item.id]}
                    className="max-h-full w-auto max-w-full cursor-default rounded-sm object-contain"
                    draggable={false}
                  />
                </CarouselItem>
              );
            })}
          </CarouselContent>
          {items.length > 1 && (
            <div className="flex items-center justify-center gap-3 pb-6" onClick={closeOnBackdrop}>
              <CarouselPrevious
                label={m.common.previous}
                className="border-white/20 bg-white/5 text-white hover:border-white/50 hover:bg-white/10 disabled:opacity-30"
              />
              <CarouselNext
                label={m.common.next}
                className="border-white/20 bg-white/5 text-white hover:border-white/50 hover:bg-white/10 disabled:opacity-30"
              />
            </div>
          )}
        </Carousel>
      </DialogContent>
    </Dialog>
  );
}
