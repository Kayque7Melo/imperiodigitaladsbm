import type { MetadataRoute } from 'next'
import { siteOrigin } from '../lib/seo'

export default function robots(): MetadataRoute.Robots {
  if (!siteOrigin) return { rules: { userAgent: '*', disallow: '/' } }
  return {
    rules: [
      { userAgent: 'Googlebot', allow: '/', disallow: '/measurement/' },
      { userAgent: 'Google-InspectionTool', allow: '/', disallow: '/measurement/' },
      { userAgent: '*', allow: '/', disallow: '/measurement/' }
    ],
    sitemap: siteOrigin + '/sitemap.xml'
  }
}
