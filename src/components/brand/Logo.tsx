import { Link } from 'react-router'
import { cn } from '@/lib/utils'
import { ROUTES } from '@/config/routes'
import { site } from '@/config/site'
import logoBlack from '@/assets/brand/logo-black.png'
import logoWhite from '@/assets/brand/logo-white.png'

type LogoProps = {
  /** "light" = beli logo za tamnu pozadinu, "dark" = crni za svetlu */
  tone?: 'light' | 'dark'
  className?: string
  withLink?: boolean
  onClick?: () => void
}

export function Logo({ tone = 'light', className, withLink = true, onClick }: LogoProps) {
  const image = (
    <img
      src={tone === 'light' ? logoWhite : logoBlack}
      alt={site.name}
      width={554}
      height={530}
      className={cn('h-12 w-auto select-none', className)}
      draggable={false}
    />
  )

  if (!withLink) return image

  return (
    <Link to={ROUTES.home} onClick={onClick} aria-label={`${site.name} – početna`} className="inline-flex shrink-0">
      {image}
    </Link>
  )
}
