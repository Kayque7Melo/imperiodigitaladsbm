'use client'

import { useEffect, useRef, type PointerEvent } from 'react'
import { ChevronDown, Layers3, MessagesSquare } from 'lucide-react'
import type { Locale } from '@/lib/business'
import './business-assets.css'

const copy = {
  pt: {
    title: 'Por dentro de uma BM.', intro: 'Conheça duas partes da operação e o que conferir antes de escolher sua estrutura.',
    cards: [
      ['Ativos e permissões', 'Na Meta, a empresa organiza páginas, contas de anúncios e as pessoas que podem acessá-las.', 'O que conferir na BM?', 'Confira quais ativos pertencem à empresa e quais permissões sua equipe terá para administrar cada um.'],
      ['Da conta à conversa', 'No WhatsApp Business, a conta empresarial e o número de telefone fazem parte da estrutura de comunicação.', 'O que conferir para usar a API?', 'Verifique a elegibilidade da conta, a integração do número e o consentimento de quem vai receber as mensagens.'],
    ],
  },
  en: {
    title: 'Inside a Business Manager.', intro: 'Explore two parts of the operation and what to check before choosing a structure.',
    cards: [
      ['Assets and permissions', 'On Meta, a business organizes its Pages, ad accounts and the people who can access them.', 'What should I check in the BM?', 'Confirm which assets the business owns and which permissions your team will have for each one.'],
      ['From account to conversation', 'On WhatsApp Business, the business account and phone number are part of the messaging setup.', 'What should I check for the API?', 'Check account eligibility, phone number integration and consent from the people who will receive messages.'],
    ],
  },
  es: {
    title: 'Por dentro de una BM.', intro: 'Conoce dos partes de la operación y qué revisar antes de elegir tu estructura.',
    cards: [
      ['Activos y permisos', 'En Meta, la empresa organiza páginas, cuentas publicitarias y las personas que pueden acceder a ellas.', '¿Qué debo revisar en la BM?', 'Comprueba qué activos pertenecen a la empresa y qué permisos tendrá tu equipo sobre cada uno.'],
      ['De la cuenta a la conversación', 'En WhatsApp Business, la cuenta empresarial y el número de teléfono forman parte de la estructura de comunicación.', '¿Qué debo revisar para usar la API?', 'Revisa la elegibilidad de la cuenta, la integración del número y el consentimiento de quienes recibirán los mensajes.'],
    ],
  },
}

function BrandObject({ brand }: { brand: string }) {
  const frame = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = frame.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => { node.dataset.visible = String(entry.isIntersecting && !document.hidden) })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const node = event.currentTarget
    const box = node.getBoundingClientRect()
    node.style.setProperty('--tilt-y', ((event.clientX-box.left)/box.width*18-9).toFixed(2)+'deg')
    node.style.setProperty('--tilt-x', (6-(event.clientY-box.top)/box.height*12).toFixed(2)+'deg')
  }
  return <div ref={frame} className="asset-studio" aria-hidden="true" onPointerMove={tilt} onPointerLeave={event=>{
    event.currentTarget.style.removeProperty('--tilt-y')
    event.currentTarget.style.removeProperty('--tilt-x')
  }}>
    <div className="asset-lines"/><div className="asset-floor"><i/><i/></div>
    <div className="asset-camera"><div className="asset-float"><div className="asset-tile">
      <i className="asset-rim"/><div className="asset-face"><div className="asset-mark"/></div>
    </div></div></div>
    <span className="asset-brand">{brand}</span>
  </div>
}

export default function BusinessAssets({lang}:{lang:Locale}) {
  const t = copy[lang]
  return <section className="assets-section" id="por-dentro-da-bm" aria-labelledby="assets-title">
    <div className="container">
      <div className="assets-heading"><h2 id="assets-title">{t.title}</h2><p>{t.intro}</p></div>
      <div className="assets-grid">{t.cards.map(([title,summary,question,answer],i)=>{
        const brand = i===0 ? 'Meta' : 'WhatsApp Business'
        const Icon = i===0 ? Layers3 : MessagesSquare
        return <article className={'asset-card '+(i===0?'asset-meta':'asset-wa')} key={brand}>
          <BrandObject brand={brand}/>
          <div className="asset-info"><h3><Icon size={21} strokeWidth={1.7}/>{title}</h3><p>{summary}</p>
          <details><summary>{question}<ChevronDown size={16}/></summary><p>{answer}</p></details></div>
        </article>
      })}</div>
    </div>
  </section>
}

