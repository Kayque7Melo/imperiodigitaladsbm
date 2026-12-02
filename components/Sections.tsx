"use client";

import { useState } from "react";
import {
  AudioLines, BadgeCheck,
  ChevronLeft, ChevronRight, CircleDollarSign, Coins, CreditCard, Diamond,
  FileCheck2, Headset, MessageCircle,
  Plus, ShieldCheck, TrendingUp, UsersRound,
  WalletCards,
} from "lucide-react";
import { sectionContent, testimonials, type SectionLanguage } from "../content/sections";
import MessageJourney from "./MessageJourney";
import "./sections.css";

type Props = { lang: SectionLanguage; onContact: (product?: string) => void };
type Copy = (typeof sectionContent)[SectionLanguage];
const benefitIcons = [BadgeCheck, Headset, UsersRound, TrendingUp, ShieldCheck, WalletCards];
const paymentIcons = [Diamond, CreditCard, Coins];

function Introduction({ copy }: { copy: Copy }) {
  return (
    <section id="sobre" className="ed-section ed-about" aria-labelledby="about-title">
      <div className="container">
        <div className="ed-about-intro">
          <div className="ed-material reveal-scale">
            <img src="/media/studio.webp" alt={copy.about.photoAlt} loading="lazy" width="1080" height="720" />
          </div>
          <div className="ed-about-text reveal">
            <p className="ed-kicker">{copy.about.label}</p>
            <h2 id="about-title" className="ed-heading">{copy.about.title}</h2>
            <p className="ed-body">{copy.about.body}</p>
            <p className="ed-body ed-about-detail">{copy.about.detail}</p>
          </div>
        </div>
        <div id="solucoes" className="ed-benefits">
          <h3 className="ed-subheading reveal">{copy.benefitsTitle}</h3>
          <div className="ed-benefit-list reveal-stagger">
            {copy.benefits.map(([title, description], index) => {
              const Icon = benefitIcons[index];
              return (
                <article className="ed-benefit" key={title}>
                  <Icon size={23} strokeWidth={1.65} aria-hidden="true" />
                  <div><h4>{title}</h4><p>{description}</p></div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Acquisition({ copy }: { copy: Copy["purchase"] }) {
  return (
    <section id="aquisicao" className="ed-section ed-purchase" aria-labelledby="purchase-title">
      <div className="container">
        <div className="ed-purchase-main">
          <div className="reveal"><p className="ed-kicker">{copy.label}</p><h2 className="ed-heading" id="purchase-title">{copy.title}</h2><p className="ed-body">{copy.intro}</p></div>
          <ol className="ed-timeline reveal-stagger">
            {copy.steps.map(([title, description], index) => (
              <li key={title}><span className="ed-step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{description}</p></div></li>
            ))}
          </ol>
        </div>
        <div className="ed-terms reveal-stagger">
          <article className="ed-payment">
            <CircleDollarSign size={25} strokeWidth={1.5} aria-hidden="true" />
            <h3>{copy.payment}</h3>
            <ul>{copy.methods.map((method, i) => {
              const Icon = paymentIcons[i];
              return <li key={method}><Icon size={16} aria-hidden="true" />{method}</li>;
            })}</ul>
            <p>{copy.conditions}</p>
          </article>
          <article className="ed-warranty">
            <FileCheck2 size={25} strokeWidth={1.5} aria-hidden="true" />
            <h3>{copy.warranty}</h3><p>{copy.coverage}</p>
          </article>
        </div>
      </div>
    </section>
  );
}

function Testimonials({ lang, copy }: { lang: SectionLanguage; copy: Copy["reviews"] }) {
  const [current, setCurrent] = useState(0);
  if (!testimonials.length) return null;
  const entry = testimonials[current];
  const date = entry.date && new Date(entry.date);
  return (
    <section className="ed-reviews ed-section" aria-labelledby="reviews-title">
      <div className="container">
        <h2 id="reviews-title" className="ed-kicker reveal"><AudioLines size={16} aria-hidden="true" />{copy.title}</h2>
        <figure className="ed-review reveal" aria-live="polite">
          <blockquote lang={entry.language}>{entry.quote}</blockquote>
          <figcaption>
            {entry.photo && <img src={entry.photo} alt="" width="52" height="52" loading="lazy" />}
            <strong>{entry.name}</strong>{entry.company && <span>{entry.company}</span>}
            {date && !Number.isNaN(date.getTime()) && <time dateTime={entry.date}>{new Intl.DateTimeFormat(lang, { timeZone: "UTC", dateStyle: "medium" }).format(date)}</time>}
          </figcaption>
          {entry.feedbackImage && <img className="ed-feedback-image" src={entry.feedbackImage} alt={copy.image} loading="lazy" />}
        </figure>
        {testimonials.length > 1 && <div className="ed-review-controls">
          <button aria-label={copy.previous} type="button" onClick={() => setCurrent((current + testimonials.length - 1) % testimonials.length)}><ChevronLeft size={18} /></button>
          <button aria-label={copy.next} type="button" onClick={() => setCurrent((current + 1) % testimonials.length)}><ChevronRight size={18} /></button>
        </div>}
      </div>
    </section>
  );
}

function Faq({ copy, onContact }: { copy: Copy["faq"]; onContact: Props["onContact"] }) {
  const [group, setGroup] = useState(0);
  return (
    <section className="ed-section ed-faq" id="faq" aria-labelledby="faq-title">
      <div className="container ed-faq-layout">
        <div className="ed-faq-heading reveal">
          <h2 id="faq-title" className="ed-heading">{copy.title}</h2>
          <p className="ed-body">{copy.intro}</p>
          <button className="ed-contact" type="button" onClick={() => onContact()}><MessageCircle size={17} />{copy.contact}</button>
        </div>
        <div className="ed-faq-body reveal">
          <div className="ed-topics" role="group" aria-label={copy.groupsLabel}>
            {copy.groups.map(({ title }, i) => <button type="button" key={title} aria-pressed={group === i} onClick={() => setGroup(i)}>{title}</button>)}
          </div>
          {copy.groups.map(({ title, questions }, i) =>
            <div className="ed-questions" key={title} hidden={i !== group}>
            {questions.map(([question, answer]) => (
              <details key={question} name={`ed-faq-question-${i}`}><summary>{question}<Plus size={18} aria-hidden="true" /></summary><p>{answer}</p></details>
            ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default function Sections({ lang, onContact }: Props) {
  const copy = sectionContent[lang];
  return (
    <>
      <Introduction copy={copy} />
      <MessageJourney lang={lang} />
      <Acquisition copy={copy.purchase} />
      <Testimonials lang={lang} copy={copy.reviews} />
      <Faq copy={copy.faq} onContact={onContact} />
    </>
  );
}
