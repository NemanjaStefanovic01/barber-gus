import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { ROUTES } from '@/config/routes'
import { featuredServices } from '@/data/services'
import { shopImages } from '@/data/gallery'
import { Button } from '@/components/ui/button'
import { Section } from '@/components/shared/Section'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { ServiceList } from '@/components/services/ServiceList'

export function ServicesPreviewSection() {
  return (
    <Section tone="dark">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Usluge"
            title="Cenovnik"
            description="Jasne cene, bez iznenađenja. Svaka usluga traje koliko treba da bi bila urađena kako treba."
          />
          <div className="relative hidden aspect-4/5 overflow-hidden lg:block">
            <img
              src={shopImages.interior}
              alt="Berberske stolice u salonu The Barber Gus"
              loading="lazy"
              className="size-full object-cover grayscale"
            />
            <span aria-hidden className="absolute bottom-0 left-0 h-1 w-1/3 bg-primary" />
          </div>
        </div>

        <div className="flex flex-col gap-10">
          <ServiceList services={featuredServices} />
          <Button asChild variant="outline" size="lg" className="self-start">
            <Link to={ROUTES.services}>
              Sve usluge
              <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
        </div>
      </div>
    </Section>
  )
}
