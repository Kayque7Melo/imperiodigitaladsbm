import { headers } from 'next/headers'
import { validLocale } from '../lib/seo'
import '../components/privacy.css'

const copy = {
  pt: ['Página não encontrada', 'O endereço pode ter mudado. Você pode voltar ao início para consultar as estruturas disponíveis.', 'Voltar ao início'],
  en: ['Page not found', 'This address may have changed. Return home to explore available Business Managers.', 'Return home'],
  es: ['Página no encontrada', 'Es posible que la dirección haya cambiado. Vuelve al inicio para consultar las estructuras disponibles.', 'Volver al inicio']
}

export default async function NotFound() {
  const preferred = (await headers()).get('x-imperio-locale') ?? 'pt'
  const lang = validLocale(preferred) ? preferred : 'pt'
  const [title, body, action] = copy[lang]
  return <main className="imp-privacy" lang={lang}><article className="imp-privacy-wrap imp-privacy-body">
    <p>404</p><h1>{title}</h1><p>{body}</p><a href={'/' + lang}>{action}</a>
  </article></main>
}
