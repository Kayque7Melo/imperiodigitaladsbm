'use client'

import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { BadgeCheck, Boxes, ChevronLeft, ChevronRight, Focus, Globe2, Headset, Layers3, MessageCircle, ShieldCheck, UsersRound } from 'lucide-react'
import { homeCopy } from '@/content/home'
import { BUSINESS, type Locale } from '@/lib/business'
import './hero-motion.css'

const scenes = ['hero-stack', 'hero-assembled', 'hero-detail']

// The silhouettes follow the materials in the original studio render. Moving
// them independently preserves its lighting, crown and surface detail.
function AssemblyMasks() {
  return <svg className="assembly-masks" width="0" height="0" aria-hidden="true" focusable="false">
    <defs>
      <clipPath id="imperio-blue-plate" clipPathUnits="objectBoundingBox">
        <path d="M.094 .319 Q.093 .297 .112 .283 L.483 .071 Q.518 .046 .55 .067 L.893 .289 Q.908 .3 .908 .325 L.907 .356 Q.906 .374 .893 .381 L.515 .624 Q.478 .649 .439 .621 L.111 .385 Q.094 .372 .094 .353Z"/>
      </clipPath>
      <clipPath id="imperio-glass-plate" clipPathUnits="objectBoundingBox">
        <path d="M.09 .478 Q.09 .457 .109 .449 L.169 .409 L.822 .406 L.886 .448 Q.898 .453 .898 .477 L.897 .522 Q.896 .536 .878 .546 L.516 .763 Q.473 .789 .434 .759 L.102 .529 Q.09 .525 .09 .51Z"/>
      </clipPath>
      <clipPath id="imperio-base-plate" clipPathUnits="objectBoundingBox">
        <path d="M.092 .627 Q.091 .61 .107 .599 L.171 .555 L.821 .543 L.879 .594 Q.895 .606 .895 .626 L.894 .679 Q.891 .701 .871 .709 L.509 .932 Q.471 .959 .43 .929 L.112 .703 Q.093 .691 .092 .674Z"/>
      </clipPath>
    </defs>
  </svg>
}

function MetricValue({ value }: { value: string }) {
  const match = value.match(/^(\d+)(.*)$/)
  const target = match ? Number(match[1]) : null
  const suffix = match ? match[2] : ''
  const ref = useRef<HTMLDListElement>(null)
  const [display, setDisplay] = useState(target === null ? value : String(target))
  useEffect(() => {
    if (target === null) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      setDisplay(String(target))
      return
    }
    const node = ref.current
    if (!node) return
    let frame = 0
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return
      observer.disconnect()
      const start = performance.now()
      const duration = 1500
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration)
        const eased = 1 - Math.pow(1 - progress, 3)
        setDisplay(String(Math.round(target * eased)))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, { threshold: 0.35 })
    observer.observe(node)
    return () => { observer.disconnect(); cancelAnimationFrame(frame) }
  }, [target])
  return <dd ref={ref}>{display}{suffix}</dd>
}

export default function Hero({ lang, onContact }: {lang: Locale; onContact: () => void}) {
  const t = homeCopy[lang]
  const [manualView, setManualView] = useState<number | null>(null)
  const [scrollView, setScrollView] = useState(0)
  const view = manualView ?? scrollView
  const sourceView = view
  const hero = useRef<HTMLElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)
  useEffect(() => {
    const section = hero.current
    const drawing = frame.current
    if (!section || !drawing || manualView !== null) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let ticket = 0
    let visible = true
    let previousView = 0
    const clamp = (value: number) => Math.max(0, Math.min(1, value))
    function render() {
      ticket = 0
      if (!section || !drawing) return
      const { height, top } = section.getBoundingClientRect()
      const distance = Math.min(height * .55, window.innerHeight * .65)
      const progress = preference.matches ? 0 : clamp((section.offsetTop - top) / Math.max(1, distance))
      const assembly = clamp(progress * scenes.length)
      const seated = clamp((assembly - .52) / .32)
      drawing.style.setProperty('--assembly', assembly.toFixed(4))
      drawing.style.setProperty('--seated', (seated * seated * (3 - 2 * seated)).toFixed(4))
      const nextView = Math.min(scenes.length - 1, Math.floor(progress * scenes.length))
      drawing.dataset.assembling = String(nextView === 0 && progress > .002)
      if (progress > .06) drawing.dataset.loadFinal = 'true'
      if (nextView !== previousView) {
        previousView = nextView
        setScrollView(nextView)
      }
    }
    function schedule() {
      if (visible && !ticket) ticket = requestAnimationFrame(render)
    }
    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) schedule()
    })
    observer?.observe(section)
    render()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    preference.addEventListener('change', render)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      preference.removeEventListener('change', render)
      cancelAnimationFrame(ticket)
      observer?.disconnect()
    }
  }, [manualView])
  function change(delta: number) {
    setManualView(current => ((current ?? scrollView) + delta + scenes.length) % scenes.length)
  }
  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || !frame.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    frame.current.style.setProperty('--move-x', ((event.clientX - rect.left) / rect.width - .5) * 12 + 'px')
    frame.current.style.setProperty('--move-y', ((event.clientY - rect.top) / rect.height - .5) * 8 + 'px')
  }
  const metrics = [[UsersRound, BUSINESS.clients, t.clients], [Headset, BUSINESS.support + 'h', t.support], [ShieldCheck, BUSINESS.warranty + 'h', t.warranty], [Globe2, 'Global', t.global]] as const
  return <>
    <link rel="preload" as="image" href="/media/hero-stack-small.webp" fetchPriority="high" media="(max-width: 600px)"/>
    <link rel="preload" as="image" href="/media/hero-stack.webp" fetchPriority="high" media="(min-width: 601px)"/>
    <section id="inicio" ref={hero} className="hero" aria-labelledby="hero-title">
      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="eyebrow hero-eyebrow"><BadgeCheck size={16} aria-hidden="true"/>{t.eyebrow}</div>
          <h1 id="hero-title"><span>{t.title[0]}</span><span>{t.title[1]} <em>{t.title[2]}</em></span></h1>
          <p>{t.intro}</p>
          <div className="hero-actions">
            <button className="button button-blue" onClick={onContact}><MessageCircle size={18}/>{t.consult}</button>
            <a className="button button-light" href="#bms"><Layers3 size={17}/>{t.explore}</a>
          </div>
        </div>
        <div className="scene" role="group" aria-label={t.slide} aria-roledescription={lang === 'en' ? 'carousel' : lang === 'es' ? 'carrusel' : 'carrossel'}>
          <div className="scene-drawing" ref={frame} data-manual={manualView !== null} onPointerMove={move} onPointerLeave={() => { frame.current?.style.setProperty('--move-x','0px'); frame.current?.style.setProperty('--move-y','0px') }}
            onTouchStart={event => { touch.current = { x:event.touches[0].clientX, y:event.touches[0].clientY } }}
            onTouchEnd={event => { if (!touch.current) return; const x = event.changedTouches[0].clientX - touch.current.x; const y = event.changedTouches[0].clientY - touch.current.y; if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y) * 1.5) change(x < 0 ? 1 : -1); touch.current = null }}>
            <div className="blueprint-lines" data-parallax="0.05" aria-hidden="true"><i/><i/><i/><i/></div>
            <div className="scene-orbit" data-parallax="0.03" aria-hidden="true"/><div className="scene-orbit orbit-two" data-parallax="0.04" aria-hidden="true"/>
            <AssemblyMasks/>
            <div className={'hero-object object-' + sourceView} key={sourceView}>
              <div className="hero-stage">
                <picture>
                  <source media="(max-width: 600px)" srcSet={'/media/' + scenes[sourceView] + '-small.webp'}/>
                  <img src={'/media/' + scenes[sourceView] + '.webp'} alt={t.alts[view]} fetchPriority={sourceView === 0 ? 'high' : 'auto'} width="1152" height="1152" draggable={false}/>
                </picture>
                {manualView === null && <div className="hero-assembly" aria-hidden="true">
                  <div className="hero-moving-parts"><i className="hero-base"/><i className="hero-glass"/><i className="hero-crown"/></div>
                  <i className="hero-seated"/>
                </div>}
              </div>
            </div>
            <div className="drawing-mark mark-nw" aria-hidden="true"/><div className="drawing-mark mark-se" aria-hidden="true"/>
          </div>
          <div className="scene-control">
            <span className="scene-icon" aria-hidden="true">{view === 0 ? <Layers3 size={17}/> : view === 1 ? <Boxes size={17}/> : <Focus size={17}/>}</span>
            <span className="scene-caption" aria-live={manualView === null ? 'off' : 'polite'}>{t.views[view]}</span>
            <span className="scene-divider"/>
            <span className="scene-count"><b>{String(view+1).padStart(2,'0')}</b> / 03</span>
            <button aria-label={t.prev} onClick={() => change(-1)}><ChevronLeft size={16}/></button>
            <button aria-label={t.next} onClick={() => change(1)}><ChevronRight size={16}/></button>
          </div>
        </div>
      </div>
    </section>
    <section className="metrics" aria-label={lang === 'pt' ? 'Indicadores da Império Digital' : lang === 'en' ? 'Império Digital in numbers' : 'Indicadores de Império Digital'}>
      <div className="container metrics-inner">{metrics.map(([Icon, value, label]) => <div className="metric" key={label}><div className="metric-icon" aria-hidden="true"><Icon size={23} strokeWidth={1.65}/></div><dl><dt>{label}</dt><MetricValue value={String(value)}/></dl></div>)}</div>
    </section>
  </>
}
