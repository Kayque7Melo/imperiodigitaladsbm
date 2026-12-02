'use client'

import { useEffect, useRef, type KeyboardEvent, type MouseEvent } from 'react'
import { MessageCircle, X } from 'lucide-react'
import { homeCopy } from '@/content/home'
import { contactUrl, products, type Locale } from '@/lib/business'
import { track } from '@/lib/analytics'
import { ProductModel } from './Catalog'

export default function ContactDialog({ lang, product, onClose }: { lang:Locale; product:string|null; onClose:()=>void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const contactLink = useRef<HTMLAnchorElement>(null)
  const t = homeCopy[lang]
  useEffect(() => {
    if (product === null) return
    const element = dialog.current
    if (!element) return
    const trigger = document.activeElement as HTMLElement | null
    element.showModal()
    const prior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      element.close()
      document.body.style.overflow = prior
      trigger?.focus({ preventScroll: true })
    }
  }, [product])
  const index = products.findIndex(item => item.id === product)
  const specific = index !== -1
  const display = index === 4 ? t.unlimited : product
  const message = specific ? t.message(display ?? '') : t.generalMessage

  function cycleFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== 'Tab') return
    const start = event.shiftKey ? closeButton.current : contactLink.current
    const end = event.shiftKey ? contactLink.current : closeButton.current
    if (document.activeElement === start && end) {
      event.preventDefault()
      end.focus()
    }
  }
  function backdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target !== event.currentTarget) return
    const box = event.currentTarget.getBoundingClientRect()
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) onClose()
  }
  return <dialog ref={dialog} className="contact-dialog" aria-labelledby="contact-title" aria-describedby="contact-desc"
    onKeyDown={cycleFocus} onCancel={event => { event.preventDefault(); onClose() }} onClick={backdropClick}>
    <div className="dialog-inner">
      <button ref={closeButton} className="dialog-close" aria-label={t.close} onClick={onClose}><X size={19}/></button>
      <div className="dialog-art">{specific ? <ProductModel index={index}/> : product !== null && <img src="/media/hero-stack-small.webp" alt="" width="624" height="624"/>}</div>
      <div className="dialog-copy"><span className="eyebrow section-label"><span className="label-rule"/>Império Digital Ads</span>
      <h2 id="contact-title">{specific ? t.modalProduct + ' ' + display : t.modalGeneral}</h2>
      <p id="contact-desc">{specific ? t.profiles[index].replace(/\.$/, '') + '. ' + t.modalCopy : t.modalText}</p>
      {specific && <p className="modal-price">{t.price}</p>}
      <a ref={contactLink} className="button button-blue" href={contactUrl(message)} target="_blank" rel="noopener noreferrer" onClick={() => { track('whatsapp_click', { product: product || undefined, language: lang }); track('contact_intent', { product: product || undefined, language: lang }) }}><MessageCircle size={18}/>{t.whatsapp}</a></div>
    </div>
  </dialog>
}

