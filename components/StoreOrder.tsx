'use client'

import { useState } from 'react'
import { Minus, Plus, MessageCircle } from 'lucide-react'
import { contactUrl, type Locale } from '@/lib/business'
import { homeCopy } from '@/content/home'
import { storeCopy } from '@/content/store'

export default function StoreOrder({lang, model}: {lang: Locale; model: string}) {
  const [quantity, setQuantity] = useState(1)
  const t = storeCopy[lang]
  const message = homeCopy[lang].message(model) + ' ' + t.qty + ': ' + quantity + '.'
  return <section className="shop-order">
    <h2>{t.order}</h2>
    <div className="shop-line"><span>{t.selection}</span><strong>BM {model}</strong></div>
    <div className="shop-line"><span>{t.qty}</span><div className="shop-stepper">
      <button aria-label={t.qty + ' −1'} disabled={quantity === 1} onClick={() => setQuantity(q => Math.max(1, q - 1))}><Minus size={15}/></button>
      <output aria-live="polite">{quantity}</output>
      <button aria-label={t.qty + ' +1'} onClick={() => setQuantity(q => q + 1)}><Plus size={15}/></button>
    </div></div>
    <a className="shop-buy" href={contactUrl(message)}><MessageCircle size={19}/>{t.buy}</a>
    <p>{t.note}</p>
  </section>
}
