export const BUSINESS = {
  name: 'Império Digital',
  phone: '5521967730618',
  instagram: 'https://www.instagram.com/imperiodigital.ads',
  support: 24,
  warranty: 48,
  clients: 354,
  years: 1,
} as const

export const locales = ['pt', 'en', 'es'] as const
export type Locale = typeof locales[number]
export const tags = { pt: 'pt-BR', en: 'en', es: 'es' } as const
export const products = [
  { id: '250', capacity: 250, image: '/media/bm-250.png' },
  { id: '2K', capacity: 2000, image: '/media/bm-2k.png' },
  { id: '10K', capacity: 10000, image: '/media/bm-10k.png' },
  { id: '100K', capacity: 100000, image: '/media/bm-100k.png' },
  { id: 'Ilimitada', capacity: null, image: '/media/bm-ilimitada.png' },
] as const

export function isLocale(value: string): value is Locale {
  return locales.some(locale => locale === value)
}

export function contactUrl(message: string) {
  return 'https://wa.me/' + BUSINESS.phone + '?text=' + encodeURIComponent(message)
}
