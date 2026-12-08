import { shopImages } from '@/data/gallery'
import { reviews } from '@/data/reviews'
import { team } from '@/data/team'
import { PageMeta } from '@/components/shared/PageMeta'
import { PageHero } from '@/components/shared/PageHero'
import { Section } from '@/components/shared/Section'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { ReviewCard } from '@/components/reviews/ReviewCard'
import { BookingCtaSection } from '@/components/sections/BookingCtaSection'
import { TeamMemberCard } from './components/TeamMemberCard'

const values = [
  { number: '01', title: 'Preciznost', text: 'Svaki prelaz i svaka linija rade se dok ne budu savršeni.' },
  { number: '02', title: 'Gostoprimstvo', text: 'Kafa, voda i dobra priča – kao kod kuće, samo urednije.' },
  { number: '03', title: 'Doslednost', text: 'Isti kvalitet u svakom terminu, bez obzira na gužvu.' },
]

export default function AboutPage() {
  return (
    <>
      <PageMeta
        title="O nama"
        description="Priča o The Barber Gus – od Dubaija do Novog Sada. Upoznajte tim."
      />

      <PageHero
        eyebrow="O nama"
        title={
          <>
            Iz Dubaija
            <br />u Novi Sad
          </>
        }
        image={shopImages.interiorBright}
      />

      {/* Priča */}
      <Section>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <SectionHeading eyebrow="Priča" title="Standard koji se oseti" />
          <div className="flex flex-col gap-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {/* TODO: zameniti pravom pričom od Gusa */}
            <p>
              Gus je zanat izučio u Dubaiju, gradu u kome je vrhunska usluga pravilo, a ne izuzetak.
              Kada je došao u Srbiju, poneo je isti pristup: svaki klijent dobija punu pažnju, a
              svaki rez se završava tek kad je savršen.
            </p>
            <p>
              Salon na Trgu Marije Trandafil je mesto gde se dolazi po frizuru, a ostaje zbog
              atmosfere. Govorimo srpski i engleski, pa su kod nas jednako dobrodošli i komšije i
              gosti iz celog sveta.
            </p>
          </div>
        </div>

        <ul className="mt-20 grid gap-px border border-border bg-border md:grid-cols-3">
          {values.map((value) => (
            <li key={value.number} className="flex flex-col gap-3 bg-background p-8">
              <span className="font-heading text-5xl font-black text-gold">{value.number}</span>
              <h3 className="text-3xl font-bold uppercase">{value.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{value.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Tim */}
      <Section tone="dark">
        <SectionHeading
          align="center"
          eyebrow="Tim"
          title="Ko vas šiša"
          description="Mali tim, poznata lica. Birate berbera pri zakazivanju."
        />
        <ul className="mx-auto mt-14 grid max-w-3xl gap-6 sm:grid-cols-2">
          {team.map((member) => (
            <li key={member.id}>
              <TeamMemberCard member={member} />
            </li>
          ))}
        </ul>
      </Section>

      {/* Recenzije */}
      <Section tone="muted">
        <SectionHeading eyebrow="Utisci" title="Reč klijenata" />
        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <li key={review.id}>
              <ReviewCard review={review} />
            </li>
          ))}
        </ul>
      </Section>

      <BookingCtaSection />
    </>
  )
}
