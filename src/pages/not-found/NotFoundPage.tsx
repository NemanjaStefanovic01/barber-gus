import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { ROUTES } from '@/config/routes'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/shared/Container'
import { PageMeta } from '@/components/shared/PageMeta'

export default function NotFoundPage() {
  return (
    <section className="dark noise flex min-h-svh items-center bg-background text-foreground">
      <PageMeta title="Stranica nije pronađena" />
      <Container className="flex flex-col items-start gap-6 py-32">
        <p className="font-heading text-[clamp(7rem,30vw,16rem)] leading-none font-black text-gold">
          404
        </p>
        <h1 className="text-5xl font-extrabold uppercase sm:text-6xl">Ova stranica je ošišana</h1>
        <p className="max-w-md text-muted-foreground">
          Stranica koju tražite ne postoji ili je premeštena.
        </p>
        <Button asChild size="lg">
          <Link to={ROUTES.home}>
            <ArrowLeft data-icon="inline-start" />
            Nazad na početnu
          </Link>
        </Button>
      </Container>
    </section>
  )
}
