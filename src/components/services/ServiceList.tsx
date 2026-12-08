import { Clock } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatDuration, formatPrice } from '@/lib/format'
import type { Service } from '@/types/content'

type ServiceListProps = {
  services: Service[]
  className?: string
}

/** Cenovnik u stilu menija: naziv ....... cena */
export function ServiceList({ services, className }: ServiceListProps) {
  return (
    <ul className={cn('divide-y divide-border border-y border-border', className)}>
      {services.map((service) => (
        <li key={service.id} className="group py-6">
          <div className="flex items-baseline gap-4">
            <h3 className="font-heading text-2xl font-bold tracking-wide uppercase transition-colors group-hover:text-gold sm:text-3xl">
              {service.name}
            </h3>
            <span aria-hidden className="mb-1.5 hidden flex-1 border-b border-dashed border-foreground/20 sm:block" />
            <span className="ml-auto shrink-0 font-heading text-2xl font-bold text-gold sm:ml-0 sm:text-3xl">
              {formatPrice(service.priceRsd)}
            </span>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5" aria-hidden />
              {formatDuration(service.durationMin)}
            </span>
            {service.description && <span>{service.description}</span>}
          </div>
        </li>
      ))}
    </ul>
  )
}
