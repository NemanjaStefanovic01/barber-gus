import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { ROUTES } from '@/config/routes'
import { shopImages } from '@/data/gallery'
import { team } from '@/data/team'
import { Button } from '@/components/ui/button'
import { Section } from '@/components/shared/Section'
import { SectionHeading } from '@/components/shared/SectionHeading'

export function AboutPreviewSection() {
  const gus = team[0]

  return (
    <Section>
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Slike: salon + portret preko njega */}
        <div className="relative isolate pr-10 pb-16 sm:pr-16">
          <img
            src={shopImages.interiorBright}
            alt="Radna mesta i sertifikati u salonu"
            loading="lazy"
            className="aspect-4/3 w-full object-cover grayscale"
          />
          <figure className="absolute right-0 bottom-0 w-2/5 max-w-60 border-8 border-background bg-background shadow-xl">
            <img src={gus.image} alt={`${gus.name}, osnivač`} loading="lazy" className="aspect-square w-full object-cover" />
            <figcaption className="bg-foreground px-3 py-2 text-center text-[0.65rem] font-semibold tracking-[0.2em] text-background uppercase">
              {gus.name} · Osnivač
            </figcaption>
          </figure>
          <span aria-hidden className="absolute -top-4 -left-4 -z-10 size-28 border-t-4 border-l-4 border-primary" />
        </div>

        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Naša priča"
            title={
              <>
                Iz Dubaija
                <br />u Novi Sad
              </>
            }
          />
          <div className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              Gus je zanat učio u Dubaiju, gradu u kom je vrhunska usluga podrazumevana. Taj standard
              je doneo u Novi Sad i otvorio salon u kom se svaki klijent oseća kao stalni gost.
            </p>
            <p>
              Bez žurbe i bez kompromisa: precizan rez, kratka priča uz kafu i izlazak sa frizurom
              koja drži do sledećeg termina.
            </p>
          </div>
          <Button asChild variant="link" className="self-start">
            <Link to={ROUTES.about}>
              Upoznajte tim
              <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
        </div>
      </div>
    </Section>
  )
}
