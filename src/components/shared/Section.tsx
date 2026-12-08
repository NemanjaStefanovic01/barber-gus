import { cn } from '@/lib/utils'
import { Container } from '@/components/shared/Container'

type SectionProps = React.ComponentProps<'section'> & {
  /**
   * light = bela, muted = topla svetlo-siva, dark = crna (shadcn "dark" tema
   * se primenjuje samo na tu sekciju, pa sve komponente unutra automatski
   * dobijaju tamne boje).
   */
  tone?: 'light' | 'muted' | 'dark'
  containerClassName?: string
}

const toneClasses = {
  light: 'bg-background text-foreground',
  muted: 'bg-muted text-foreground',
  dark: 'dark noise bg-background text-foreground',
} as const

export function Section({
  tone = 'light',
  className,
  containerClassName,
  children,
  ...props
}: SectionProps) {
  return (
    <section className={cn('py-20 sm:py-28', toneClasses[tone], className)} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  )
}
