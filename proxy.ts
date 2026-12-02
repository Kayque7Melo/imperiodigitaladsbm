import { NextResponse, type NextRequest } from 'next/server'
import { isLocale, type Locale } from './lib/business'

function preferredLocale(request: NextRequest): Locale {
  const saved = request.cookies.get('imperio-language')?.value ?? ''
  if (isLocale(saved)) return saved
  const languages = (request.headers.get('accept-language') ?? '').split(',').map(entry => {
    const [tag, rawWeight] = entry.trim().toLowerCase().split(';q=')
    return { code: tag.split('-')[0], weight: rawWeight === undefined ? 1 : Number(rawWeight) }
  }).filter(({ weight }) => weight > 0).sort((a, b) => b.weight - a.weight)
  for (const { code } of languages) if (isLocale(code)) return code
  return 'pt'
}

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname
  if (pathname === '/') {
    const url = request.nextUrl.clone()
    url.pathname = '/' + preferredLocale(request)
    const response = NextResponse.redirect(url)
    response.headers.set('Cache-Control', 'private, no-store')
    response.headers.set('Vary', 'Accept-Language, Cookie')
    return response
  }
  const headers = new Headers(request.headers)
  const code = pathname.split('/')[1]
  const nonce = crypto.randomUUID().replaceAll('-', '')
  const dev = process.env.NODE_ENV === 'development'
  const policy = [
    "default-src 'self'", "script-src 'self' 'nonce-" + nonce + "'" + (dev ? " 'unsafe-eval'" : ''),
    "style-src 'self' 'unsafe-inline'", "font-src 'self'", "img-src 'self' data: blob:",
    "connect-src 'self'" + (dev ? ' ws: wss:' : ''), "frame-src 'self'", "worker-src 'self' blob:",
    "frame-ancestors 'none'", "object-src 'none'", "base-uri 'none'", "form-action 'none'"
  ].join('; ')
  headers.set('Content-Security-Policy', policy)
  headers.set('x-nonce', nonce)
  headers.set('x-imperio-locale', isLocale(code) ? code : 'pt')
  const response = NextResponse.next({ request: { headers } })
  response.headers.set('Content-Security-Policy', policy)
  return response
}

export const config = { matcher: ['/((?!_next/|media/|measurement/|robots\\.txt$|sitemap\\.xml$).*)'] }

