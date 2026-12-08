import { CalendarCheck, Phone } from 'lucide-react'
import { site } from '@/config/site'
import { shopImages } from '@/data/gallery'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { PageMeta } from '@/components/shared/PageMeta'
import { PageHero } from '@/components/shared/PageHero'
import { Section } from '@/components/shared/Section'
import { BookingButton } from '@/components/shared/BookingButton'
import { InstagramIcon } from '@/components/shared/InstagramIcon'
import { LocationSection } from '@/components/sections/LocationSection'

export default function ContactPage() {
  return (
    <>
      <PageMeta
        title="Kontakt"
        description="Adresa, telefon i radno vreme salona The Barber Gus u Novom Sadu."
      />

      <PageHero
        eyebrow="Kontakt"
        title="Javite se"
        description="Najbrže je online zakazivanje. Za sve ostalo – pozovite ili pišite na Instagramu."
        image={shopImages.interiorNight}
      />

      <Section tone="muted" className="py-16 sm:py-20">
        <ul className="grid gap-4 md:grid-cols-3">
          <li>
            <Card className="h-full ring-primary">
              <CardHeader className="px-7 pt-3">
                <CalendarCheck className="size-6 text-gold" />
                <CardTitle className="mt-3 text-3xl font-bold uppercase">Online termin</CardTitle>
                <CardDescription>Izaberite uslugu, berbera i vreme. Potvrda stiže odmah.</CardDescription>
              </CardHeader>
              <CardFooter className="mt-auto border-0 bg-transparent px-7 pb-7">
                <BookingButton className="w-full" />
              </CardFooter>
            </Card>
          </li>

          <li>
            <Card className="h-full ring-border">
              <CardHeader className="px-7 pt-3">
                <Phone className="size-6 text-gold" />
                <CardTitle className="mt-3 text-3xl font-bold uppercase">Telefon</CardTitle>
                <CardDescription>Pon – Pet, 10:00 – 19:00</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-1 px-7">
                {site.phones.map((phone) => (
                  <a key={phone.href} href={phone.href} className="text-lg font-semibold transition-colors hover:text-gold">
                    {phone.display}
                    <span className="ml-2 text-xs font-normal text-muted-foreground">{phone.label}</span>
                  </a>
                ))}
              </CardContent>
            </Card>
          </li>

          <li>
            <Card className="h-full ring-border">
              <CardHeader className="px-7 pt-3">
                <InstagramIcon className="size-6 text-gold" />
                <CardTitle className="mt-3 text-3xl font-bold uppercase">Instagram</CardTitle>
                <CardDescription>Najnoviji radovi i poruke u DM.</CardDescription>
              </CardHeader>
              <CardFooter className="mt-auto border-0 bg-transparent px-7 pb-7">
                <Button asChild variant="outline" className="w-full">
                  <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
                    {site.instagramHandle}
                  </a>
                </Button>
              </CardFooter>
            </Card>
          </li>
        </ul>
      </Section>

      <LocationSection />
    </>
  )
}
