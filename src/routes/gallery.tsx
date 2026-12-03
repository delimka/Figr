import { useState } from 'react';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { CtaBand } from '@/components/sections/blocks';
import { PhotoGrid } from '@/components/sections/gallery';
import { PageHero, Section } from '@/components/sections/primitives';
import { gallery, galleryCategories, type GalleryCategory } from '@/lib/catalog';
import { useSite } from '@/lib/use-site';

type Filter = 'all' | GalleryCategory;

export function GalleryPage() {
  const { m } = useSite();
  const g = m.gallery;
  const [filter, setFilter] = useState<Filter>('all');
  const items = gallery.filter((item) => filter === 'all' || item.category === filter);
  const filters: Filter[] = ['all', ...galleryCategories];

  return (
    <>
      <PageHero crumbs={[{ label: m.nav.gallery }]} eyebrow={g.eyebrow} title={g.title} lead={g.lead} />
      <Section>
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <ToggleGroup
            type="single"
            value={filter}
            onValueChange={(value) => value && setFilter(value as Filter)}
            aria-label={g.filterLabel}
          >
            {filters.map((value) => (
              <ToggleGroupItem key={value} value={value}>
                {g.filters[value]}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {g.count(items.length)}
          </p>
        </div>
        <PhotoGrid key={filter} items={items} layout="masonry" />
      </Section>
      <CtaBand />
    </>
  );
}
