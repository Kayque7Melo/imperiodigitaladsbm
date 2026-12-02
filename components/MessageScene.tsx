import { BatteryFull, Braces, Check, CheckCheck, ChevronLeft, Files, Mail, ShieldCheck, Signal, Store } from "lucide-react";
import type { Locale } from "../lib/business";
import { sectionContent } from "../content/sections";
import "./message-scene.css";

const sceneText = {
  pt: { assets: "Ativos", permissions: "Permissões", company: "Empresa", flow: "Percurso de uma mensagem", client: "Telefone do cliente" },
  en: { assets: "Assets", permissions: "Permissions", company: "Business", flow: "Message journey", client: "Customer’s phone" },
  es: { assets: "Activos", permissions: "Permisos", company: "Empresa", flow: "Recorrido de un mensaje", client: "Teléfono del cliente" },
};

// Each route uses the same points as its packet keyframes. The three paths
// correspond to the three equal intervals in the four-stage scroll sequence.
const routes = {
  wide: [
    "M165 265 H248 L292 211 H390",
    "M390 211 H452 L507 270 H593",
    "M593 270 H679 L732 208 H830",
  ],
  compact: [
    "M420 92 H455 L488 105 V178 L455 192 H420",
    "M420 192 H458 L494 206 V286 L458 300 H420",
    "M420 300 H518 L555 285 V224 L600 208 H736",
  ],
};

function WhatsAppGlyph() {
  return (
    <svg className="journey-wa-mark" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M20.52 3.47A11.83 11.83 0 0 0 1.9 17.73L.3 23.66l6.07-1.59A11.84 11.84 0 0 0 20.52 3.47ZM12.1 21.5a9.77 9.77 0 0 1-4.98-1.36l-.36-.21-3.59.94.96-3.5-.23-.36A9.83 9.83 0 1 1 12.1 21.5Zm5.4-7.34c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.76.96-.94 1.16-.17.2-.34.22-.64.07-.3-.15-1.25-.46-2.39-1.47a9.03 9.03 0 0 1-1.66-2.06c-.17-.3-.02-.45.13-.6.13-.13.3-.35.44-.52.15-.17.2-.3.3-.49.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.57-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.03 1-1.03 2.45s1.06 2.84 1.2 3.04c.15.2 2.08 3.17 5.04 4.45.7.3 1.25.49 1.68.62.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.19-.57-.34Z" />
    </svg>
  );
}

function Circuit({ layout }: { layout: keyof typeof routes }) {
  const segments = routes[layout];
  return (
    <svg className={`journey-circuit journey-circuit--${layout}`} viewBox="0 0 1000 400" preserveAspectRatio="none" fill="none" aria-hidden="true">
      {segments.map((path, i) => (
        <g key={path}>
          <path className="journey-wire" d={path} />
          <path className={`journey-signal journey-signal--${i}`} pathLength="1" d={path} />
        </g>
      ))}
    </svg>
  );
}

export default function MessageScene({ lang, stage }: { lang: Locale; stage: number }) {
  const text = sceneText[lang];
  const copy = sectionContent[lang].demo;
  const stageIndex = Math.max(0, Math.min(3, stage));
  const description = [text.flow, copy.steps.map(([name]) => name).join(" → "), copy.display[stageIndex][1]];
  if (stageIndex === 3) description.push(copy.message);

  return (
    <div className="journey-scene" data-stage={stageIndex} role="img" aria-label={description.join(". ")}>
      <div className="journey-board" aria-hidden="true">
        <div className="journey-board-lights" />
        <Circuit layout="wide" />
        <Circuit layout="compact" />
        <div className="journey-port journey-port--bm" />
        <div className="journey-port journey-port--api" />
        <div className="journey-port journey-port--wa" />
        <div className="journey-bm">
          <div className="journey-bm-title">
            <img src="/media/monogram.webp" alt="" loading="lazy" width="28" height="24" />
            <strong>Business Manager</strong>
          </div>
          <div className="journey-bm-items">
            <span><Files />{text.assets}<Check /></span>
            <span><ShieldCheck />{text.permissions}<Check /></span>
          </div>
        </div>
        <div className="journey-node journey-node--api">
          <span className="journey-chip"><Braces aria-hidden="true" /></span>
          <strong>{copy.steps[1][0]}</strong>
        </div>
        <div className="journey-node journey-node--wa">
          <span className="journey-wa-tile"><WhatsAppGlyph /></span>
          <strong>WhatsApp</strong>
        </div>
        <div className="journey-phone-group">
          <div className="journey-phone">
            <div className="journey-speaker" />
            <div className="journey-screen">
              <div className="journey-status"><span>WhatsApp</span><Signal /><BatteryFull /></div>
              <div className="journey-chat-header">
                <ChevronLeft /><span className="journey-avatar"><Store /></span><strong>{text.company}</strong>
              </div>
              <div className="journey-conversation">
                <span className="journey-chat-watermark"><WhatsAppGlyph /></span>
                <div className="journey-message"><p>{copy.message}</p></div>
                <div className="journey-receipt"><CheckCheck /><span>{copy.display[3][1]}</span></div>
              </div>
              <div className="journey-home-bar" />
            </div>
          </div>
          <strong className="journey-client-label">{text.client}</strong>
        </div>
        <span className="journey-packet"><Mail aria-hidden="true" /></span>
      </div>
    </div>
  );
}
