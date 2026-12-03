// Company facts published on figr.ee. Keep this file as the single source of truth.
const addressLine = 'Pärnu mnt 560, Laagri, 76505 Harju maakond';

export const company = {
  legalName: 'FIGR OÜ',
  brand: 'FIGR',
  motto: 'Fight Against Gravity',
  founded: 2006,
  phone: '+372 52 66 828',
  phoneHref: 'tel:+3725266828',
  email: 'pavel.pissarenko@figr.ee',
  address: {
    street: 'Pärnu mnt 560',
    locality: 'Laagri',
    postalCode: '76505',
    region: 'Harju maakond',
    country: 'EE',
    line: addressLine,
  },
  registryCode: '11310198',
  vat: 'EE101094601',
  hours: { opens: '08:00', closes: '17:00' },
  facebook: 'https://www.facebook.com/p/FIGR-O%C3%9C-100063588005248/',
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`FIGR OÜ, ${addressLine}`)}`,
} as const;
