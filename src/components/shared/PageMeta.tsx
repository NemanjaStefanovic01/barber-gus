import { site } from '@/config/site'

type PageMetaProps = {
  title?: string
  description?: string
}

/** React 19 automatski prebacuje <title> i <meta> u <head>. */
export function PageMeta({ title, description = site.description }: PageMetaProps) {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} – Barbershop Novi Sad`

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
    </>
  )
}
