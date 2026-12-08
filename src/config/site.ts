/**
 * Osnovni podaci o salonu. Izvor: Fresha profil i Instagram bio (decembar 2026).
 * Kad se nesto promeni (telefon, radno vreme...), menja se samo ovde.
 */
export const site = {
  name: 'The Barber Gus',
  shortName: 'Barber Gus',
  tagline: 'Iz Dubaija u Novi Sad',
  description:
    'Barbershop u centru Novog Sada. Precizni fade, stilizovanje brade i opuštena atmosfera uz kafu. Zakažite online uz trenutnu potvrdu.',

  bookingUrl:
    'https://www.fresha.com/a/the-barber-gus-novi-sad-trg-marije-trandafil-20-urki4orj',
  instagramUrl: 'https://www.instagram.com/thebarbergus/',
  instagramHandle: '@thebarbergus',

  phones: [
    { label: 'Mobilni', display: '+381 64 911 0450', href: 'tel:+381649110450' },
    { label: 'Fiksni', display: '+381 21 303 7441', href: 'tel:+381213037441' },
  ],

  address: {
    street: 'Trg Marije Trandafil 20',
    postalCode: '21000',
    city: 'Novi Sad',
    country: 'Srbija',
  },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Trg+Marije+Trandafil+20%2C+21000+Novi+Sad',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Trg+Marije+Trandafil+20,+21000+Novi+Sad&output=embed',

  languages: ['Srpski', 'English'],

  rating: { score: '5.0', count: 2328, source: 'Fresha' },

  hours: [
    { days: 'Ponedeljak – Petak', time: '10:00 – 19:00', open: true },
    { days: 'Subota', time: 'Zatvoreno', open: false },
    { days: 'Nedelja', time: 'Zatvoreno', open: false },
  ],
} as const

export const fullAddress = `${site.address.street}, ${site.address.postalCode} ${site.address.city}`
