import { headers } from 'next/headers'
import { validLocale } from '../lib/seo'
import { House } from 'lucide-react'
import DisconnectedScene from '@/components/DisconnectedScene'
import '../components/not-found.css'

const copy = {
  pt: ['Página não encontrada', 'O endereço pode ter mudado. Você pode voltar ao início para consultar as estruturas disponíveis.', 'Voltar ao início'],
  en: ['Page not found', 'This address may have changed. Return home to explore available Business Managers.', 'Return home'],
  es: ['Página no encontrada', 'Es posible que la dirección haya cambiado. Vuelve al inicio para consultar las estructuras disponibles.', 'Volver al inicio']
}

export default async function NotFound() {
  const preferred = (await headers()).get('x-imperio-locale') ?? 'pt'
  const lang = validLocale(preferred) ? preferred : 'pt'
  const [title, body, action] = copy[lang]
  const home = '/' + lang
  return <div className="missing-page" lang={lang === 'pt' ? 'pt-BR' : lang}>
    <header className="missing-header"><div className="container">
      <a href={home} aria-label={'Império Digital — ' + action}><img src="/media/logo.webp" width="320" height="154" alt="Império Digital Ads"/></a>
    </div></header>
    <main className="container missing-layout" aria-labelledby="missing-title">
      <div className="missing-copy">
        <p className="missing-code">404</p><h1 id="missing-title">{title}</h1>
        <p className="missing-description">{body}</p>
        <a className="button button-blue" href={home}><House size={17} aria-hidden="true"/>{action}</a>
      </div>
      <DisconnectedScene/>
    </main>
  </div>
}
