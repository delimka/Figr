import type { PhotoId, RealPhotoId } from './photos';
import type { ProductId, ServiceId } from './routes';

export const productMedia: Record<ProductId, { cover: PhotoId; photos: PhotoId[] }> = {
  jib: { cover: 'jib-crane-column', photos: ['jib-crane-column', 'jib-crane-drawing'] },
  gantry: { cover: 'gantry-crane-yard', photos: ['gantry-crane-yard', 'hall-support-columns', 'steel-frame-delivery'] },
  beams: {
    cover: 'lifting-clamp-2000',
    photos: ['lifting-clamp-2000', 'lifting-frame-loading', 'lifting-beams-packed', 'steel-components-pallets'],
  },
  overhead: {
    cover: 'crane-girder-hoist',
    photos: [
      'overhead-cranes-load-test',
      'overhead-crane-installation',
      'overhead-crane-hall',
      'girder-10t-hoist',
      'double-girder-crane',
    ],
  },
};

export const serviceMedia: Record<ServiceId, { cover: PhotoId; photos: PhotoId[] }> = {
  metalwork: {
    cover: 'girders-workshop',
    photos: ['girder-fabrication', 'workshop-steel-beams', 'welding', 'grinding-sparks'],
  },
  installation: {
    cover: 'overhead-crane-installation',
    photos: [
      'steel-structure-installation',
      'overhead-crane-scissor-lift',
      'girder-unloading-crane-truck',
      'hall-support-columns',
    ],
  },
  inspection: {
    cover: 'overhead-cranes-load-test',
    photos: ['girder-10t-hoist', 'overhead-crane-roof', 'inspection-hands'],
  },
};

export const galleryCategories = ['cranes', 'beams', 'fabrication', 'installation'] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

export const gallery: { id: RealPhotoId; category: GalleryCategory }[] = [
  { id: 'overhead-cranes-load-test', category: 'cranes' },
  { id: 'overhead-crane-installation', category: 'installation' },
  { id: 'lifting-clamp-2000', category: 'beams' },
  { id: 'girders-workshop', category: 'fabrication' },
  { id: 'jib-crane-column', category: 'cranes' },
  { id: 'steel-structure-installation', category: 'installation' },
  { id: 'overhead-crane-hall', category: 'cranes' },
  { id: 'lifting-frame-loading', category: 'beams' },
  { id: 'girder-fabrication', category: 'fabrication' },
  { id: 'crane-girder-hoist', category: 'cranes' },
  { id: 'steel-frame-delivery', category: 'installation' },
  { id: 'lifting-beams-packed', category: 'beams' },
  { id: 'workshop-steel-beams', category: 'fabrication' },
  { id: 'girder-10t-hoist', category: 'cranes' },
  { id: 'girder-unloading-crane-truck', category: 'installation' },
  { id: 'steel-components-pallets', category: 'beams' },
  { id: 'overhead-crane-roof', category: 'cranes' },
  { id: 'hall-support-columns', category: 'installation' },
  { id: 'overhead-crane-scissor-lift', category: 'cranes' },
  { id: 'girder-unloading', category: 'installation' },
  { id: 'girders-on-trailer', category: 'installation' },
  { id: 'girder-transport', category: 'installation' },
  { id: 'girder-packed-winter', category: 'installation' },
  { id: 'girder-packed-yard', category: 'installation' },
];
