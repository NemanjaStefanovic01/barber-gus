import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  eyebrow?: string
  title: React.ReactNode
  description?: React.ReactNode
  align?: 'left' | 'center'
  as?: 'h1' | 'h2'
  className?: string
}

/** Naslov sekcije: mali zlatni nadnaslov, zlatna crta i veliki naslov. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  as: Heading = 'h2',
  className,
}: SectionHeadingProps) {
  const centered = align === 'center'

  return (
    <div className={cn('max-w-2xl', centered && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p
          className={cn(
            'flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-gold uppercase',
            centered && 'justify-center',
          )}
        >
          <span aria-hidden className="h-px w-8 bg-primary" />
          {eyebrow}
          {centered && <span aria-hidden className="h-px w-8 bg-primary" />}
        </p>
      )}
      <Heading className="mt-4 text-5xl leading-[0.95] font-extrabold tracking-tight text-balance uppercase sm:text-6xl">
        {title}
      </Heading>
      {description && (
        <p className="mt-5 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
          {description}
        </p>
      )}
    </div>
  )
}
