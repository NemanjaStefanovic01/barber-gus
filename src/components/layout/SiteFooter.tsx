import { Link } from 'react-router'
import { MapPin, Phone } from 'lucide-react'
import { mainNav } from '@/config/navigation'
import { fullAddress, site } from '@/config/site'
import { Separator } from '@/components/ui/separator'
import { Logo } from '@/components/brand/Logo'
import { Container } from '@/components/shared/Container'
import { InstagramIcon } from '@/components/shared/InstagramIcon'

const currentYear = new Date().getFullYear()

function FooterTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-sans text-xs font-semibold tracking-[0.25em] text-gold uppercase">
      {children}
    </h2>
  )
}

export function SiteFooter() {
  return (
    <footer className="dark noise bg-background text-foreground">
      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:py-20">
        <div className="flex flex-col gap-5">
          <Logo className="h-20 sm:h-24" />
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            {site.tagline}. Precizan fade, uredna brada i kafa dok čekate.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <FooterTitle>Navigacija</FooterTitle>
          <ul className="flex flex-col gap-2.5 text-sm">
            {mainNav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-muted-foreground transition-colors hover:text-primary">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <FooterTitle>Radno vreme</FooterTitle>
          <ul className="flex flex-col gap-2.5 text-sm">
            {site.hours.map((row) => (
              <li key={row.days} className="flex justify-between gap-4 text-muted-foreground">
                <span>{row.days}</span>
                <span className={row.open ? 'text-foreground' : undefined}>{row.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <FooterTitle>Kontakt</FooterTitle>
          <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
            <li>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-3 transition-colors hover:text-primary"
              >
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                {fullAddress}
              </a>
            </li>
            {site.phones.map((phone) => (
              <li key={phone.href}>
                <a href={phone.href} className="flex gap-3 transition-colors hover:text-primary">
                  <Phone className="mt-0.5 size-4 shrink-0 text-primary" />
                  {phone.display}
                </a>
              </li>
            ))}
            <li>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-3 transition-colors hover:text-primary"
              >
                <InstagramIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                {site.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <Separator />
      <Container className="flex flex-col gap-2 py-6 text-xs text-muted-foreground sm:flex-row sm:justify-between">
        <p>
          © {currentYear} {site.name}. Sva prava zadržana.
        </p>
        <p>Srpski · English</p>
      </Container>
    </footer>
  )
}
