import { homeCopy } from '@/content/home'
import type { Locale } from '@/lib/business'
import './platform-showcase.css'

function FacebookMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M13.4 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.7-4.5 4.7v2H6.8v3.2h2.7V21h3.9Z" />
    </svg>
  )
}

function WhatsAppMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.52 3.47A11.83 11.83 0 0 0 1.9 17.73L.3 23.66l6.07-1.59A11.84 11.84 0 0 0 20.52 3.47ZM12.1 21.5a9.77 9.77 0 0 1-4.98-1.36l-.36-.21-3.59.94.96-3.5-.23-.36A9.83 9.83 0 1 1 12.1 21.5Zm5.4-7.34c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.76.96-.94 1.16-.17.2-.34.22-.64.07-.3-.15-1.25-.46-2.39-1.47a9.03 9.03 0 0 1-1.66-2.06c-.17-.3-.02-.45.13-.6.13-.13.3-.35.44-.52.15-.17.2-.3.3-.49.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.57-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.03 1-1.03 2.45s1.06 2.84 1.2 3.04c.15.2 2.08 3.17 5.04 4.45.7.3 1.25.49 1.68.62.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.19-.57-.34Z" />
    </svg>
  )
}

export default function PlatformShowcase({ lang }: { lang: Locale }) {
  const copy = homeCopy[lang].platform

  return (
    <section className="platform-showcase reveal" aria-labelledby="platform-title">
      <div className="container platform-inner">
        <div className="platform-copy">
          <p className="platform-eyebrow"><span aria-hidden="true" />{copy.eyebrow}</p>
          <h2 id="platform-title">{copy.title}</h2>
          <p className="platform-description">{copy.body}</p>
          <ul className="platform-list">
            <li>
              <span className="platform-list-icon platform-list-icon--facebook"><FacebookMark /></span>
              <span><strong>Facebook</strong><small>{copy.facebookDetail}</small></span>
            </li>
            <li>
              <span className="platform-list-icon platform-list-icon--whatsapp"><WhatsAppMark /></span>
              <span><strong>WhatsApp</strong><small>{copy.whatsappDetail}</small></span>
            </li>
          </ul>
        </div>

        <div className="platform-art" data-parallax="0.035" aria-hidden="true">
          <div className="platform-orbit platform-orbit--outer"><i /></div>
          <div className="platform-orbit platform-orbit--inner"><i /></div>
          <span className="platform-spark platform-spark--one" />
          <span className="platform-spark platform-spark--two" />
          <span className="platform-spark platform-spark--three" />

          <div className="platform-float platform-float--facebook">
            <div className="platform-icon-tile platform-icon-tile--facebook"><FacebookMark /></div>
            <span>Facebook</span>
          </div>
          <div className="platform-float platform-float--whatsapp">
            <div className="platform-icon-tile platform-icon-tile--whatsapp"><WhatsAppMark /></div>
            <span>WhatsApp</span>
          </div>

          <div className="platform-core-position">
            <div className="platform-glass-core">
              <span className="platform-glass-layer platform-glass-layer--one" />
              <span className="platform-glass-layer platform-glass-layer--two" />
              <img src="/media/logo-light.webp" width="320" height="154" alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
