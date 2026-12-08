export type Service = {
  id: string
  name: string
  description?: string
  durationMin: number
  priceRsd: number
  featured?: boolean
}

export type ServiceCategory = {
  id: string
  name: string
  services: Service[]
}

export type Review = {
  id: string
  author: string
  text: string
  barber?: string
}

export type TeamMember = {
  id: string
  name: string
  role: string
  bio: string
  image: string
}

export type GalleryImage = {
  id: string
  src: string
  alt: string
}
