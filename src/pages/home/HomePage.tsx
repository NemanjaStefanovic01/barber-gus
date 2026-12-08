import { PageMeta } from '@/components/shared/PageMeta'
import { BookingCtaSection } from '@/components/sections/BookingCtaSection'
import { LocationSection } from '@/components/sections/LocationSection'
import { HeroSection } from './sections/HeroSection'
import { HighlightsSection } from './sections/HighlightsSection'
import { ServicesPreviewSection } from './sections/ServicesPreviewSection'
import { AboutPreviewSection } from './sections/AboutPreviewSection'
import { GalleryPreviewSection } from './sections/GalleryPreviewSection'
import { ReviewsSection } from './sections/ReviewsSection'

export default function HomePage() {
  return (
    <>
      <PageMeta />
      <HeroSection />
      <HighlightsSection />
      <ServicesPreviewSection />
      <AboutPreviewSection />
      <GalleryPreviewSection />
      <ReviewsSection />
      <LocationSection />
      <BookingCtaSection />
    </>
  )
}
