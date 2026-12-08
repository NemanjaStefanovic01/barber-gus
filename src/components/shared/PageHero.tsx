import { Container } from '@/components/shared/Container'

type PageHeroProps = {
  eyebrow: string
  title: React.ReactNode
  description?: React.ReactNode
  image: string
}

/** Tamno zaglavlje podstranica sa zatamnjenom fotografijom u pozadini. */
export function PageHero({ eyebrow, title, description, image }: PageHeroProps) {
  return (
    <section className="dark noise relative overflow-hidden bg-background text-foreground">
      <img
        src={image}
        alt=""
        aria-hidden
        className="absolute inset-0 -z-20 size-full object-cover opacity-35 grayscale"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-b from-background/70 via-background/60 to-background"
      />
      <Container className="pt-36 pb-16 sm:pt-44 sm:pb-24">
        <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-gold uppercase">
          <span aria-hidden className="h-px w-8 bg-primary" />
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl text-6xl leading-[0.9] font-extrabold tracking-tight uppercase sm:text-8xl">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>
        )}
      </Container>
    </section>
  )
}
