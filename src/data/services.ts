import type { Service, ServiceCategory } from '@/types/content'

/**
 * Cenovnik preuzet sa Fresha profila (decembar 2026).
 * Fresha navodi ukupno 40 usluga - ovde su one koje su javno vidljive;
 * ostale dopuniti kad ih Gus potvrdi.
 */
export const serviceCategories: ServiceCategory[] = [
  {
    id: 'sisanje',
    name: 'Šišanje',
    services: [
      {
        id: 'fade-masina',
        name: 'Fade mašinom',
        description: 'Precizan fade mašinicom, bez pranja kose.',
        durationMin: 30,
        priceRsd: 1600,
        featured: true,
      },
      {
        id: 'fade-zilet',
        name: 'Fade žiletom ili šejverom',
        description: 'Skin fade završen žiletom ili šejverom, bez pranja kose.',
        durationMin: 30,
        priceRsd: 1600,
        featured: true,
      },
    ],
  },
  {
    id: 'brada-lice',
    name: 'Brada i lice',
    services: [
      {
        id: 'brada-kratka',
        name: 'Stilizovanje kratke brade',
        description: 'Oblikovanje, konture i čiste linije.',
        durationMin: 15,
        priceRsd: 1200,
        featured: true,
      },
      {
        id: 'obrve',
        name: 'Stilizovanje obrva',
        durationMin: 5,
        priceRsd: 400,
      },
    ],
  },
  {
    id: 'dodatno',
    name: 'Dodatno',
    services: [
      {
        id: 'pranje-feniranje',
        name: 'Pranje i feniranje',
        durationMin: 5,
        priceRsd: 400,
        featured: true,
      },
    ],
  },
]

export const featuredServices: Service[] = serviceCategories
  .flatMap((category) => category.services)
  .filter((service) => service.featured)
