import { notFound } from 'next/navigation'
import { BadgeCheck, CreditCard, MessageCircle } from 'lucide-react'
import { contactUrl, isLocale } from '@/lib/business'
import { routeMetadata } from '@/lib/seo'
import { verified } from '@/content/verified'
import '../guia/guide.css'
import '../catalago/[[...item]]/store.css'

type Props = { params: Promise<{locale: string}> }
export async function generateMetadata({params}: Props) {
  const {locale} = await params
  if (!isLocale(locale)) notFound()
  const t = verified[locale]
  return routeMetadata(locale, '/bm-verificada', t.title + ' | Império Digital', t.intro)
}
const icons = [BadgeCheck, CreditCard, MessageCircle]
export default async function VerifiedPage({params}: Props) {
  const {locale} = await params
  if (!isLocale(locale)) notFound()
  const base = '/' + locale
  const t = verified[locale]
  return <main className="imp-guide"><div className="imp-guide-wrap">
    <nav className="imp-guide-nav"><a href={base}><img src="/media/logo.webp" alt="Império Digital" width="105" height="52"/></a><span><a href={base}>{t.home}</a> / {t.name}</span></nav>
    <section className="shop-banner verified-banner"><div><h1>{t.title}</h1><p>{t.intro}</p><a className="button button-blue" href={contactUrl(t.consult + ' · Império Digital')}>{t.consult}</a></div></section>
    <article className="imp-guide-body"><section className="imp-guide-section"><h2>{t.heading}</h2>
      <div className="imp-guide-cards">{t.cards.map(([heading,body],i) => { const Icon = icons[i]; return <div key={heading} className="imp-guide-card"><Icon aria-hidden="true"/><h3>{heading}</h3><p>{body}</p></div> })}</div></section>
      <section className="imp-guide-section"><h2>{t.tier}</h2><p>{t.example}</p>
        <ul className="imp-guide-categories">{['250','2K'].map(id => <li key={id}><a href={base + '/catalago/' + id.toLowerCase()}>BM {id}</a></li>)}</ul>
        <a href="https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account/">{t.source}</a>
      </section>
      <section className="imp-guide-section imp-guide-faq"><h2>{t.faq}</h2>{t.questions.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
      <div className="imp-guide-cta"><a className="button button-blue" href={base + '/catalago'}>{t.catalog}</a> <a className="button" href={base + '/guia'}>{t.guide}</a></div>
    </article>
  </div></main>
}
