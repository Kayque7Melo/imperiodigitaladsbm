import type { MetadataRoute } from 'next'
import { alternatePaths, locales, pagePaths, siteOrigin } from '../lib/seo'
import { products } from '../lib/business'

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return []
  const paths = [...Object.values(pagePaths), '/bm-verificada', '/catalago', ...products.map(p => '/catalago/' + p.id.toLowerCase())]
  return locales.flatMap(locale => paths.map(path => ({
    url: siteOrigin + '/' + locale + path,
    alternates: { languages: alternatePaths(path) }
  })))
}
