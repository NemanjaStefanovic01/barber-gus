import { Link } from 'react-router'
import { ArrowRight, MapPin, Star } from 'lucide-react'
import { ROUTES } from '@/config/routes'
import { site } from '@/config/site'
import { shopImages } from '@/data/gallery'
import { formatCountRoundedDown } from '@/lib/format'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/shared/Container'
import { BookingButton } from '@/components/shared/BookingButton'
import logoWhite from '@/assets/brand/logo-white.png'

export function HeroSection() {
  return (
    <section className="dark noise relative flex min-h-svh flex-col overflow-hidden bg-background text-foreground">
      {/* Pozadina: fotografija salona + gradijent */}
      <img
        src={shopImages.interiorNight}
        alt=""
        aria-hidden
        fetchPriority="high"
        className="absolute inset-0 -z-20 size-full object-cover opacity-40 grayscale"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/70 to-background/40 lg:bg-linear-to-r lg:from-background lg:via-background/80 lg:to-background/20"
      />
      {/* Veliki logo kao vodeni žig na desktopu */}
      <img
        src={logoWhite}
        alt=""
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-[-4%] -z-10 hidden w-[42vw] max-w-170 -translate-y-1/2 opacity-[0.07] lg:block"
      />

      <Container className="flex flex-1 flex-col justify-end pt-32 pb-12 sm:justify-center sm:pb-20">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-gold uppercase">
          <MapPin className="size-3.5" />
          {site.address.city} · {site.address.street}
        </p>

        <h1 className="mt-6 max-w-4xl text-[clamp(3.6rem,13vw,9.5rem)] leading-[0.85] font-black tracking-tight uppercase">
          Precizan fade.
          <br />
          <span className="text-gold">Dubai</span> standard.
        </h1>

        <p className="mt-8 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
          {site.tagline}. Oštre linije, uredna brada i opuštena atmosfera uz kafu – svaki put isto
          dobro.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <BookingButton size="lg" />
          <Button asChild variant="outline" size="lg">
            <Link to={ROUTES.services}>
              Cenovnik
              <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
        </div>

        <a
          href={site.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-12 inline-flex items-center gap-3 self-start text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <span className="flex items-center gap-1 font-heading text-2xl font-bold text-foreground">
            <Star className="size-5 fill-primary text-primary" />
            {site.rating.score}
          </span>
          <span className="h-6 w-px bg-border" aria-hidden />
          <span>
            {formatCountRoundedDown(site.rating.count)} recenzija na {site.rating.source}
          </span>
        </a>
      </Container>
    </section>
  )
}
