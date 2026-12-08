import { Clock, MapPin, Navigation, Phone } from 'lucide-react'
import { fullAddress, site } from '@/config/site'
import { Button } from '@/components/ui/button'
import { Section } from '@/components/shared/Section'
import { SectionHeading } from '@/components/shared/SectionHeading'

type LocationSectionProps = {
  headingAs?: 'h1' | 'h2'
}

/** Adresa, radno vreme, telefoni i mapa. */
export function LocationSection({ headingAs = 'h2' }: LocationSectionProps) {
  return (
    <Section id="lokacija">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div className="flex flex-col gap-10">
          <SectionHeading
            as={headingAs}
            eyebrow="Lokacija"
            title="Svratite u salon"
            description="U samom centru Novog Sada. Govorimo srpski i engleski."
          />

          <dl className="grid gap-8 sm:grid-cols-2">
            <div className="flex flex-col gap-3">
              <dt className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                <MapPin className="size-4" /> Adresa
              </dt>
              <dd className="text-base">
                {site.address.street}
                <br />
                {site.address.postalCode} {site.address.city}
              </dd>
            </div>

            <div className="flex flex-col gap-3">
              <dt className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                <Phone className="size-4" /> Telefon
              </dt>
              <dd className="flex flex-col gap-1 text-base">
                {site.phones.map((phone) => (
                  <a key={phone.href} href={phone.href} className="transition-colors hover:text-gold">
                    {phone.display}
                  </a>
                ))}
              </dd>
            </div>

            <div className="flex flex-col gap-3 sm:col-span-2">
              <dt className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                <Clock className="size-4" /> Radno vreme
              </dt>
              <dd>
                <ul className="divide-y divide-border border-y border-border">
                  {site.hours.map((row) => (
                    <li key={row.days} className="flex justify-between py-3 text-base">
                      <span>{row.days}</span>
                      <span className={row.open ? 'font-semibold' : 'text-muted-foreground'}>
                        {row.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>

          <Button asChild variant="outline" size="lg" className="self-start">
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
              <Navigation data-icon="inline-start" />
              Uputstva za dolazak
            </a>
          </Button>
        </div>

        <div className="relative min-h-90 overflow-hidden bg-muted lg:min-h-full">
          <iframe
            title={`Mapa – ${fullAddress}`}
            src={site.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0 grayscale contrast-110"
          />
          <span aria-hidden className="pointer-events-none absolute top-0 left-0 h-1 w-24 bg-primary" />
        </div>
      </div>
    </Section>
  )
}
