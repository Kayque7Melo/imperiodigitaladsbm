'use client'

import { useRef, useEffect, useState } from 'react'
import { BadgeCheck, ListFilter, MessageCircle, X } from 'lucide-react'
import { homeCopy } from '@/content/home'
import { products, tags, type Locale } from '@/lib/business'
import { track } from '@/lib/analytics'

export function ProductModel({ index }: {index: number}) {
  return <div aria-hidden="true" className={'product-model model-' + index}><div className="model-axis">{Array.from({ length: index === 4 ? 5 : index + 2 }, (_, i) => <i key={i} style={{ '--layer': i } as React.CSSProperties}/>)}</div></div>
}

export default function Catalog({ lang, onContact }: {lang:Locale; onContact:(product?:string)=>void}) {
  const t = homeCopy[lang]
  const [compare, setCompare] = useState(false)
  const list = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const grid = list.current
    if (!grid) return
    const cards = Array.from(grid.querySelectorAll<HTMLElement>('.product-card'))
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = true
    let ticket = 0
    const clamp = (value: number) => Math.min(1, Math.max(0, value))
    function render() {
      ticket = 0
      if (!grid) return
      if (preference.matches) {
        for (const card of cards) card.style.removeProperty('--parts-open')
        return
      }
      const row = grid.getBoundingClientRect()
      const horizontal = grid.scrollWidth > grid.clientWidth + 1
      const viewport = window.innerHeight
      const openness = cards.map((card, i) => {
        const bounds = card.getBoundingClientRect()
        const stagger = horizontal ? 0 : i * 11
        const fromBottom = clamp((viewport - bounds.top - stagger) / Math.min(320, viewport * .36))
        const fromRight = horizontal ? clamp((row.right - bounds.left) / (bounds.width * .87)) : 1
        const progress = fromBottom * fromRight
        return (1 - progress * progress * (3 - 2 * progress)).toFixed(3)
      })
      cards.forEach((card, i) => card.style.setProperty('--parts-open', openness[i]))
    }
    function schedule() {
      if (visible && !preference.matches && !ticket) ticket = requestAnimationFrame(render)
    }
    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) schedule()
    }, { rootMargin: '60px' })
    observer?.observe(grid)
    render()
    window.addEventListener('scroll', schedule, { passive: true })
    grid.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    preference.addEventListener('change', render)
    return () => {
      observer?.disconnect()
      window.removeEventListener('scroll', schedule)
      grid.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      preference.removeEventListener('change', render)
      cancelAnimationFrame(ticket)
    }
  }, [compare])
  useEffect(() => {
    if (!list.current || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        track('view_product', { product: (entry.target as HTMLElement).dataset.product, language: lang })
        observer.unobserve(entry.target)
      }
    }, { threshold: .45 })
    for (const card of list.current.children) observer.observe(card)
    return () => observer.disconnect()
  }, [lang])
  return <section id="bms" className="catalog container" aria-labelledby="catalog-heading">
    <div className="catalog-head"><div>
      <div className="eyebrow section-label"><span className="label-rule"/>{t.catalogLabel}</div>
      <h2 id="catalog-heading">{t.catalogTitle} <em>{t.catalogAccent}</em></h2>
      <p>{t.catalogDesc}</p>
    </div><button className={'compare-button' + (compare ? ' selected' : '')} onClick={() => setCompare(!compare)} aria-expanded={compare} aria-controls="model-comparison">{compare ? <X size={16}/> : <ListFilter size={17}/>} {compare ? t.hideCompare : t.compare}</button></div>
    <div id="model-comparison" hidden={!compare} className="comparison"><table><caption className="sr-only">{t.compare}</caption><thead><tr>{[t.model,t.capacity,t.fit,t.verification,t.availability].map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead><tbody>{products.map((product,i) => <tr key={product.id}><th scope="row">BM {product.capacity ? product.id : t.unlimited}</th><td data-label={t.capacity}>{product.capacity?.toLocaleString(tags[lang]) ?? t.unlimited}</td><td data-label={t.fit}>{t.profiles[i]}</td><td data-label={t.verification}>{t.verified}</td><td data-label={t.availability}><button onClick={() => onContact(product.id)}>{t.onRequest}</button></td></tr>)}</tbody></table><button className="comparison-help" onClick={() => onContact()}><MessageCircle size={16}/>{t.ask}</button></div>
    <div className="product-list" ref={list}>{products.map((product, i) => <article className={'product-card card-' + i} key={product.id} data-product={product.id}>
      <div className="product-visual" aria-hidden="true"><div className="catalog-assembly">
        <img src={product.image} alt="" width="1024" height="1024" loading="lazy"/>
      </div></div>
      <div className="product-info"><div className="product-type">Business Manager{i === 4 && ' Premium'}</div><h3>{product.capacity ? product.id : t.unlimited}</h3><p>{t.profiles[i]}</p>
      <div className="product-terms"><span>{t.price}</span><small>{t.available}</small></div>
      <button className="product-button" aria-label={(i === 4 ? t.consult : t.get) + ' · BM ' + (product.capacity ? product.id : t.unlimited)} onClick={() => onContact(product.id)}><MessageCircle size={15}/>{i === 4 ? t.consult : t.get}</button></div>
    </article>)}</div>
    <p className="catalog-note"><BadgeCheck size={17}/>{t.condition}</p>
  </section>
}
