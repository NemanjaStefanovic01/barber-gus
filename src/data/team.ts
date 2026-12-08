import teamGus from '@/assets/images/team-gus.webp'
import teamDejan from '@/assets/images/team-dejan.webp'
import type { TeamMember } from '@/types/content'

// TODO: biografije su privremeni tekst - zameniti pravim podacima od Gusa.
export const team: TeamMember[] = [
  {
    id: 'gus',
    name: 'Gus',
    role: 'Osnivač · Master barber',
    bio: 'Zanat je izbrusio u Dubaiju, a standard vrhunske usluge doneo je u Novi Sad. Specijalnost: čist fade i precizne konture.',
    image: teamGus,
  },
  {
    id: 'dejan',
    name: 'Dejan',
    role: 'Barber',
    bio: 'Brz, precizan i uvek raspoložen za dobar razgovor. Klijenti ga biraju zbog doslednog kvaliteta iz termina u termin.',
    image: teamDejan,
  },
]
