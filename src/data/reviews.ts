import type { Review } from '@/types/content'

/** Prave recenzije sa Fresha profila (originalni tekst). */
export const reviews: Review[] = [
  {
    id: 'ben-d',
    author: 'Ben D.',
    text: 'Gus is a good hairdresser and even a better person. A friendly fresh haircut in the heart of Novi Sad. Go there and enjoy, right now!',
  },
  {
    id: 'slobodan-s',
    author: 'Slobodan S.',
    text: 'Such a man, so kind, so positive… 10/10',
  },
  {
    id: 'konstantin-k',
    author: 'Konstantin K.',
    text: 'Excellent. Thanks! And thank you for the nice chat!',
    barber: 'Gus',
  },
  {
    id: 'aleksander-t',
    author: 'Aleksander T.',
    text: 'Отличная стрижка. То что нужно. Быстро и качественно! Рекомендую!',
    barber: 'Dejan',
  },
  {
    id: 'nebojsa-p',
    author: 'Nebojša P.',
    text: 'Perfect as always.',
  },
]
