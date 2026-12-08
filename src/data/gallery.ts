import type { GalleryImage } from '@/types/content'

import cut01 from '@/assets/images/work/cut-01.webp'
import cut02 from '@/assets/images/work/cut-02.webp'
import cut03 from '@/assets/images/work/cut-03.webp'
import cut04 from '@/assets/images/work/cut-04.webp'
import cut05 from '@/assets/images/work/cut-05.webp'
import cut06 from '@/assets/images/work/cut-06.webp'
import cut07 from '@/assets/images/work/cut-07.webp'
import cut08 from '@/assets/images/work/cut-08.webp'
import cut09 from '@/assets/images/work/cut-09.webp'
import cut10 from '@/assets/images/work/cut-10.webp'
import cut11 from '@/assets/images/work/cut-11.webp'

import shop1 from '@/assets/images/shop-1.webp'
import shop2 from '@/assets/images/shop-2.webp'
import shop3 from '@/assets/images/shop-3.webp'
import shopFront from '@/assets/images/shop-front.webp'
import shopCoffee from '@/assets/images/shop-coffee.webp'

/** Radovi sa Instagram profila @thebarbergus. */
export const workImages: GalleryImage[] = [
  { id: 'cut-01', src: cut01, alt: 'Low fade sa teksturisanim vrhom, pogled otpozadi' },
  { id: 'cut-02', src: cut02, alt: 'Klasična frizura sa razdeljkom i oblikovanom bradom' },
  { id: 'cut-03', src: cut03, alt: 'Mid fade sa kratkim teksturisanim vrhom' },
  { id: 'cut-04', src: cut04, alt: 'Kratak fade, profil' },
  { id: 'cut-05', src: cut05, alt: 'Dečja frizura sa podignutim vrhom' },
  { id: 'cut-06', src: cut06, alt: 'Fade sa zalizanim vrhom na stranu' },
  { id: 'cut-07', src: cut07, alt: 'Buzz cut sa fade-om i kratkom bradom' },
  { id: 'cut-08', src: cut08, alt: 'Završne konture žiletom' },
  { id: 'cut-09', src: cut09, alt: 'Teksturisana frizura sa sedim pramenovima i bradom' },
  { id: 'cut-10', src: cut10, alt: 'Klasičan kratak rez sa bradom' },
  { id: 'cut-11', src: cut11, alt: 'Precizna linija žiletom na skin fade-u' },
]

/** Fotografije salona sa Fresha profila. */
export const shopImages = {
  interior: shop1,
  interiorBright: shop2,
  interiorNight: shop3,
  front: shopFront,
  coffee: shopCoffee,
}

export const shopGallery: GalleryImage[] = [
  { id: 'shop-1', src: shop1, alt: 'Enterijer salona sa crnim berberskim stolicama' },
  { id: 'shop-2', src: shop2, alt: 'Radna mesta i sertifikati na zidu' },
  { id: 'shop-3', src: shop3, alt: 'Salon uveče, pogled ka izlogu' },
  { id: 'shop-front', src: shopFront, alt: 'Izlog sa logom The Barber Gus' },
  { id: 'shop-coffee', src: shopCoffee, alt: 'Kutak sa kafom i vodom za klijente' },
]
