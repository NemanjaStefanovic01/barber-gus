import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { ROUTES } from '@/config/routes'
import { site } from '@/config/site'
import { workImages } from '@/data/gallery'
import { Button } from '@/components/ui/button'
import { Section } from '@/components/shared/Section'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { GalleryGrid } from '@/components/gallery/GalleryGrid'
import { InstagramIcon } from '@/components/shared/InstagramIcon'

export function GalleryPreviewSection() {
  return (
    <Section tone="muted">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Radovi"
          title="Iz stolice"
          description="Svaka frizura sa ove stranice urađena je u našem salonu."
        />
        <Button asChild variant="outline" className="self-start md:self-auto">
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
            <InstagramIcon data-icon="inline-start" />
            {site.instagramHandle}
          </a>
        </Button>
      </div>

      <GalleryGrid images={workImages.slice(0, 6)} className="mt-12" />

      <div className="mt-10 flex justify-center">
        <Button asChild size="lg">
          <Link to={ROUTES.gallery}>
            Cela galerija
            <ArrowRight data-icon="inline-end" />
          </Link>
        </Button>
      </div>
    </Section>
  )
}
