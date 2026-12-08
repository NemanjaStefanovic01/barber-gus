import { CalendarCheck, Coffee, Languages, Scissors, type LucideIcon } from 'lucide-react'
import { Section } from '@/components/shared/Section'
import { SectionHeading } from '@/components/shared/SectionHeading'

type Highlight = {
  icon: LucideIcon
  title: string
  text: string
}

const highlights: Highlight[] = [
  {
    icon: Scissors,
    title: 'Precizan fade',
    text: 'Mašinica, žilet ili šejver – čisti prelazi i oštre konture.',
  },
  {
    icon: Coffee,
    title: 'Kafa na kuću',
    text: 'Espreso, voda i opuštena priča dok ste u stolici.',
  },
  {
    icon: CalendarCheck,
    title: 'Bez čekanja',
    text: 'Zakažite online za minut i dobijte trenutnu potvrdu.',
  },
  {
    icon: Languages,
    title: 'Srpski & English',
    text: 'Dobrodošli su svi – domaći gosti, studenti i turisti.',
  },
]

export function HighlightsSection() {
  return (
    <Section>
      <SectionHeading
        align="center"
        eyebrow="Iskustvo"
        title="Više od šišanja"
        description="Mali salon, veliki standardi. Sve što vam treba za pola sata u stolici."
      />

      <ul className="mt-16 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map(({ icon: Icon, title, text }) => (
          <li
            key={title}
            className="group flex flex-col items-center gap-4 bg-background p-8 text-center transition-colors hover:bg-muted sm:items-start sm:text-left"
          >
            <span className="flex size-12 items-center justify-center border border-primary/40 text-gold transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Icon className="size-5" />
            </span>
            <h3 className="text-3xl font-bold tracking-wide uppercase">{title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
