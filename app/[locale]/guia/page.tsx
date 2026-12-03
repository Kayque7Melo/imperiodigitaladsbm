import { notFound } from 'next/navigation'
import { headers } from 'next/headers'
import type { CSSProperties } from 'react'
import { BadgeCheck, Building2, CreditCard, Flame, Layers3, LineChart, ShoppingCart, TrendingUp } from 'lucide-react'
import { BUSINESS, contactUrl, locales, products, type Locale } from '../../../lib/business'
import { pageMetadata, validLocale } from '../../../lib/seo'
import './guide.css'

type Props = { params: Promise<{ locale: string }> }
type Topic = [heading: string, body: string]
type TopicCard = { title: string; body: string; tags: string[] }

type GuideText = {
  label: string
  title: string
  lead: string
  nav: string
  home: string
  categories: string
  topics: Topic[]
  terms: string
  termList: string[]
  faq: string
  questions: Topic[]
  subjectsLabel: string
  subjectsTitle: string
  subjectsLead: string
  subjects: TopicCard[]
  ctaTitle: string
  ctaText: string
  ctaWhatsApp: string
  ctaCatalog: string
  whatsapp: string
}

const cardIcons = [Building2, ShoppingCart, Flame, BadgeCheck, CreditCard, Layers3, LineChart, TrendingUp] as const

const text: Record<Locale, GuideText> = {
  pt: {
    label: 'Guia',
    title: 'Business Manager: compra, venda e contingência de BM',
    lead: 'Reunimos as dúvidas mais comuns sobre o Business Manager da Meta: o que é uma BM, o que muda entre as categorias de gasto, como funcionam a compra e a venda de BM e para que serve uma estrutura de contingência para Facebook.',
    nav: 'Idioma',
    home: 'Ir para o site',
    categories: 'Categorias disponíveis',
    topics: [
      ['O que é uma BM', 'BM é a abreviação de Business Manager, o Gerenciador de Negócios da Meta. É o ambiente que reúne as páginas, as contas de anúncios, os pixels e as pessoas que administram uma empresa no Facebook e no Instagram.'],
      ['BM, Facebook e Meta Business', 'A Meta é a empresa por trás do Facebook, do Instagram e do WhatsApp. O Meta Business, também chamado de Gerenciador de Negócios, é a estrutura que conecta esses ativos. Quando alguém menciona uma BM de Facebook, está falando desse mesmo gerenciador vinculado ao Facebook.'],
      ['BM de 2K, 10K, 100K e ilimitada', 'As categorias se diferenciam pela faixa de gasto suportada e pelo nível de verificação dos ativos. Uma BM de 2K atende operações que precisam de mais margem do que a categoria de 250. As faixas de 10K, 100K e ilimitada acompanham volumes maiores de investimento.'],
      ['Compra de BM', 'Na compra de BM vale observar a categoria de gasto, o nível de verificação do Business, a consistência dos ativos vinculados e o histórico da estrutura. Uma BM verificada reduz o tempo gasto na configuração do Facebook Ads.'],
      ['Venda de BM', 'A venda de BM costuma fazer sentido para quem mantém várias estruturas e prefere concentrar o investimento nas que estão em uso. O ponto central é a transferência segura do controle dos ativos que acompanham a BM.'],
      ['Contingência de Facebook e BM', 'Uma estrutura de contingência é uma BM de reserva, pronta para assumir o lugar da principal caso uma conta passe por restrição. O objetivo é continuidade: a operação segue ativa enquanto a análise é concluída. O uso deve respeitar as políticas de anúncios da Meta.'],
      ['Facebook Ads, conta de anúncios e API oficial do WhatsApp', 'O Facebook Ads é a central de anúncios da Meta. A conta de anúncios fica dentro da BM e é por ela que as campanhas são veiculadas. A API oficial do WhatsApp permite atendimento em escala a partir de um número verificado, ligado à mesma estrutura de negócios.'],
      ['Segurança da estrutura', 'Ative a verificação em duas etapas, limite o número de administradores, revise os acessos com regularidade e mantenha os dados de cobrança atualizados. Uma estrutura organizada reduz o risco de bloqueio e facilita a recuperação de acesso.']
    ],
    terms: 'Termos relacionados',
    termList: ['BM', 'BM de 250', 'BM de 2K', 'BM de 10K', 'BM de 100K', 'BM ilimitada', 'compra de BM', 'venda de BM', 'contingência de Facebook', 'contingência de BM', 'Meta Business', 'Meta Business Manager', 'Gerenciador de Negócios', 'Business Manager verificado', 'Facebook Ads', 'conta de anúncios', 'API oficial do WhatsApp', 'estrutura para agência', 'estrutura para e-commerce', 'BM Brasil e exterior'],
    faq: 'Perguntas frequentes',
    questions: [
      ['O que significa BM?', 'BM é a abreviação de Business Manager, o Gerenciador de Negócios da Meta. Nele ficam as páginas, as contas de anúncios, os pixels e os usuários de uma empresa.'],
      ['O que é uma BM de 2K?', 'É uma estrutura com faixa de gasto de aproximadamente 2 mil por ciclo. É usada por operações que precisam de mais margem que uma BM de 250 e que ainda não exigem as categorias de 10K ou 100K.'],
      ['Vocês fazem compra e venda de BM?', 'Sim. A Império Digital trabalha com compra e venda de Business Managers nas categorias 250, 2K, 10K, 100K e ilimitada. As condições e a disponibilidade são confirmadas pelo WhatsApp.'],
      ['Para que serve a contingência de BM?', 'Serve para manter a operação ativa quando a estrutura principal sofre uma restrição. Uma BM de reserva permite continuar anunciando enquanto o caso é analisado.'],
      ['Qual a diferença entre BM de 10K e BM ilimitada?', 'A BM de 10K suporta um volume de gasto maior que a de 2K, e a categoria ilimitada é voltada a operações de alto investimento, sem o teto das demais faixas.'],
      ['Como começar?', 'Fale com a equipe pelo WhatsApp. Informe o volume de investimento e o objetivo da operação para receber a indicação da categoria mais adequada.']
    ],
    subjectsLabel: 'Além do básico',
    subjectsTitle: 'Outros temas sobre BM e anúncios',
    subjectsLead: 'Assuntos que aparecem depois que a estrutura já está no ar: agência, e-commerce, aquecimento, pagamento, estrutura de campanha, medição e escala.',
    subjects: [
      { title: 'BM para agência', body: 'Uma BM permite reunir vários clientes com acessos separados, cada um com sua conta de anúncios e suas páginas. Isso organiza a cobrança, o histórico de campanhas e o repasse de acesso quando o contrato termina.', tags: ['BM para agência', 'multicliente', 'acessos'] },
      { title: 'BM para e-commerce e infoproduto', body: 'No e-commerce, a BM concentra o catálogo, o pixel de conversão e as contas de anúncios de cada loja. No infoproduto, o mesmo vale para as páginas de venda e para o acompanhamento das conversões por público.', tags: ['e-commerce', 'catálogo', 'conversões'] },
      { title: 'Aquecimento de BM', body: 'Aquecer uma BM é aumentar o investimento de forma gradual, construindo histórico de gasto antes de escalar. Uma estrutura aquecida responde melhor a picos de verba e reduz a chance de revisão automática no início da operação.', tags: ['aquecimento', 'histórico de gasto', 'escala'] },
      { title: 'Verificação do Business', body: 'A verificação confirma os dados da empresa junto à Meta e libera recursos como a API oficial do WhatsApp e limites maiores. O processo pede documento da empresa e comprovação do domínio ou do telefone.', tags: ['Business verificado', 'documentos', 'domínio'] },
      { title: 'Pagamento e limite de gasto', body: 'O limite da conta de anúncios está ligado ao método de pagamento e ao histórico da BM. Manter a cobrança em dia evita a interrupção das campanhas e ajuda a destravar faixas de gasto maiores.', tags: ['método de pagamento', 'limite de gasto', 'cobrança'] },
      { title: 'Estrutura de campanha: CBO e ABO', body: 'CBO concentra o orçamento na campanha e deixa o algoritmo distribuir entre os conjuntos. ABO define o orçamento em cada conjunto e dá mais controle. A escolha depende de quanto você já conhece o público.', tags: ['CBO', 'ABO', 'conjuntos de anúncios'] },
      { title: 'Pixel e API de conversões', body: 'O pixel registra o que acontece no site e alimenta a otimização das campanhas. A API de conversões envia os mesmos eventos pelo servidor, o que melhora a medição quando o navegador bloqueia parte dos dados.', tags: ['pixel', 'API de conversões', 'medição'] },
      { title: 'Métricas e escala', body: 'CTR mede o interesse pelo anúncio, CPA mostra o custo por resultado e ROAS relaciona receita e investimento. Acompanhar os três juntos indica quando vale aumentar o orçamento e quando é hora de reestruturar a campanha.', tags: ['CTR', 'CPA', 'ROAS'] }
    ],
    ctaTitle: 'Precisa escolher uma BM?',
    ctaText: 'A equipe confirma a disponibilidade das categorias 250, 2K, 10K, 100K e ilimitada e as condições de atendimento pelo WhatsApp.',
    ctaWhatsApp: 'Falar no WhatsApp',
    ctaCatalog: 'Ver as BMs disponíveis',
    whatsapp: 'Olá! Quero informações sobre Business Managers (BM) disponíveis.'
  },
  en: {
    label: 'Guide',
    title: 'Business Manager: buying, selling and backup BMs',
    lead: 'The most common questions about Meta Business Manager in one place: what a BM is, how the spending tiers differ, how buying and selling a BM works and what a Facebook backup structure is for.',
    nav: 'Language',
    home: 'Go to the site',
    categories: 'Available tiers',
    topics: [
      ['What a BM is', 'BM stands for Business Manager, Meta’s business hub. It is the place that gathers the pages, ad accounts, pixels and people who manage a company on Facebook and Instagram.'],
      ['BM, Facebook and Meta Business', 'Meta is the company behind Facebook, Instagram and WhatsApp. Meta Business, also called Business Manager, is the structure that connects those assets. When someone says Facebook BM, they mean that same business manager linked to Facebook.'],
      ['2K, 10K, 100K and unlimited BMs', 'The tiers differ by supported spending range and by how verified the assets are. A 2K BM serves operations that need more room than the 250 tier. The 10K, 100K and unlimited tiers follow larger ad budgets.'],
      ['Buying a BM', 'When buying a BM, check the spending tier, the verification level of the business, how consistent the linked assets are and the history of the structure. A verified BM shortens the setup time for Facebook Ads.'],
      ['Selling a BM', 'Selling a BM often makes sense for teams that keep several structures and prefer to focus spending on the ones in use. The key point is a safe handover of the assets attached to the BM.'],
      ['Facebook and BM backup structures', 'A backup structure is a reserve BM ready to take over from the main one if an account is reviewed or restricted. The goal is continuity: the operation stays active while the review is completed. Use must follow Meta’s advertising policies.'],
      ['Facebook Ads, ad accounts and the official WhatsApp API', 'Facebook Ads is Meta’s advertising hub. The ad account sits inside the BM and runs the campaigns. The official WhatsApp API supports messaging at scale from a verified number connected to the same business structure.'],
      ['Keeping the structure secure', 'Turn on two-factor authentication, limit the number of administrators, review access regularly and keep billing details up to date. An organised structure lowers the risk of blocks and makes access recovery easier.']
    ],
    terms: 'Related terms',
    termList: ['BM', '250 BM', '2K BM', '10K BM', '100K BM', 'unlimited BM', 'buying a BM', 'selling a BM', 'Facebook backup', 'BM backup', 'Meta Business', 'Meta Business Manager', 'verified Business Manager', 'Facebook Ads', 'ad account', 'official WhatsApp API', 'agency structure', 'e-commerce structure', 'BM Brazil and abroad', 'business manager login'],
    faq: 'Frequently asked questions',
    questions: [
      ['What does BM mean?', 'BM is short for Business Manager, Meta’s business hub. It holds a company’s pages, ad accounts, pixels and users.'],
      ['What is a 2K BM?', 'It is a structure with a spending range of around 2 thousand per cycle. It suits operations that need more room than a 250 BM and do not yet require the 10K or 100K tiers.'],
      ['Do you buy and sell BMs?', 'Yes. Império Digital handles buying and selling of Business Managers in the 250, 2K, 10K, 100K and unlimited tiers. Terms and availability are confirmed on WhatsApp.'],
      ['What is a BM backup for?', 'It keeps the operation running when the main structure is restricted. A reserve BM lets you keep advertising while the case is reviewed.'],
      ['What is the difference between a 10K BM and an unlimited BM?', 'A 10K BM supports a higher spend than the 2K tier, and the unlimited tier targets high-budget operations, without the ceiling of the other tiers.'],
      ['How do I start?', 'Message the team on WhatsApp. Share the ad budget and the goal of the operation to get a recommendation for the most suitable tier.']
    ],
    subjectsLabel: 'Beyond the basics',
    subjectsTitle: 'Other topics on BMs and advertising',
    subjectsLead: 'Subjects that come up once the structure is live: agencies, e-commerce, warming up, payments, campaign structure, measurement and scaling.',
    subjects: [
      { title: 'BM for agencies', body: 'A BM lets you keep several clients with separate access, each with its own ad account and pages. That organises billing, campaign history and handing access back when a contract ends.', tags: ['agency BM', 'multi-client', 'access'] },
      { title: 'BM for e-commerce and digital products', body: 'In e-commerce the BM holds the catalogue, the conversion pixel and the ad accounts of each store. For digital products the same applies to sales pages and to tracking conversions by audience.', tags: ['e-commerce', 'catalogue', 'conversions'] },
      { title: 'Warming up a BM', body: 'Warming up a BM means raising spend gradually and building a spending history before scaling. A warmed-up structure handles budget spikes better and is less likely to be caught by automated reviews at the start.', tags: ['warming up', 'spend history', 'scaling'] },
      { title: 'Business verification', body: 'Verification confirms the company details with Meta and unlocks features such as the official WhatsApp API and higher limits. The process asks for company documents and proof of the domain or phone number.', tags: ['verified business', 'documents', 'domain'] },
      { title: 'Payments and spending limits', body: 'The ad account limit is tied to the payment method and to the history of the BM. Keeping billing up to date avoids campaign interruptions and helps unlock higher spending tiers.', tags: ['payment method', 'spending limit', 'billing'] },
      { title: 'Campaign structure: CBO and ABO', body: 'CBO keeps the budget at campaign level and lets the algorithm spread it across ad sets. ABO sets a budget for each ad set and gives you more control. The choice depends on how well you know the audience.', tags: ['CBO', 'ABO', 'ad sets'] },
      { title: 'Pixel and Conversions API', body: 'The pixel records what happens on the site and feeds campaign optimisation. The Conversions API sends the same events from the server, which improves measurement when the browser blocks part of the data.', tags: ['pixel', 'Conversions API', 'measurement'] },
      { title: 'Metrics and scaling', body: 'CTR measures interest in the ad, CPA shows the cost per result and ROAS relates revenue to spend. Reading the three together shows when to raise the budget and when to restructure the campaign.', tags: ['CTR', 'CPA', 'ROAS'] }
    ],
    ctaTitle: 'Need help choosing a BM?',
    ctaText: 'The team confirms availability for the 250, 2K, 10K, 100K and unlimited tiers and the terms of service on WhatsApp.',
    ctaWhatsApp: 'Message us on WhatsApp',
    ctaCatalog: 'See available BMs',
    whatsapp: 'Hello! I would like information about the available Business Managers (BM).'
  },
  es: {
    label: 'Guía',
    title: 'Business Manager: compra, venta y contingencia de BM',
    lead: 'Reunimos las dudas más frecuentes sobre el Business Manager de Meta: qué es una BM, qué cambia entre las categorías de gasto, cómo funcionan la compra y la venta de BM y para qué sirve una estructura de contingencia para Facebook.',
    nav: 'Idioma',
    home: 'Ir al sitio',
    categories: 'Categorías disponibles',
    topics: [
      ['Qué es una BM', 'BM es la abreviatura de Business Manager, el administrador de negocios de Meta. Es el entorno que reúne las páginas, las cuentas de anuncios, los píxeles y las personas que gestionan una empresa en Facebook e Instagram.'],
      ['BM, Facebook y Meta Business', 'Meta es la empresa detrás de Facebook, Instagram y WhatsApp. Meta Business, también llamado administrador de negocios, es la estructura que conecta esos activos. Cuando se habla de una BM de Facebook, se refiere a ese mismo administrador vinculado a Facebook.'],
      ['BM de 2K, 10K, 100K e ilimitada', 'Las categorías se diferencian por el rango de gasto admitido y por el nivel de verificación de los activos. Una BM de 2K atiende operaciones que necesitan más margen que la categoría de 250. Las franjas de 10K, 100K e ilimitada acompañan volúmenes mayores de inversión.'],
      ['Compra de BM', 'Al comprar una BM conviene revisar la categoría de gasto, el nivel de verificación del negocio, la consistencia de los activos vinculados y el historial de la estructura. Una BM verificada reduce el tiempo de configuración en Facebook Ads.'],
      ['Venta de BM', 'Vender una BM suele tener sentido para quien mantiene varias estructuras y prefiere concentrar la inversión en las que están en uso. Lo esencial es transferir el control de los activos de forma segura.'],
      ['Contingencia de Facebook y BM', 'Una estructura de contingencia es una BM de reserva, lista para ocupar el lugar de la principal si una cuenta recibe una restricción. El objetivo es la continuidad: la operación sigue activa mientras se resuelve la revisión. El uso debe respetar las políticas de anuncios de Meta.'],
      ['Facebook Ads, cuenta de anuncios y API oficial de WhatsApp', 'Facebook Ads es la central de anuncios de Meta. La cuenta de anuncios está dentro de la BM y es la que publica las campañas. La API oficial de WhatsApp permite atención a escala desde un número verificado, conectado a la misma estructura de negocio.'],
      ['Seguridad de la estructura', 'Activa la verificación en dos pasos, limita el número de administradores, revisa los accesos con regularidad y mantén al día los datos de facturación. Una estructura ordenada reduce el riesgo de bloqueo y facilita la recuperación del acceso.']
    ],
    terms: 'Términos relacionados',
    termList: ['BM', 'BM de 250', 'BM de 2K', 'BM de 10K', 'BM de 100K', 'BM ilimitada', 'compra de BM', 'venta de BM', 'contingencia de Facebook', 'contingencia de BM', 'Meta Business', 'Meta Business Manager', 'Administrador de negocios', 'Business Manager verificado', 'Facebook Ads', 'cuenta de anuncios', 'API oficial de WhatsApp', 'estructura para agencia', 'estructura para e-commerce', 'BM Brasil y exterior'],
    faq: 'Preguntas frecuentes',
    questions: [
      ['¿Qué significa BM?', 'BM es la abreviatura de Business Manager, el administrador de negocios de Meta. Dentro de él están las páginas, las cuentas de anuncios, los píxeles y los usuarios de una empresa.'],
      ['¿Qué es una BM de 2K?', 'Es una estructura con una franja de gasto de unos 2 mil por ciclo. La usan operaciones que necesitan más margen que una BM de 250 y que todavía no requieren las categorías de 10K o 100K.'],
      ['¿Hacen compra y venta de BM?', 'Sí. Império Digital trabaja con compra y venta de Business Managers en las categorías 250, 2K, 10K, 100K e ilimitada. Las condiciones y la disponibilidad se confirman por WhatsApp.'],
      ['¿Para qué sirve la contingencia de BM?', 'Sirve para mantener la operación activa cuando la estructura principal recibe una restricción. Una BM de reserva permite seguir anunciando mientras se revisa el caso.'],
      ['¿Cuál es la diferencia entre una BM de 10K y una ilimitada?', 'La BM de 10K admite un volumen de gasto mayor que la de 2K, y la categoría ilimitada está pensada para operaciones de alta inversión, sin el techo de las demás franjas.'],
      ['¿Cómo empezar?', 'Escribe al equipo por WhatsApp. Indica el volumen de inversión y el objetivo de la operación para recibir la recomendación de la categoría más adecuada.']
    ],
    subjectsLabel: 'Más allá de lo básico',
    subjectsTitle: 'Otros temas sobre BM y anuncios',
    subjectsLead: 'Asuntos que aparecen cuando la estructura ya está en marcha: agencia, e-commerce, calentamiento, pagos, estructura de campaña, medición y escala.',
    subjects: [
      { title: 'BM para agencia', body: 'Una BM permite reunir varios clientes con accesos separados, cada uno con su cuenta de anuncios y sus páginas. Eso ordena la facturación, el historial de campañas y la devolución del acceso al terminar el contrato.', tags: ['BM para agencia', 'multicliente', 'accesos'] },
      { title: 'BM para e-commerce e infoproducto', body: 'En el e-commerce la BM concentra el catálogo, el píxel de conversión y las cuentas de anuncios de cada tienda. En el infoproducto ocurre lo mismo con las páginas de venta y el seguimiento de conversiones por público.', tags: ['e-commerce', 'catálogo', 'conversiones'] },
      { title: 'Calentamiento de BM', body: 'Calentar una BM es subir la inversión de forma gradual, construyendo historial de gasto antes de escalar. Una estructura calentada responde mejor a los picos de presupuesto y reduce la probabilidad de una revisión automática al inicio.', tags: ['calentamiento', 'historial de gasto', 'escala'] },
      { title: 'Verificación del negocio', body: 'La verificación confirma los datos de la empresa ante Meta y habilita recursos como la API oficial de WhatsApp y límites mayores. El proceso pide documentos de la empresa y comprobación del dominio o del teléfono.', tags: ['negocio verificado', 'documentos', 'dominio'] },
      { title: 'Pago y límite de gasto', body: 'El límite de la cuenta de anuncios está ligado al método de pago y al historial de la BM. Mantener la facturación al día evita cortes en las campañas y ayuda a desbloquear franjas de gasto mayores.', tags: ['método de pago', 'límite de gasto', 'facturación'] },
      { title: 'Estructura de campaña: CBO y ABO', body: 'CBO concentra el presupuesto en la campaña y deja que el algoritmo lo reparta entre los conjuntos. ABO define el presupuesto en cada conjunto y da más control. La elección depende de cuánto conozcas al público.', tags: ['CBO', 'ABO', 'conjuntos de anuncios'] },
      { title: 'Píxel y API de conversiones', body: 'El píxel registra lo que ocurre en el sitio y alimenta la optimización de las campañas. La API de conversiones envía los mismos eventos desde el servidor, lo que mejora la medición cuando el navegador bloquea parte de los datos.', tags: ['píxel', 'API de conversiones', 'medición'] },
      { title: 'Métricas y escala', body: 'El CTR mide el interés por el anuncio, el CPA muestra el costo por resultado y el ROAS relaciona ingresos e inversión. Leer los tres juntos indica cuándo subir el presupuesto y cuándo reestructurar la campaña.', tags: ['CTR', 'CPA', 'ROAS'] }
    ],
    ctaTitle: '¿Necesitas elegir una BM?',
    ctaText: 'El equipo confirma la disponibilidad de las categorías 250, 2K, 10K, 100K e ilimitada y las condiciones de atención por WhatsApp.',
    ctaWhatsApp: 'Escribir por WhatsApp',
    ctaCatalog: 'Ver las BM disponibles',
    whatsapp: '¡Hola! Quiero información sobre las Business Managers (BM) disponibles.'
  }
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  if (!validLocale(locale)) notFound()
  return pageMetadata(locale, 'guide')
}

export default async function GuidePage({ params }: Props) {
  const { locale } = await params
  if (!validLocale(locale)) notFound()
  const t = text[locale]
  const nonce = (await headers()).get('x-nonce') ?? undefined
  const faqJsonLd = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: t.questions.map(([question, answer]) => ({
      '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer }
    }))
  }
  return <main className="imp-guide" lang={locale === 'pt' ? 'pt-BR' : locale}>
    <div className="imp-guide-wrap">
      <div className="imp-guide-nav">
        <a href={'/' + locale} aria-label={t.home}><img src="/media/logo.webp" alt="Império Digital" width="105" height="52"/></a>
        <nav aria-label={t.nav}>{locales.map(code => <a key={code} href={'/' + code + '/guia'} lang={code} hrefLang={code}
          aria-current={code === locale ? 'page' : undefined}>{code.toUpperCase()}</a>)}</nav>
      </div>
      <article className="imp-guide-body">
        <p className="imp-guide-label">{t.label}</p>
        <h1>{t.title}</h1>
        <p className="imp-guide-lead">{t.lead}</p>
        {t.topics.map(([heading, body]) => <section className="imp-guide-section" key={heading}>
          <h2>{heading}</h2><p>{body}</p>
        </section>)}
        <section className="imp-guide-section">
          <h2>{t.categories}</h2>
          <ul className="imp-guide-categories">{products.map(product =>
            <li key={product.id}><a href={'/' + locale + '#bms'}>BM {product.id}</a></li>)}</ul>
        </section>
        <section className="imp-guide-section">
          <h2>{t.terms}</h2>
          <ul className="imp-guide-terms">{t.termList.map(term => <li key={term}>{term}</li>)}</ul>
        </section>
        <section className="imp-guide-section imp-guide-faq">
          <h2>{t.faq}</h2>
          {t.questions.map(([question, answer]) => <details key={question}>
            <summary>{question}</summary><p>{answer}</p>
          </details>)}
        </section>
        <section className="imp-guide-subjects">
          <div className="imp-guide-subjects-head">
            <p className="imp-guide-label">{t.subjectsLabel}</p>
            <h2>{t.subjectsTitle}</h2>
            <p className="imp-guide-lead">{t.subjectsLead}</p>
          </div>
          <div className="imp-guide-cards">{t.subjects.map((card, index) => {
            const Icon = cardIcons[index % cardIcons.length]
            return <article className="imp-guide-card" key={card.title} style={{ '--card': index } as CSSProperties}>
              <span className="imp-guide-card-icon" aria-hidden="true"><Icon size={20} strokeWidth={1.75}/></span>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
              <ul className="imp-guide-card-tags">{card.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
            </article>
          })}</div>
        </section>
        <section className="imp-guide-cta">
          <h2>{t.ctaTitle}</h2><p>{t.ctaText}</p>
          <div className="imp-guide-cta-actions">
            <a className="primary" href={contactUrl(t.whatsapp)} target="_blank" rel="noopener noreferrer">{t.ctaWhatsApp}</a>
            <a className="ghost" href={'/' + locale + '#bms'}>{t.ctaCatalog}</a>
          </div>
        </section>
        <p className="imp-guide-contact">{BUSINESS.name} · <a href={contactUrl(t.whatsapp)} target="_blank" rel="noopener noreferrer">WhatsApp</a></p>
      </article>
      <a className="imp-guide-home" href={'/' + locale}>{t.home}</a>
    </div>
    <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }}/>
  </main>
}
