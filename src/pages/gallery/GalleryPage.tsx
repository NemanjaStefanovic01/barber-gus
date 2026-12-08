import { site } from '@/config/site'
import { shopGallery, shopImages, workImages } from '@/data/gallery'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PageMeta } from '@/components/shared/PageMeta'
import { PageHero } from '@/components/shared/PageHero'
import { Section } from '@/components/shared/Section'
import { InstagramIcon } from '@/components/shared/InstagramIcon'
import { GalleryGrid } from '@/components/gallery/GalleryGrid'
import { BookingCtaSection } from '@/components/sections/BookingCtaSection'

export default function GalleryPage() {
  return (
    <>
      <PageMeta
        title="Galerija"
        description="Radovi i enterijer salona The Barber Gus u Novom Sadu."
      />

      <PageHero
        eyebrow="Galerija"
        title="Radovi i salon"
        description="Frizure iz naše stolice i prostor u kom nastaju."
        image={shopImages.front}
      />

      <Section>
        <Tabs defaultValue="radovi" className="gap-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <TabsList variant="line" className="h-12! gap-6">
              <TabsTrigger value="radovi" className="flex-none px-0">
                Radovi
              </TabsTrigger>
              <TabsTrigger value="salon" className="flex-none px-0">
                Salon
              </TabsTrigger>
            </TabsList>
            <Button asChild variant="outline" size="sm" className="self-start sm:self-auto">
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
                <InstagramIcon data-icon="inline-start" />
                Još na Instagramu
              </a>
            </Button>
          </div>

          <TabsContent value="radovi">
            <GalleryGrid
              images={workImages}
              trailing={
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dark group flex aspect-square flex-col items-center justify-center gap-4 bg-background p-6 text-center text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <InstagramIcon className="size-10 text-primary transition-colors group-hover:text-primary-foreground" />
                  <span className="font-heading text-3xl leading-none font-extrabold uppercase sm:text-4xl">
                    Još radova
                  </span>
                  <span className="text-xs font-semibold tracking-[0.18em] uppercase opacity-70">
                    {site.instagramHandle}
                  </span>
                </a>
              }
            />
          </TabsContent>
          <TabsContent value="salon">
            <GalleryGrid images={shopGallery} aspect="wide" />
          </TabsContent>
        </Tabs>
      </Section>

      <BookingCtaSection />
    </>
  )
}
