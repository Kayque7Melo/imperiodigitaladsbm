import { isLocale, type Locale } from './business'

export type Consent = { analytics: boolean; marketing: boolean }
type EventDetails = { product?: string; language?: string }
type AnalyticsEvent = Consent & { name: string; params: Record<string, string> }

const gaId = /^G-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GA4_ID ?? '')
  ? process.env.NEXT_PUBLIC_GA4_ID : undefined
const pixelId = /^\d{5,25}$/.test(process.env.NEXT_PUBLIC_META_PIXEL_ID ?? '')
  ? process.env.NEXT_PUBLIC_META_PIXEL_ID : undefined

export const availableProviders = { analytics: Boolean(gaId), marketing: Boolean(pixelId) }
export const hasProviders = availableProviders.analytics || availableProviders.marketing
export const consentKey = 'imperio-consent-v1'
const campaignKey = 'imperio-campaign-v1'
const approvedTags = new Set((process.env.NEXT_PUBLIC_CAMPAIGN_TAGS ?? '').split(',')
  .map(value => value.trim()).filter(value => /^[a-z0-9_-]{1,64}$/i.test(value)))
const campaignKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const
const eventNames = new Set(['page_view', 'view_product', 'select_product', 'open_contact_modal',
  'whatsapp_click', 'contact_intent', 'language_change'])
const noConsent = { analytics: false, marketing: false }
let memoryConsent: Consent | null = null
let frame: HTMLIFrameElement | null = null
let initializedFor = ''
let ready = false
let pending: AnalyticsEvent[] = []
const seenViews = new Set<string>()

function validateConsent(value: unknown): Consent | null {
  if (typeof value !== 'object' || !value || !('analytics' in value) || !('marketing' in value)
    || typeof value.analytics !== 'boolean' || typeof value.marketing !== 'boolean') return null
  return { analytics: value.analytics && availableProviders.analytics, marketing: value.marketing && availableProviders.marketing }
}

export function getConsent(): Consent | null {
  if (typeof window === 'undefined') return null
  try {
    const stored = localStorage.getItem(consentKey)
    return stored ? validateConsent(JSON.parse(stored)) : memoryConsent
  } catch { return memoryConsent }
}

function campaign(): Record<string, string> {
  if (!approvedTags.size) return {}
  const query = new URLSearchParams(location.search)
  const current: Record<string, string> = {}
  for (const key of campaignKeys) {
    const value = query.get(key)
    if (value && approvedTags.has(value)) current[key] = value
  }
  try {
    if (Object.keys(current).length) sessionStorage.setItem(campaignKey, JSON.stringify(current))
    else {
      const saved = JSON.parse(sessionStorage.getItem(campaignKey) || '{}') as Record<string, unknown>
      for (const key of campaignKeys) {
        const value = saved?.[key]
        if (typeof value === 'string' && approvedTags.has(value)) current[key] = value
      }
    }
  } catch { /* Campaign attribution is optional when browser storage is unavailable. */ }
  return current
}

function send(event: AnalyticsEvent) {
  frame?.contentWindow?.postMessage({ type: 'imperio:event', event }, location.origin)
}

function onReady(message: MessageEvent) {
  if (!frame || message.origin !== location.origin || message.source !== frame.contentWindow ||
    message.data?.type !== 'imperio:ready') return
  const consent = getConsent() ?? noConsent
  frame.contentWindow?.postMessage({ type: 'imperio:init', ga: consent.analytics ? gaId : '',
    pixel: consent.marketing ? pixelId : '' }, location.origin)
  ready = true
  for (const event of pending) send(event)
  pending = []
}

function configure(consent: Consent) {
  const key = [consent.analytics, consent.marketing].join('/')
  if (initializedFor === key) return
  initializedFor = key
  frame?.remove()
  frame = null
  ready = false
  pending = []
  window.removeEventListener('message', onReady)
  if (!consent.analytics && !consent.marketing) {
    try { sessionStorage.removeItem(campaignKey) } catch { /* Storage can be disabled. */ }
    return
  }
  // Vendors run on a clean, same-origin document, away from external links and the visitor's URL.
  frame = document.createElement('iframe')
  frame.hidden = true
  frame.tabIndex = -1
  frame.setAttribute('aria-hidden', 'true')
  frame.referrerPolicy = 'no-referrer'
  frame.src = '/measurement/bridge.html'
  window.addEventListener('message', onReady)
  document.body.append(frame)
}

function expireCookies(prefixes: string[]) {
  const parts = location.hostname.split('.')
  const domains = ['', ...parts.map((_, i) => parts.slice(i).join('.')).filter(domain => domain.includes('.'))]
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0]?.trim()
    if (!name || !prefixes.some(prefix => name === prefix || name.startsWith(prefix + '_'))) continue
    for (const domain of domains) {
      document.cookie = name + '=; Max-Age=0; Path=/; SameSite=Lax' + (domain ? '; Domain=' + domain : '')
    }
  }
}

export function applyConsent(consent: Consent) {
  const effective = validateConsent(consent) ?? noConsent
  memoryConsent = effective
  try { localStorage.setItem(consentKey, JSON.stringify(effective)) } catch { /* Use memory for this visit. */ }
  configure(effective)
  if (!effective.analytics) expireCookies(['_ga', '_gid', '_gat'])
  if (!effective.marketing) expireCookies(['_fbp', '_fbc'])
}

export function syncConsent() {
  configure(getConsent() ?? noConsent)
}

export function chooseLanguage(language: Locale) {
  document.cookie = 'imperio-language=' + language + '; Path=/; Max-Age=31536000; SameSite=Lax' +
    (location.protocol === 'https:' ? '; Secure' : '')
  track('language_change', { language })
}

export function track(name: string, details: EventDetails = {}) {
  if (typeof window === 'undefined' || !hasProviders || !eventNames.has(name)) return
  const consent = getConsent()
  if (!consent || (!consent.analytics && !consent.marketing)) return
  configure(consent)
  const locale = details.language ?? document.documentElement.lang.split('-')[0]
  const language = isLocale(locale) ? locale : 'pt'
  const path = /^\/(?:pt|en|es)\/privacidade\/?$/.test(location.pathname) ? '/' + language + '/privacidade' : '/' + language
  const params: Record<string, string> = { ...campaign(), language, page_path: path }
  if (details.product) {
    const product = details.product.trim().replace(/^BM\s+/i, '').toLowerCase()
    if (['250', '2k', '10k', '100k', 'ilimitada', 'unlimited'].includes(product)) {
      params.product = ['unlimited', 'ilimitada'].includes(product) ? 'Ilimitada' : product.toUpperCase()
    }
  }
  const event = { ...consent, name, params }
  if (name === 'page_view' || name === 'view_product') {
    for (const provider of ['analytics', 'marketing'] as const) {
      const key = [provider, name, path, params.product].join('/')
      if (seenViews.has(key)) event[provider] = false
      if (event[provider]) seenViews.add(key)
    }
    if (!event.analytics && !event.marketing) return
  }
  if (ready) send(event)
  else if (pending.length < 100) pending.push(event)
}
