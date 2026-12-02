'use client'

import { ChevronDown, Mouse, Pause, Play } from 'lucide-react'
import { sectionContent, type SectionLanguage } from '@/content/sections'
import MessageScene from './MessageScene'
import { useMessageJourney } from './useMessageJourney'
import './message-journey.css'

const controls = {
  pt: { scroll: 'Role para acompanhar', choose: 'Escolha uma etapa', skip: 'Pular demonstração' },
  en: { scroll: 'Scroll to follow', choose: 'Choose a stage', skip: 'Skip demonstration' },
  es: { scroll: 'Desplázate para seguir', choose: 'Elige una etapa', skip: 'Saltar demostración' },
}

export default function MessageJourney({ lang }: { lang: SectionLanguage }) {
  const copy = sectionContent[lang].demo
  const text = controls[lang]
  const { track, pin, stage, playing, scrollEnabled, seek, togglePlay } = useMessageJourney()
  return <section className="journey" id="demonstracao" aria-labelledby="flow-title">
    <div className="container journey-heading">
      <div><p className="journey-kicker"><span/>{copy.label}</p><h2 id="flow-title">{copy.title}</h2></div>
      <p className="journey-intro">{copy.intro}</p>
    </div>
    <a className="journey-skip" href="#aquisicao">{text.skip}</a>
    <div className="container journey-track" ref={track}>
      <div ref={pin} className="journey-pin" data-stage={stage}>
        <div className="journey-frame">
          <MessageScene lang={lang} stage={stage}/>
          <div className="journey-controls">
            <div className="journey-stages" role="group" aria-label={text.choose}>
              {copy.steps.map(([name], index) => <button key={name} type="button"
                className="journey-stage" aria-pressed={stage === index} onClick={() => seek(index)}>
                <span className="journey-stage-dot" data-past={stage > index} aria-hidden="true"/>{name}
              </button>)}
            </div>
            <button type="button" className="journey-play" onClick={togglePlay} aria-label={playing ? copy.pause : copy.play}>
              {playing ? <Pause size={14} fill="currentColor"/> : <Play size={14} fill="currentColor"/>}
              <span>{playing ? copy.pause : copy.play}</span>
            </button>
          </div>
          <div className="journey-line" aria-hidden="true"><i/></div>
        </div>
        <div className="journey-caption">
          <p aria-live="polite" aria-atomic="true"><span className="journey-counter" aria-hidden="true">0{stage + 1}<span> / 04</span></span>{copy.steps[stage][1]}</p>
          {scrollEnabled && <span className="journey-hint"><Mouse size={14}/>{text.scroll}<ChevronDown size={12}/></span>}
        </div>
      </div>
    </div>
    <div className="container"><p className="journey-scope">{copy.scope}</p></div>
  </section>
}

