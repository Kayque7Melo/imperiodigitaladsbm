import type { MetadataRoute } from 'next'
import { alternateUrls, locales, pagePaths, siteOrigin } from '../lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return []
  return locales.flatMap(locale => (['home', 'privacy', 'guide'] as const).map(page => ({
    url: siteOrigin + '/' + locale + pagePaths[page],
    alternates: { languages: alternateUrls(page) }
  })))
}
