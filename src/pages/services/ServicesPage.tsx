import { ArrowUpRight, Info } from 'lucide-react'
import { site } from '@/config/site'
import { serviceCategories } from '@/data/services'
import { shopImages } from '@/data/gallery'
import { Button } from '@/components/ui/button'
import { PageMeta } from '@/components/shared/PageMeta'
import { PageHero } from '@/components/shared/PageHero'
import { Section } from '@/components/shared/Section'
import { ServiceList } from '@/components/services/ServiceList'
import { BookingCtaSection } from '@/components/sections/BookingCtaSection'

export default function ServicesPage() {
  return (
    <>
      <PageMeta
        title="Usluge i cene"
        description="Cenovnik The Barber Gus: fade mašinom ili žiletom, stilizovanje brade i obrva, pranje i feniranje."
      />

      <PageHero
        eyebrow="Usluge"
        title="Usluge i cene"
        description="Sve cene su u dinarima. Termin zakazujete online i odmah dobijate potvrdu."
        image={shopImages.interior}
      />

      <Section>
        <div className="flex flex-col gap-16 sm:gap-20">
          {serviceCategories.map((category, index) => (
            <div
              key={category.id}
              id={category.id}
              className="grid scroll-mt-28 gap-6 lg:grid-cols-[18rem_1fr] lg:gap-16"
            >
              <div className="flex items-baseline gap-4 lg:flex-col lg:gap-2">
                <span className="font-heading text-5xl leading-none font-black text-gold">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h2 className="text-4xl font-extrabold uppercase sm:text-5xl">{category.name}</h2>
              </div>
              <ServiceList services={category.services} />
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-5 border border-border bg-muted p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex gap-3 text-sm text-muted-foreground">
            <Info className="mt-0.5 size-4 shrink-0 text-gold" />
            Kompletnu ponudu sa svim kombinacijama usluga i slobodnim terminima možete videti na
            Fresha profilu.
          </p>
          <Button asChild variant="outline" size="sm" className="self-start sm:self-auto">
            <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer">
              Fresha
              <ArrowUpRight data-icon="inline-end" />
            </a>
          </Button>
        </div>
      </Section>

      <BookingCtaSection />
    </>
  )
}
