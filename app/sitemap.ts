import type { MetadataRoute } from 'next'
import { alternateUrls, locales, siteOrigin } from '../lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return []
  return locales.flatMap(locale => (['home', 'privacy'] as const).map(page => ({
    url: siteOrigin + '/' + locale + (page === 'privacy' ? '/privacidade' : ''),
    alternates: { languages: alternateUrls(page) }
  })))
}
