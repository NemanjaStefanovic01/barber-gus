import { Quote } from 'lucide-react'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { StarRating } from '@/components/shared/StarRating'
import type { Review } from '@/types/content'

export function ReviewCard({ review }: { review: Review }) {
  return (
    <Card className="h-full gap-6 bg-card/60 py-8 ring-border transition-colors hover:ring-primary/60">
      <CardContent className="flex flex-1 flex-col gap-5 px-7">
        <div className="flex items-center justify-between">
          <StarRating />
          <Quote className="size-8 text-primary/30" aria-hidden />
        </div>
        <blockquote className="text-base leading-relaxed text-foreground/90">
          „{review.text}“
        </blockquote>
      </CardContent>
      <CardFooter className="justify-between border-t border-border bg-transparent px-7 pt-5! text-sm">
        <span className="font-semibold">{review.author}</span>
        {review.barber && (
          <span className="text-xs tracking-[0.14em] text-muted-foreground uppercase">
            Kod: {review.barber}
          </span>
        )}
      </CardFooter>
    </Card>
  )
}
