import { notFound } from 'next/navigation'
import { BUSINESS } from '../../../lib/business'
import { pageMetadata, validLocale } from '../../../lib/seo'
import { availableProviders } from '../../../lib/analytics'
import PrivacyControls, { PrivacyLanguages, PrivacySettingsButton } from '../../../components/PrivacyControls'

const text = {
  pt: {
    title: 'Política de privacidade', nav: 'Idioma', home: 'Voltar ao início',
    intro: 'Esta política explica como a Império Digital trata informações durante a sua visita ao site e ao encaminhar você para o atendimento comercial.',
    access: ['Navegação', 'Ao abrir uma página, seu navegador informa ao serviço de hospedagem o endereço IP, a página solicitada e dados técnicos da conexão. Essas informações permitem entregar o conteúdo e preservar o funcionamento do site.'],
    choices: ['Suas preferências', 'Ao escolher o idioma, um cookie próprio guarda sua escolha por até um ano. Sua decisão sobre a medição opcional fica no armazenamento local do navegador até você alterá-la ou limpar os dados do site.'],
    measure: ['Medição opcional', 'As ferramentas de análise e publicidade estão desativadas nesta versão. Você pode consultar o estado da medição nas preferências de privacidade.'],
    enabled: 'Com sua permissão, as ferramentas selecionadas podem gravar identificadores em cookies e receber informações sobre visitas, idioma, categorias consultadas e cliques de contato. Esses eventos medem o interesse comercial. A contagem de cliques no WhatsApp termina quando você deixa o site.',
    campaign: 'Quando configuradas, as etiquetas públicas de campanhas aprovadas são guardadas durante a sessão da aba, após sua autorização. As preferências permitem retirar essa autorização a qualquer momento.',
    services: 'Ferramentas disponíveis nesta versão', external: ['WhatsApp e Instagram', 'Os botões de atendimento e o perfil no Instagram abrem serviços externos com políticas próprias. No WhatsApp você pode revisar a mensagem sugerida antes de enviá-la. O site não recebe o conteúdo das conversas nem solicita senhas ou dados de pagamento.'],
    rights: ['Seus direitos e contato', 'Você pode solicitar confirmação de tratamento, acesso, correção e, nas hipóteses aplicáveis, exclusão de dados. Para tratar dessas solicitações com a Império Digital, use o WhatsApp comercial.'],
    contact: 'Falar sobre privacidade', guidance: 'Orientações da ANPD sobre os direitos dos titulares'
  },
  en: {
    title: 'Privacy policy', nav: 'Language', home: 'Return home',
    intro: 'This policy explains how Império Digital handles information when you visit our site and when we direct you to our sales team.',
    access: ['Browsing', 'When you open a page, your browser provides the hosting service with your IP address, the requested page and technical connection details. This lets the service deliver the content and keep the site running.'],
    choices: ['Your preferences', 'When you choose a language, a first-party cookie remembers it for up to one year. Your optional measurement choices remain in your browser’s local storage until you change them or clear the site data.'],
    measure: ['Optional measurement', 'Analytics and advertising tools are disabled in this version. You can check the current status in your privacy preferences.'],
    enabled: 'With your permission, the selected tools may set cookie identifiers and receive information about visits, language, product categories viewed and contact clicks. We use these events to measure commercial interest. WhatsApp click measurement ends when you leave the site.',
    campaign: 'When configured, approved public campaign tags are stored for the current tab session after you grant consent. You can withdraw your permission at any time in your privacy preferences.',
    services: 'Tools available in this version', external: ['WhatsApp and Instagram', 'Contact buttons and the Instagram profile open external services with their own privacy policies. On WhatsApp, you can review the suggested message before sending it. This site does not receive your conversation or request passwords or payment details.'],
    rights: ['Your rights and contact', 'You can request confirmation of processing, access, correction and, where applicable, deletion of your data. Please contact Império Digital through our commercial WhatsApp number to make a request.'],
    contact: 'Contact us about privacy', guidance: 'Brazilian data protection authority guidance on your rights'
  },
  es: {
    title: 'Política de privacidad', nav: 'Idioma', home: 'Volver al inicio',
    intro: 'Esta política explica cómo Império Digital trata la información durante tu visita al sitio y al dirigirte al equipo comercial.',
    access: ['Navegación', 'Al abrir una página, tu navegador facilita al servicio de alojamiento la dirección IP, la página solicitada y datos técnicos de conexión. Esta información permite entregar el contenido y mantener el funcionamiento del sitio.'],
    choices: ['Tus preferencias', 'Cuando eliges el idioma, una cookie propia guarda tu selección hasta un año. Tu decisión sobre la medición opcional permanece en el almacenamiento local del navegador hasta que la cambies o borres los datos del sitio.'],
    measure: ['Medición opcional', 'Las herramientas de análisis y publicidad están desactivadas en esta versión. Puedes consultar su estado en las preferencias de privacidad.'],
    enabled: 'Con tu permiso, las herramientas seleccionadas pueden guardar identificadores en cookies y recibir información sobre visitas, idioma, categorías consultadas y clics de contacto. Estos eventos miden el interés comercial. La medición de clics en WhatsApp termina cuando sales del sitio.',
    campaign: 'Si están configuradas, las etiquetas públicas de campañas aprobadas se guardan durante la sesión de la pestaña después de que des tu consentimiento. Puedes retirarlo en cualquier momento en las preferencias de privacidad.',
    services: 'Herramientas disponibles en esta versión', external: ['WhatsApp e Instagram', 'Los botones de contacto y el perfil de Instagram abren servicios externos con políticas propias. En WhatsApp puedes revisar el mensaje sugerido antes de enviarlo. El sitio no recibe el contenido de las conversaciones ni solicita contraseñas o datos de pago.'],
    rights: ['Tus derechos y contacto', 'Puedes solicitar confirmación del tratamiento, acceso, rectificación y, cuando corresponda, eliminación de tus datos. Para tramitar estas solicitudes con Império Digital, utiliza nuestro WhatsApp comercial.'],
    contact: 'Consultar sobre privacidad', guidance: 'Guía de la autoridad brasileña de protección de datos sobre tus derechos'
  }
}

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  if (!validLocale(locale)) notFound()
  return pageMetadata(locale, 'privacy')
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params
  if (!validLocale(locale)) notFound()
  const t = text[locale]
  const providers = [availableProviders.analytics && 'Google Analytics 4', availableProviders.marketing && 'Meta Pixel'].filter(Boolean)
  return <main className="imp-privacy" lang={locale === 'pt' ? 'pt-BR' : locale}>
    <div className="imp-privacy-wrap">
      <div className="imp-privacy-nav">
        <a href={'/' + locale} aria-label={t.home}><img src="/media/logo.webp" alt="Império Digital" width="105" height="52"/></a>
        <PrivacyLanguages lang={locale} label={t.nav}/>
      </div>
      <article className="imp-privacy-body">
        <h1>{t.title}</h1><p>{t.intro}</p>
        {[t.access, t.choices].map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
        <section><h2>{t.measure[0]}</h2>{providers.length ? <>
          <p>{t.services} — {providers.join(', ')}.</p><p>{t.enabled}</p><p>{t.campaign}</p>
        </> : <p>{t.measure[1]}</p>}<PrivacySettingsButton lang={locale}/></section>
        <section><h2>{t.external[0]}</h2><p>{t.external[1]}</p></section>
        <section><h2>{t.rights[0]}</h2><p>{t.rights[1]}</p><p><a href={'https://wa.me/' + BUSINESS.phone} target="_blank" rel="noopener noreferrer">{t.contact}</a></p>
          <p><a href="https://www.gov.br/anpd/pt-br/assuntos/titular-de-dados/direito-dos-titulares" target="_blank" rel="noopener noreferrer">{t.guidance}</a></p>
        </section>
      </article>
      <a className="imp-privacy-home" href={'/' + locale}>{t.home}</a>
    </div>
    <PrivacyControls lang={locale}/>
  </main>
}
