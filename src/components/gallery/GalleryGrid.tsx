import { useState } from 'react'
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import type { GalleryImage } from '@/types/content'

type GalleryGridProps = {
  images: GalleryImage[]
  className?: string
  /** "square" za radove, "wide" za fotografije salona */
  aspect?: 'square' | 'wide'
  /** Dodatna pločica na kraju mreže (npr. link ka Instagramu) */
  trailing?: React.ReactNode
}

export function GalleryGrid({ images, className, aspect = 'square', trailing }: GalleryGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const active = activeIndex === null ? null : images[activeIndex]

  const step = (direction: 1 | -1) =>
    setActiveIndex((index) =>
      index === null ? null : (index + direction + images.length) % images.length,
    )

  return (
    <>
      <ul
        className={cn(
          'grid gap-2 sm:gap-3',
          aspect === 'square' ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2',
          className,
        )}
      >
        {images.map((image, index) => (
          <li key={image.id}>
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              className={cn(
                'group relative block w-full overflow-hidden bg-muted outline-none focus-visible:ring-3 focus-visible:ring-ring',
                aspect === 'square' ? 'aspect-square' : 'aspect-video',
              )}
              aria-label={`Uvećaj: ${image.alt}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="size-full object-cover grayscale-[35%] transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/40">
                <Expand className="size-7 text-white opacity-0 transition-opacity group-hover:opacity-100" />
              </span>
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100"
              />
            </button>
          </li>
        ))}
        {trailing && <li>{trailing}</li>}
      </ul>

      <Dialog open={active !== null} onOpenChange={(open) => !open && setActiveIndex(null)}>
        <DialogContent
          className="dark max-w-[calc(100%-1.5rem)] gap-0 border-0 bg-background p-0 text-foreground ring-0 sm:max-w-3xl"
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight') step(1)
            if (event.key === 'ArrowLeft') step(-1)
          }}
        >
          {active && (
            <>
              <DialogTitle className="sr-only">{active.alt}</DialogTitle>
              <DialogDescription className="sr-only">
                Slika {activeIndex! + 1} od {images.length}
              </DialogDescription>
              <img
                src={active.src}
                alt={active.alt}
                className="max-h-[80svh] w-full object-contain"
              />
              <div className="flex items-center justify-between gap-4 p-3">
                <Button variant="ghost" size="icon" onClick={() => step(-1)} aria-label="Prethodna slika">
                  <ChevronLeft />
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  {activeIndex! + 1} / {images.length}
                </p>
                <Button variant="ghost" size="icon" onClick={() => step(1)} aria-label="Sledeća slika">
                  <ChevronRight />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
