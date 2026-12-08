import { useState } from 'react'
import { NavLink } from 'react-router'
import { Menu, Phone } from 'lucide-react'
import { cn } from '@/lib/utils'
import { mainNav } from '@/config/navigation'
import { site } from '@/config/site'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Logo } from '@/components/brand/Logo'
import { BookingButton } from '@/components/shared/BookingButton'
import { InstagramIcon } from '@/components/shared/InstagramIcon'

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Otvori meni">
          <Menu className="size-6" />
        </Button>
      </SheetTrigger>

      {/* Sheet se renderuje van stabla (portal), pa mu "dark" dajemo direktno */}
      <SheetContent
        side="right"
        className="dark noise w-full border-border bg-background text-foreground sm:max-w-sm"
      >
        <SheetHeader className="px-6 pt-6">
          <SheetTitle className="sr-only">Meni</SheetTitle>
          <SheetDescription className="sr-only">Navigacija kroz sajt</SheetDescription>
          <Logo className="h-12" onClick={close} />
        </SheetHeader>

        <nav aria-label="Mobilna navigacija" className="px-6">
          <ul className="flex flex-col">
            {mainNav.map((item) => (
              <li key={item.to} className="border-b border-border">
                <NavLink
                  to={item.to}
                  end
                  onClick={close}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center justify-between py-4 font-heading text-3xl font-bold tracking-wide uppercase transition-colors',
                      isActive ? 'text-primary' : 'text-foreground hover:text-primary',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto flex flex-col gap-4 px-6 pb-8">
          <BookingButton size="lg" className="w-full" onClick={close} />
          <Separator />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <a href={site.phones[0].href} className="flex items-center gap-2 hover:text-primary">
              <Phone className="size-4" />
              {site.phones[0].display}
            </a>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-primary"
            >
              <InstagramIcon className="size-5" />
            </a>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
