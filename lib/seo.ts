import type { Metadata } from 'next'
import { BUSINESS, locales, type Locale } from './business'
export { locales, isLocale as validLocale } from './business'
export type SiteLanguage = Locale

function configuredOrigin(): string | undefined {
  if (process.env.VERCEL_ENV === 'preview') return undefined
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (process.env.VERCEL_ENV === 'production' ? 'https://www.imperiodigitalads.com' : undefined)
  if (!value) return undefined
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password ? url.origin : undefined
  } catch { return undefined }
}

export const siteOrigin = configuredOrigin()
const ogLocales = { pt: 'pt_BR', en: 'en_US', es: 'es_ES' }
const metadataCopy = {
  pt: {
    home: ['Império Digital | Business Managers para operações digitais', 'Compare as categorias de Business Manager da Império Digital para publicidade e comunicação digital. Consulte disponibilidade e condições pelo WhatsApp.'],
    privacy: ['Política de privacidade | Império Digital', 'Conheça as práticas de privacidade da Império Digital, as preferências de medição e os canais de atendimento.'],
    guide: ['Guia de Business Manager: compra, venda e contingência de BM | Império Digital', 'Entenda o que é uma BM, o que muda entre BM de 2K, 10K, 100K e ilimitada, como funcionam a compra e a venda de BM e para que serve a contingência de Facebook. Consulte as categorias da Império Digital pelo WhatsApp.']
  },
  en: {
    home: ['Império Digital | Business Managers for digital operations', 'Compare Business Manager categories for digital advertising and communications. Contact Império Digital on WhatsApp for availability and terms.'],
    privacy: ['Privacy policy | Império Digital', 'Learn how Império Digital handles browsing data, how to manage your measurement preferences and how to reach us.'],
    guide: ['Business Manager guide: buying, selling and backup BMs | Império Digital', 'Understand what a BM is, how 2K, 10K, 100K and unlimited BMs differ, how buying and selling a BM works and why teams keep a Facebook backup structure. Reach Império Digital on WhatsApp.']
  },
  es: {
    home: ['Império Digital | Business Managers para operaciones digitales', 'Compara las categorías de Business Manager para publicidad y comunicación digital. Consulta disponibilidad y condiciones por WhatsApp con Império Digital.'],
    privacy: ['Política de privacidad | Império Digital', 'Conoce las prácticas de privacidad de Império Digital, las preferencias de medición y los canales de atención.'],
    guide: ['Guía de Business Manager: compra, venta y contingencia de BM | Império Digital', 'Entiende qué es una BM, qué cambia entre una BM de 2K, 10K, 100K e ilimitada, cómo funcionan la compra y la venta de BM y para qué sirve la contingencia de Facebook. Consulta las categorías de Império Digital por WhatsApp.']
  }
}

export const pagePaths = { home: '', privacy: '/privacidade', guide: '/guia' } as const
export type SitePage = keyof typeof pagePaths

export function alternateUrls(page: SitePage) {
  return alternatePaths(pagePaths[page])
}

export function alternatePaths(suffix: string) {
  return {
    'pt-BR': siteOrigin + '/pt' + suffix,
    en: siteOrigin + '/en' + suffix,
    es: siteOrigin + '/es' + suffix,
    'x-default': siteOrigin + (suffix ? '/pt' + suffix : '/')
  }
}

export function pageMetadata(language: SiteLanguage, page: SitePage = 'home'): Metadata {
  const [title, description] = metadataCopy[language][page]
  return routeMetadata(language, pagePaths[page], title, description)
}

export function routeMetadata(language: SiteLanguage, suffix: string, title: string, description: string, cover = '/media/hero-stack.webp'): Metadata {
  const canonical = siteOrigin ? siteOrigin + '/' + language + suffix : undefined
  const image = siteOrigin ? siteOrigin + cover : undefined
  return {
    title, description, applicationName: 'Império Digital',
    icons: { icon: { url: '/media/favicon.png', type: 'image/png' } },
    ...(siteOrigin && canonical ? { metadataBase: new URL(siteOrigin),
      alternates: { canonical, languages: alternatePaths(suffix) } } : {}),
    robots: { index: Boolean(siteOrigin), follow: Boolean(siteOrigin) },
    openGraph: {
      type: 'website', siteName: 'Império Digital', title, description, url: canonical,
      locale: ogLocales[language], alternateLocale: locales.filter(value => value !== language).map(value => ogLocales[value]),
      ...(image ? { images: [{ url: image, alt: 'Império Digital' }] } : {})
    },
    twitter: { card: image ? 'summary_large_image' : 'summary', title, description, ...(image ? { images: [image] } : {}) }
  }
}

export function organizationJsonLd() {
  return { '@context': 'https://schema.org', '@type': 'Organization', name: 'Império Digital',
    ...(siteOrigin ? { url: siteOrigin, logo: siteOrigin + '/media/logo.webp' } : {}),
    sameAs: [BUSINESS.instagram],
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', url: 'https://wa.me/' + BUSINESS.phone }
  }
}
