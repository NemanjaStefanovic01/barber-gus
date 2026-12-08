import { site } from '@/config/site'
import { reviews } from '@/data/reviews'
import { formatCountRoundedDown } from '@/lib/format'
import { Section } from '@/components/shared/Section'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { StarRating } from '@/components/shared/StarRating'
import { ReviewCard } from '@/components/reviews/ReviewCard'

export function ReviewsSection() {
  return (
    <Section tone="dark">
      <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
        <SectionHeading eyebrow="Utisci" title="Šta kažu klijenti" />

        <a
          href={site.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-5 self-start border border-border px-6 py-4 transition-colors hover:border-primary lg:self-auto"
        >
          <span className="font-heading text-6xl leading-none font-black text-gold">
            {site.rating.score}
          </span>
          <span className="flex flex-col gap-1.5">
            <StarRating />
            <span className="text-xs tracking-[0.14em] text-muted-foreground uppercase">
              {formatCountRoundedDown(site.rating.count)} recenzija · {site.rating.source}
            </span>
          </span>
        </a>
      </div>

      {/* Na mobilnom horizontalni skrol, na desktopu mreža */}
      <ul className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
        {reviews.slice(0, 3).map((review) => (
          <li key={review.id} className="w-[85%] shrink-0 snap-start sm:w-[60%] md:w-auto">
            <ReviewCard review={review} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
