import { Phone } from 'lucide-react'
import { site } from '@/config/site'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/shared/Container'
import { BookingButton } from '@/components/shared/BookingButton'

/** Zlatna traka sa pozivom na zakazivanje - koristi se na kraju stranica. */
export function BookingCtaSection() {
  return (
    <section className="bg-primary text-primary-foreground">
      <Container className="flex flex-col items-start gap-8 py-16 sm:py-20 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.25em] uppercase opacity-70">
            Online zakazivanje · trenutna potvrda
          </p>
          <h2 className="mt-3 text-5xl leading-[0.95] font-extrabold uppercase sm:text-6xl">
            Spreman za novi izgled?
          </h2>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <BookingButton variant="inverse" size="lg" />
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-primary-foreground/40 text-primary-foreground hover:border-primary-foreground hover:text-primary-foreground"
          >
            <a href={site.phones[0].href}>
              <Phone data-icon="inline-start" />
              Pozovi
            </a>
          </Button>
        </div>
      </Container>
    </section>
  )
}
