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
    home: ['Império Digital Ads | Business Managers para Meta Ads e WhatsApp', 'Compare modelos de BM para organizar os ativos de publicidade da sua empresa e conheça as faixas de mensageria do WhatsApp. Consulte a Império Digital Ads.'],
    privacy: ['Política de privacidade | Império Digital', 'Conheça as práticas de privacidade da Império Digital, as preferências de medição e os canais de atendimento.'],
    guide: ['Guia de Business Manager: compra, venda e contingência de BM | Império Digital', 'Entenda o que é uma BM, o que muda entre BM de 2K, 10K, 100K e ilimitada, como funcionam a compra e a venda de BM e para que serve a contingência de Facebook. Consulte as categorias da Império Digital pelo WhatsApp.']
  },
  en: {
    home: ['Império Digital Ads | Business Managers for Meta Ads and WhatsApp', 'Compare Business Managers for your company’s advertising assets and explore WhatsApp messaging tiers. Contact Império Digital Ads for availability and terms.'],
    privacy: ['Privacy policy | Império Digital', 'Learn how Império Digital handles browsing data, how to manage your measurement preferences and how to reach us.'],
    guide: ['Business Manager guide: buying, selling and backup BMs | Império Digital', 'Understand what a BM is, how 2K, 10K, 100K and unlimited BMs differ, how buying and selling a BM works and why teams keep a Facebook backup structure. Reach Império Digital on WhatsApp.']
  },
  es: {
    home: ['Império Digital Ads | Business Managers para Meta Ads y WhatsApp', 'Compara modelos de BM para organizar los activos publicitarios de tu empresa y conoce los niveles de mensajería de WhatsApp. Consulta a Império Digital Ads.'],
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
    title, description, applicationName: 'Império Digital Ads',
    ...(siteOrigin === 'https://www.imperiodigitalads.com' ? {
      verification: { google: 'EWqOLpVLSwORfJVCZbeQ-C66vWJmlBB8z23znoHFipI' }
    } : {}),
    icons: { icon: { url: '/media/favicon.png', type: 'image/png' } },
    ...(siteOrigin && canonical ? { metadataBase: new URL(siteOrigin),
      alternates: { canonical, languages: alternatePaths(suffix) } } : {}),
    robots: { index: Boolean(siteOrigin), follow: Boolean(siteOrigin) },
    openGraph: {
      type: 'website', siteName: 'Império Digital Ads', title, description, url: canonical,
      locale: ogLocales[language], alternateLocale: locales.filter(value => value !== language).map(value => ogLocales[value]),
      ...(image ? { images: [{ url: image, alt: 'Império Digital' }] } : {})
    },
    twitter: { card: image ? 'summary_large_image' : 'summary', title, description, ...(image ? { images: [image] } : {}) }
  }
}

export function organizationJsonLd() {
  return { '@context': 'https://schema.org', '@type': 'Organization', name: 'Império Digital Ads', alternateName: BUSINESS.name,
    ...(siteOrigin ? { '@id': siteOrigin + '/#organization', url: siteOrigin, logo: siteOrigin + '/media/logo.webp' } : {}),
    sameAs: [BUSINESS.instagram],
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', url: 'https://wa.me/' + BUSINESS.phone }
  }
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Império Digital Ads',
    alternateName: BUSINESS.name,
    ...(siteOrigin ? { '@id': siteOrigin + '/#website', url: siteOrigin } : {}),
    inLanguage: ['pt-BR', 'en', 'es']
  }
}
