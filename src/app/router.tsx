import { createBrowserRouter } from 'react-router'
import { ROUTES } from '@/config/routes'
import { RootLayout } from '@/layouts/RootLayout'
import HomePage from '@/pages/home/HomePage'
import ServicesPage from '@/pages/services/ServicesPage'
import GalleryPage from '@/pages/gallery/GalleryPage'
import AboutPage from '@/pages/about/AboutPage'
import ContactPage from '@/pages/contact/ContactPage'
import NotFoundPage from '@/pages/not-found/NotFoundPage'

export const router = createBrowserRouter(
  [
    {
      path: ROUTES.home,
      Component: RootLayout,
      children: [
        { index: true, Component: HomePage },
        { path: ROUTES.services, Component: ServicesPage },
        { path: ROUTES.gallery, Component: GalleryPage },
        { path: ROUTES.about, Component: AboutPage },
        { path: ROUTES.contact, Component: ContactPage },
        { path: '*', Component: NotFoundPage },
      ],
    },
  ],
  {
    // "/" u dev modu, "/barber-gus/" na GitHub Pages (iz vite.config.ts)
    basename: import.meta.env.BASE_URL,
  },
)
