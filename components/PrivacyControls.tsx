'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { X } from 'lucide-react'
import { applyConsent, availableProviders, chooseLanguage, consentKey, getConsent, hasProviders, syncConsent, track, type Consent } from '../lib/analytics'
import { locales } from '../lib/business'
import type { SiteLanguage } from '../lib/seo'
import './privacy.css'

const copy = {
  pt: {
    title: 'Preferências de privacidade', info: 'Você escolhe quais ferramentas podem medir as visitas e o interesse pelas BMs.',
    empty: 'A medição opcional está desativada neste site.', policy: 'Política de privacidade', allow: 'Permitir todas', reject: 'Recusar todas',
    adjust: 'Personalizar', save: 'Salvar preferências', close: 'Fechar', ga: 'Análise de visitas com Google Analytics', meta: 'Medição de campanhas com Meta Pixel'
  },
  en: {
    title: 'Privacy preferences', info: 'Choose which tools may measure visits and interest in our Business Managers.',
    empty: 'Optional measurement is disabled on this site.', policy: 'Privacy policy', allow: 'Allow all', reject: 'Reject all',
    adjust: 'Customize', save: 'Save preferences', close: 'Close', ga: 'Audience analytics with Google Analytics', meta: 'Campaign measurement with Meta Pixel'
  },
  es: {
    title: 'Preferencias de privacidad', info: 'Elige qué herramientas pueden medir las visitas y el interés en nuestras BM.',
    empty: 'La medición opcional está desactivada en este sitio.', policy: 'Política de privacidad', allow: 'Permitir todas', reject: 'Rechazar todas',
    adjust: 'Personalizar', save: 'Guardar preferencias', close: 'Cerrar', ga: 'Análisis de visitas con Google Analytics', meta: 'Medición de campañas con Meta Pixel'
  }
}
const none: Consent = { analytics: false, marketing: false }
const openEvent = 'imperio:privacy-preferences'
export function openPrivacyPreferences() {
  window.dispatchEvent(new Event(openEvent))
}
export function PrivacySettingsButton({ lang }: { lang: SiteLanguage }) {
  return <button type="button" className="privacy-settings-link" onClick={openPrivacyPreferences}>{copy[lang].title}</button>
}

export function PrivacyLanguages({ lang, label }: { lang: SiteLanguage; label: string }) {
  return <nav aria-label={label}>{locales.map(locale => <a key={locale} href={'/' + locale + '/privacidade'} lang={locale}
    hrefLang={locale} onClick={() => chooseLanguage(locale)} aria-current={locale === lang ? 'page' : undefined}>
    {locale.toUpperCase()}</a>)}</nav>
}

export default function PrivacyControls({ lang }: { lang: SiteLanguage }) {
  const pathname = usePathname()
  const t = copy[lang]
  const [showBanner, setShowBanner] = useState(false)
  const [proposed, setProposed] = useState<Consent>(none)
  const dialog = useRef<HTMLDialogElement>(null)
  const title = useId()

  useEffect(() => {
    function restore() {
      const saved = getConsent()
      setShowBanner(hasProviders && !saved)
      setProposed(saved ?? none)
      syncConsent()
      track('page_view', { language: lang })
    }
    function open() {
      setProposed(getConsent() ?? none)
      if (!dialog.current?.open) dialog.current?.showModal()
    }
    function onStorage(event: StorageEvent) {
      if (!event.key || event.key === consentKey) restore()
    }
    restore()
    window.addEventListener(openEvent, open)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(openEvent, open)
      window.removeEventListener('storage', onStorage)
    }
  }, [lang, pathname])

  function save(value: Consent) {
    applyConsent(value)
    track('page_view', { language: lang })
    dialog.current?.close()
    setShowBanner(false)
  }

  return <>
    {showBanner && <section className="imperio-consent-banner" aria-label={t.title}>
      <strong>{t.title}</strong><p>{t.info} <a href={'/' + lang + '/privacidade'}>{t.policy}</a></p>
      <div className="imperio-consent-actions">
        <button type="button" onClick={() => save(none)}>{t.reject}</button>
        <button type="button" onClick={() => save(availableProviders)}>{t.allow}</button>
        <button className="consent-text" type="button" onClick={openPrivacyPreferences}>{t.adjust}</button>
      </div>
    </section>}
    <dialog className="imperio-consent-dialog" ref={dialog} aria-labelledby={title}
      onClick={event => { if (event.target === dialog.current) dialog.current?.close() }}>
      <div className="imperio-consent-panel">
        <button className="consent-close" type="button" aria-label={t.close} onClick={() => dialog.current?.close()}><X size={20} aria-hidden="true"/></button>
        <h2 id={title}>{t.title}</h2>
        <p>{hasProviders ? t.info : t.empty}</p>
        {hasProviders && <div className="imperio-consent-inputs">
          {availableProviders.analytics && <label><input type="checkbox" checked={proposed.analytics}
            onChange={event => setProposed({ ...proposed, analytics: event.target.checked })}/>{t.ga}</label>}
          {availableProviders.marketing && <label><input type="checkbox" checked={proposed.marketing}
            onChange={event => setProposed({ ...proposed, marketing: event.target.checked })}/>{t.meta}</label>}
        </div>}
        <div className="imperio-consent-actions">
          {hasProviders ? <button type="button" onClick={() => save(proposed)}>{t.save}</button>
            : <button type="button" onClick={() => dialog.current?.close()}>{t.close}</button>}
          <a href={'/' + lang + '/privacidade'}>{t.policy}</a>
        </div>
      </div>
    </dialog>
  </>
}
