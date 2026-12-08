import { NavLink } from 'react-router'
import { cn } from '@/lib/utils'
import { mainNav } from '@/config/navigation'
import { useScrolled } from '@/hooks/useScrolled'
import { Logo } from '@/components/brand/Logo'
import { Container } from '@/components/shared/Container'
import { BookingButton } from '@/components/shared/BookingButton'
import { MobileNav } from '@/components/layout/MobileNav'

export function SiteHeader() {
  const scrolled = useScrolled()

  return (
    <header
      className={cn(
        'dark fixed inset-x-0 top-0 z-40 text-foreground transition-[background-color,border-color,backdrop-filter] duration-300',
        scrolled
          ? 'border-b border-border bg-background/90 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <Container className="flex h-18 items-center justify-between gap-6 sm:h-20">
        <Logo className="h-11 sm:h-12" />

        <nav aria-label="Glavna navigacija" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {mainNav.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end
                  className={({ isActive }) =>
                    cn(
                      'relative py-2 text-xs font-semibold tracking-[0.18em] uppercase transition-colors hover:text-primary',
                      'after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform',
                      isActive ? 'text-primary after:scale-x-100' : 'text-foreground/80',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <BookingButton size="sm" className="hidden sm:inline-flex" />
          <MobileNav />
        </div>
      </Container>
    </header>
  )
}
