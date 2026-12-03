import type { NextConfig } from 'next'

const development = process.env.NODE_ENV === 'development'
const ga = /^G-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GA4_ID || '')
const pixel = /^\d{5,25}$/.test(process.env.NEXT_PUBLIC_META_PIXEL_ID || '')
const googleMeasure = ga ? ' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com' : ''
const metaMeasure = pixel ? ' https://www.facebook.com https://connect.facebook.net' : ''
const sdkSources = (ga ? ' https://www.googletagmanager.com' : '') + (pixel ? ' https://connect.facebook.net' : '')

const bridgePolicy = [
  "default-src 'none'", "script-src 'self'" + sdkSources, "img-src 'self' data:" + googleMeasure + metaMeasure,
  "connect-src 'self'" + googleMeasure + metaMeasure, "frame-ancestors 'self'", "object-src 'none'",
  "base-uri 'none'", "form-action 'none'"
].join('; ')

const config: NextConfig = {
  // All page metadata is computed locally. Include it in the initial HTML head.
  htmlLimitedBots: /.*/,
  poweredByHeader: false,
  async headers() {
    return [
      { source: '/:path*', headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
        ...(development ? [] : [{ key: 'Strict-Transport-Security', value: 'max-age=31536000' }])
      ] },
      { source: '/measurement/:path*', headers: [
        { key: 'Content-Security-Policy', value: bridgePolicy },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'no-referrer' },
        { key: 'X-Robots-Tag', value: 'noindex, nofollow' }
      ] }
    ]
  }
}
export default config
