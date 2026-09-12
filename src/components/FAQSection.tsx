import { useState, useSyncExternalStore } from 'react'
import { faqs } from '../data/faq'
const subscribe = () => () => undefined
export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0)
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false)
  return <section id="faq" className="faq editorial-section" data-nav-tone="mineral" aria-labelledby="faq-title">
    <header className="editorial-header"><p className="phase-meta">QUESTIONS / ANSWERS</p><h2 id="faq-title">BEFORE THE<br />FIRST CONVERSATION.</h2></header>
    <div className="faq__list">{faqs.map(([question, answer], index) => {
      const expanded = !hydrated || open === index
      return <article className="faq__row" key={question}><h3><button type="button" disabled={!hydrated} aria-expanded={expanded} aria-controls={`faq-answer-${index}`} onClick={() => setOpen(open === index ? null : index)}><span>{question}</span><i aria-hidden="true">{expanded ? '−' : '+'}</i></button></h3><div id={`faq-answer-${index}`} className={`faq__answer ${expanded ? 'is-open' : ''}`} aria-hidden={!expanded}><div><p>{answer}</p></div></div></article>
    })}</div>
  </section>
}
