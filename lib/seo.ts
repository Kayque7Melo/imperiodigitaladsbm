import type { Metadata } from 'next'
import { BUSINESS, locales, type Locale } from './business'
export { locales, isLocale as validLocale } from './business'
export type SiteLanguage = Locale

function configuredOrigin(): string | undefined {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim()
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
    privacy: ['Política de privacidade | Império Digital', 'Conheça as práticas de privacidade da Império Digital, as preferências de medição e os canais de atendimento.']
  },
  en: {
    home: ['Império Digital | Business Managers for digital operations', 'Compare Business Manager categories for digital advertising and communications. Contact Império Digital on WhatsApp for availability and terms.'],
    privacy: ['Privacy policy | Império Digital', 'Learn how Império Digital handles browsing data, how to manage your measurement preferences and how to reach us.']
  },
  es: {
    home: ['Império Digital | Business Managers para operaciones digitales', 'Compara las categorías de Business Manager para publicidad y comunicación digital. Consulta disponibilidad y condiciones por WhatsApp con Império Digital.'],
    privacy: ['Política de privacidad | Império Digital', 'Conoce las prácticas de privacidad de Império Digital, las preferencias de medición y los canales de atención.']
  }
}

export function alternateUrls(page: 'home' | 'privacy') {
  const suffix = page === 'privacy' ? '/privacidade' : ''
  return {
    'pt-BR': siteOrigin + '/pt' + suffix,
    en: siteOrigin + '/en' + suffix,
    es: siteOrigin + '/es' + suffix,
    'x-default': siteOrigin + (page === 'home' ? '/' : '/pt' + suffix)
  }
}

export function pageMetadata(language: SiteLanguage, page: 'home' | 'privacy' = 'home'): Metadata {
  const [title, description] = metadataCopy[language][page]
  const canonical = siteOrigin ? siteOrigin + '/' + language + (page === 'privacy' ? '/privacidade' : '') : undefined
  const image = siteOrigin ? siteOrigin + '/media/hero-stack.webp' : undefined
  return {
    title, description, applicationName: 'Império Digital',
    icons: { icon: { url: '/media/favicon.png', type: 'image/png' } },
    ...(siteOrigin && canonical ? { metadataBase: new URL(siteOrigin),
      alternates: { canonical, languages: alternateUrls(page) } } : {}),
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
