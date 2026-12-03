import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight, ChevronRight, Layers3 } from 'lucide-react'
import { isLocale, products, tags } from '@/lib/business'
import { homeCopy } from '@/content/home'
import { comparisonCopy } from '@/content/comparison'
import { storeCopy } from '@/content/store'
import { routeMetadata } from '@/lib/seo'
import StoreOrder from '@/components/StoreOrder'
import './store.css'

type Props = {params: Promise<{locale: string; item?: string[]}>}
async function selection(params: Props['params']) {
  const {locale, item} = await params
  if (!isLocale(locale)) notFound()
  const index = products.findIndex(p => p.id.toLowerCase() === item?.[0])
  if (item && (item.length !== 1 || index < 0)) notFound()
  return {lang: locale, index, product: products[index]}
}
export async function generateMetadata({params}: Props) {
  const {lang, product, index} = await selection(params)
  const name = product ? 'BM ' + (product.capacity ? product.id : homeCopy[lang].unlimited) : storeCopy[lang].title
  return routeMetadata(lang, '/catalago' + (product ? '/' + product.id.toLowerCase() : ''), name + ' | Império Digital',
    product ? name + '. ' + homeCopy[lang].profiles[index] + '. ' + storeCopy[lang].note : storeCopy[lang].intro,
    product?.image.replace('.png', '.webp'))
}
export default async function Store({params}: Props) {
  const {lang, index, product} = await selection(params)
  const t = storeCopy[lang], h = homeCopy[lang], c = comparisonCopy[lang]
  const base = '/' + lang + '/catalago'
  const model = product?.capacity ? product.id : h.unlimited
  return <main className="shop">
    <header className="shop-bar"><div className="shop-wrap">
      <Link href={'/' + lang}><img src="/media/logo-light.webp" alt="Império Digital Ads" width="96"/></Link>
      <nav aria-label={t.catalog}><Link href={'/' + lang}>{h.home}</Link><ChevronRight/><Link href={base}>{t.catalog}</Link>{product && <><ChevronRight/><strong>BM {model}</strong></>}</nav>
    </div></header>
    <div className="shop-wrap shop-main">{product ? <>
      <div className="shop-detail">
        <div className="shop-art"><img src={product.image.replace('.png','.webp')} alt={'BM ' + model}/></div>
        <div className="shop-info"><span className="shop-label"><Layers3/>Business Manager{product.capacity === null && ' Premium'}</span>
          <h1>BM {model}</h1><p>{h.profiles[index]}</p><StoreOrder lang={lang} model={model}/>
        </div>
      </div>
      <div className="shop-spec"><div><h2>{t.reach}</h2><strong>{product.capacity ? c.upTo + ' ' + product.capacity.toLocaleString(tags[lang]) : c.unlimited}</strong><p>{t.terms}</p></div>
        <div><h2>{t.example}</h2><p>{c.examples[index]}</p></div></div>
      <Link className="shop-back" href={base}>{h.compare}<ArrowUpRight size={16}/></Link>
    </> : <>
      <section className="shop-banner"><div><span className="shop-label"><Layers3/>Business Managers</span><h1>{t.title}</h1><p>{t.intro}</p></div></section>
      <div className="shop-grid">{products.map((p,i) => <Link className="shop-card" key={p.id} href={base + '/' + p.id.toLowerCase()}>
        <div className="shop-art"><img src={p.image.replace('.png','.webp')} alt="" width="720" height="720"/></div>
        <div className="shop-card-body"><small>Business Manager{!p.capacity && ' Premium'}</small><h2>BM {p.capacity ? p.id : h.unlimited}</h2><p>{h.profiles[i]}</p><span>{t.view}<ArrowUpRight size={17}/></span></div>
      </Link>)}</div>
    </>}</div>
  </main>
}
