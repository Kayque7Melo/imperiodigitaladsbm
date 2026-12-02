'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronDown, Globe2, Menu, MessageCircle, X, Check } from 'lucide-react'
import { homeCopy } from '@/content/home'
import { locales, type Locale } from '@/lib/business'
import { chooseLanguage } from '@/lib/analytics'

const languages = { pt: 'Português', en: 'English', es: 'Español' }
const anchors = [['inicio', 'home'], ['solucoes', 'solutions'], ['bms', 'catalog'], ['demonstracao', 'demo'], ['sobre', 'about'], ['faq', 'faq']] as const

export default function Header({ lang, onContact, quickContact }: {lang: Locale; onContact: () => void; quickContact: ReactNode}) {
  const t = homeCopy[lang]
  const [panel, setPanel] = useState<'language'|'navigation'|null>(null)
  const [active, setActive] = useState('inicio')
  const [scrolled, setScrolled] = useState(false)
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const language = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    function outside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setPanel(null)
    }
    function key(event: KeyboardEvent) {
      if (event.key === 'Escape' && panel) {
        setPanel(null)
        const opener = panel === 'language' ? language : toggle
        opener.current?.focus()
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', key)
    }
  }, [panel])
  useEffect(() => {
    function handleScroll() {
      const positions = anchors.map(([id]) => ({ id, top: document.getElementById(id)?.getBoundingClientRect().top ?? Infinity }))
      const current = positions.filter(item => item.top <= 150).sort((a, b) => b.top - a.top)[0]
      setActive(current?.id ?? 'inicio')
      setScrolled(window.scrollY > 48)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = anchors.map(([id, key]) => <a key={id} className={active === id ? 'is-active' : ''} aria-current={active === id ? 'location' : undefined} href={'#' + id} onClick={() => setPanel(null)}>{t[key]}</a>)
  return <header className={'site-header' + (scrolled ? ' is-scrolled' : '')} ref={header}>
    <div className="container header-inner">
      <a className="brand" href="#inicio" aria-label={'Império Digital — ' + t.home}><img src={scrolled ? '/media/logo-light.webp' : '/media/logo.webp'} width="512" height="247" alt="Império Digital Ads" /></a>
      <nav className="desktop-nav" aria-label={t.menu}>{links}</nav>
      <div className="header-actions">
        {quickContact}
        <div className="language">
          <button type="button" ref={language} aria-label={lang.toUpperCase() + ' · ' + t.language} aria-controls="language-options" aria-expanded={panel === 'language'} onClick={() => setPanel(panel === 'language' ? null : 'language')}><Globe2 size={16} /><span>{lang.toUpperCase()}</span><ChevronDown size={12} /></button>
          {panel === 'language' && <div className="language-panel" id="language-options">{locales.map(locale => <a key={locale} href={'/' + locale} lang={locale} hrefLang={locale} onClick={event => { chooseLanguage(locale); if (locale === lang) { event.preventDefault(); setPanel(null); language.current?.focus() } }}><span>{languages[locale]}</span>{locale === lang && <Check size={15}/>}</a>)}</div>}
        </div>
        <button className="button button-dark nav-contact" onClick={() => { setPanel(null); onContact() }}><MessageCircle size={16}/>{t.contact}</button>
        <button ref={toggle} className="menu-toggle" aria-label={panel === 'navigation' ? t.close : t.menu} aria-expanded={panel === 'navigation'} aria-controls="mobile-menu" onClick={() => setPanel(panel === 'navigation' ? null : 'navigation')}>{panel === 'navigation' ? <X/> : <Menu/>}</button>
      </div>
    </div>
    {panel === 'navigation' && <nav className="mobile-nav" id="mobile-menu" aria-label={t.menu}>{links}<button className="button button-dark" onClick={() => { toggle.current?.focus(); setPanel(null); onContact() }}><MessageCircle size={17}/>{t.contact}</button></nav>}
  </header>
}
