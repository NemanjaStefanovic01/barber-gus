import { ROUTES } from '@/config/routes'

export type NavItem = {
  label: string
  to: string
}

export const mainNav: NavItem[] = [
  { label: 'Početna', to: ROUTES.home },
  { label: 'Usluge', to: ROUTES.services },
  { label: 'Galerija', to: ROUTES.gallery },
  { label: 'O nama', to: ROUTES.about },
  { label: 'Kontakt', to: ROUTES.contact },
]
