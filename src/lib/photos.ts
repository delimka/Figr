// Responsive images: vite-imagetools creates WebP variants at build time (never upscaled).
type ImageVariant = { src: string; width: number; height: number };

export type Photo = { src: string; srcSet: string; width: number; height: number };

// Glob options must be literal objects, so the query is repeated on purpose.
const realFiles = import.meta.glob<ImageVariant[]>('../assets/photos/*.webp', {
  eager: true,
  import: 'default',
  query: { w: '480;800;1200;1800', format: 'webp', as: 'metadata' },
});
const stockFiles = import.meta.glob<ImageVariant[]>('../assets/stock/*.{webp,jpg}', {
  eager: true,
  import: 'default',
  query: { w: '480;800;1200;1800', format: 'webp', as: 'metadata' },
});

/** Photos from FIGR's own projects (shown in the gallery). */
export const realPhotoIds = [
  'overhead-cranes-load-test',
  'overhead-crane-hall',
  'overhead-crane-roof',
  'crane-girder-hoist',
  'girder-10t-hoist',
  'overhead-crane-scissor-lift',
  'jib-crane-column',
  'lifting-clamp-2000',
  'lifting-frame-loading',
  'lifting-beams-packed',
  'steel-components-pallets',
  'girders-workshop',
  'girder-fabrication',
  'workshop-steel-beams',
  'overhead-crane-installation',
  'steel-structure-installation',
  'hall-support-columns',
  'steel-frame-delivery',
  'girder-unloading-crane-truck',
  'girder-unloading',
  'girders-on-trailer',
  'girder-transport',
  'girder-packed-winter',
  'girder-packed-yard',
] as const;

/** Licensed stock images used for illustration, never presented as FIGR projects. */
export const stockPhotoIds = [
  'gantry-crane-yard',
  'double-girder-crane',
  'overhead-crane-bright-hall',
  'jib-crane-drawing',
  'welding',
  'grinding-sparks',
  'grinding-sparks-wide',
  'inspection-hands',
  'fabrication-hall',
  'crane-girder-panorama',
  'cranes-dusk',
] as const;

export type RealPhotoId = (typeof realPhotoIds)[number];
export type StockPhotoId = (typeof stockPhotoIds)[number];
export type PhotoId = RealPhotoId | StockPhotoId;

function toPhoto(variants: ImageVariant[] | ImageVariant): Photo {
  const list = (Array.isArray(variants) ? variants : [variants]).slice().sort((a, b) => a.width - b.width);
  const unique = list.filter((item, index) => index === 0 || item.width !== list[index - 1].width);
  const largest = unique[unique.length - 1];
  return {
    src: largest.src,
    srcSet: unique.map((item) => `${item.src} ${item.width}w`).join(', '),
    width: largest.width,
    height: largest.height,
  };
}

const library = new Map<string, Photo>();
for (const [file, variants] of Object.entries({ ...realFiles, ...stockFiles })) {
  const id = file
    .split('/')
    .pop()!
    .replace(/\.(webp|jpg)$/, '');
  library.set(id, toPhoto(variants));
}

export function getPhoto(id: PhotoId): Photo {
  const found = library.get(id);
  if (!found) throw new Error(`Photo "${id}" is missing from src/assets.`);
  return found;
}

export function isRealPhoto(id: PhotoId): id is RealPhotoId {
  return (realPhotoIds as readonly string[]).includes(id);
}
