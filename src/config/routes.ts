/** Sve putanje sajta na jednom mestu - koristi ih ruter i navigacija. */
export const ROUTES = {
  home: '/',
  services: '/usluge',
  gallery: '/galerija',
  about: '/o-nama',
  contact: '/kontakt',
} as const

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES]
