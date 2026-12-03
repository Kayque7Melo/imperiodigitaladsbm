'use client'

import { useEffect, useState } from 'react'
import { Instagram, MessageCircle } from 'lucide-react'
import { homeCopy } from '@/content/home'
import { BUSINESS, contactUrl, type Locale } from '@/lib/business'
import { track } from '@/lib/analytics'
import Header from './Header'
import Hero from './Hero'
import Catalog from './Catalog'
import PlatformShowcase from './PlatformShowcase'
import Sections from './Sections'
import BusinessAssets from './BusinessAssets'
import ContactDialog from './ContactDialog'
import PrivacyControls, { openPrivacyPreferences } from './PrivacyControls'

function useScrollReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const targets = document.querySelectorAll<HTMLElement>('.reveal, .reveal-scale, .reveal-left, .reveal-right, .reveal-stagger')
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px -3% 0px' })
    targets.forEach(element => {
      if (element.getBoundingClientRect().top < window.innerHeight) element.classList.add('is-visible')
      else observer.observe(element)
    })
    document.documentElement.dataset.reveals = 'ready'
    return () => {
      observer.disconnect()
      delete document.documentElement.dataset.reveals
    }
  }, [])
}

function usePageScroll() {
  useEffect(() => {
    const root = document.documentElement
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const layers = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'))
    let centers: number[] = []
    let travel = 0
    let frame = 0
    function paint() {
      frame = 0
      if (preference.matches) return
      const y = window.scrollY
      root.style.setProperty('--scroll-progress', String(Math.min(1, Math.max(0, y / travel))))
      layers.forEach((layer, index) => {
        const delta = (centers[index] - window.innerHeight / 2 - y) * Number(layer.dataset.parallax)
        layer.style.setProperty('--parallax-y', Math.min(52, Math.max(-52, delta)).toFixed(2) + 'px')
      })
    }
    function schedule() {
      if (!frame && !preference.matches) frame = requestAnimationFrame(paint)
    }
    function measure() {
      layers.forEach(layer => layer.style.removeProperty('--parallax-y'))
      travel = Math.max(1, root.scrollHeight - window.innerHeight)
      centers = layers.map(layer => layer.getBoundingClientRect().top + window.scrollY + layer.offsetHeight / 2)
      if (preference.matches) root.style.removeProperty('--scroll-progress')
      else schedule()
    }
    const size = new ResizeObserver(measure)
    size.observe(document.body)
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure)
    preference.addEventListener('change', measure)
    return () => {
      size.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', measure)
      preference.removeEventListener('change', measure)
      cancelAnimationFrame(frame)
      layers.forEach(layer => layer.style.removeProperty('--parallax-y'))
      root.style.removeProperty('--scroll-progress')
    }
  }, [])
}

function Marquee({ items }: { items: readonly string[] }) {
  const loop = [...items, ...items]
  return <section className="marquee" aria-hidden="true"><div className="marquee-track">{loop.map((item, index) => <span className="marquee-item" key={index}>{item}</span>)}</div></section>
}


function WhatsAppMark() {
  return <svg viewBox="0 0 24 24" width="25" height="25" aria-hidden="true" fill="currentColor"><path d="M20.5 3.5A11.8 11.8 0 0 0 2 17.7L.4 23.6l6-1.6A11.8 11.8 0 0 0 20.5 3.5Zm-8.4 18a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.5.9 1-3.4-.3-.5a9.8 9.8 0 1 1 8.2 4.6Zm5.4-7.3c-.3-.2-1.7-.8-1.9-.9-.3-.1-.5-.2-.7.1l-.9 1.1c-.2.2-.3.2-.6.1a8 8 0 0 1-3.8-3.3c-.3-.4.3-.6.8-1.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.5.1-.7.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.2.2 2.1 3.3 5.2 4.6 1.9.8 2.7.9 3.7.7.6-.1 1.6-.7 1.8-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.4Z"/></svg>
}
export default function Home({ lang }: {lang:Locale}) {
  const t = homeCopy[lang]
  const [product, setProduct] = useState<string|null>(null)
  useScrollReveal()
  usePageScroll()
  function openContact(id?: string) {
    if (id) track('select_product', { product: id, language: lang })
    track('open_contact_modal', { product: id, language: lang })
    setProduct(id ?? '')
  }
  function directContact() {
    track('whatsapp_click', {language: lang})
    track('contact_intent', {language: lang})
  }
  return <>
    <div className="page-bg" aria-hidden="true">
      <span className="bg-grid" />
      <span className="bg-scan" />
      <span className="bg-pulse" />
      <i /><i /><i /><i /><i />
    </div>
    <div className="scroll-progress" aria-hidden="true"/>
    <a href="#main" className="skip-link">{t.skip}</a>
    <Header lang={lang} onContact={openContact} quickContact={
      <a className="float-contact" aria-label={t.float} href={contactUrl(t.generalMessage)} onClick={directContact} target="_blank" rel="noopener noreferrer"><WhatsAppMark/></a>
    }/>
    <main id="main">
      <Hero lang={lang} onContact={openContact}/>
      <Marquee items={t.marquee}/>
      <PlatformShowcase lang={lang}/>
      <Catalog lang={lang} onContact={openContact}/>
      <Sections lang={lang} onContact={openContact}/>
      <BusinessAssets lang={lang}/>
      <section className="final-cta"><div className="container final-inner"><div className="reveal"><h2>{t.endTitle} <em>{t.endAccent}</em></h2><p>{t.endText}</p><button className="button button-white" onClick={() => openContact()}><MessageCircle size={18}/>{t.consult}</button></div><div className="end-sculpture reveal-scale" data-parallax="0.08" aria-hidden="true"><i/><i/><i/><img src="/media/monogram.webp" width="512" height="412" alt="" loading="lazy"/></div></div></section>
    </main>
    <footer className="site-footer"><div className="container"><div className="footer-main">
      <div><a href="#inicio"><img src="/media/logo.webp" alt="Império Digital Ads" width="512" height="247" loading="lazy"/></a><p>{t.institution}</p></div>
      <nav aria-label={t.menu}><a href="#bms">{t.catalog}</a><a href="#solucoes">{t.solutions}</a><a href="#sobre">{t.about}</a><a href="#faq">{t.faq}</a></nav>
      <div className="footer-social"><a href={contactUrl(t.generalMessage)} onClick={directContact} target="_blank" rel="noopener noreferrer"><MessageCircle size={17}/>WhatsApp</a><a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={17}/>Instagram</a></div>
    </div><p className="footer-legal">{t.independence}</p><div className="footer-bottom"><span>© {new Date().getFullYear()} Império Digital Ads. {t.rights}</span><a href={'/' + lang + '/privacidade'}>{t.privacy}</a><button onClick={openPrivacyPreferences}>{t.preferences}</button></div></div></footer>
    <ContactDialog lang={lang} product={product} onClose={() => setProduct(null)}/>
    <PrivacyControls lang={lang}/>
  </>
}

