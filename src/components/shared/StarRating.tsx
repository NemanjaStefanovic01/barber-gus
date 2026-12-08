import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

export function StarRating({ className }: { className?: string }) {
  return (
    <div className={cn('flex gap-0.5 text-primary', className)} role="img" aria-label="Ocena 5 od 5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className="size-4 fill-current" aria-hidden />
      ))}
    </div>
  )
}
