import { CalendarCheck } from 'lucide-react'
import type { VariantProps } from 'class-variance-authority'
import { Button, buttonVariants } from '@/components/ui/button'
import { site } from '@/config/site'

type BookingButtonProps = VariantProps<typeof buttonVariants> & {
  className?: string
  children?: React.ReactNode
  withIcon?: boolean
  onClick?: () => void
}

/** Vodi na online zakazivanje (Fresha) u novom tabu. */
export function BookingButton({
  children = 'Zakaži termin',
  withIcon = true,
  ...props
}: BookingButtonProps) {
  return (
    <Button asChild {...props}>
      <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer">
        {withIcon && <CalendarCheck data-icon="inline-start" />}
        {children}
      </a>
    </Button>
  )
}
