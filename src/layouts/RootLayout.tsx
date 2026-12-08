import { Outlet, ScrollRestoration } from 'react-router'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SiteFooter } from '@/components/layout/SiteFooter'

export function RootLayout() {
  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#sadrzaj"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Preskoči na sadržaj
      </a>
      <SiteHeader />
      <main id="sadrzaj" className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
      <ScrollRestoration />
    </div>
  )
}
