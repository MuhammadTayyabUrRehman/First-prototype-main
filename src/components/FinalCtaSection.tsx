import { ArrowUpRight } from 'lucide-react'

export default function FinalCtaSection() {
  return <section id="start" className="final-cta" aria-labelledby="start-title">
    <div className="final-cta__grain" aria-hidden="true" />
    <p className="final-cta__wordmark" aria-hidden="true">NEPTABOLT</p>
    <div className="final-cta__content">
      <p className="phase-meta phase-meta--dark"><span>06</span> / CONTACT</p>
      <h2 id="start-title">BRING THE<br /><span>HARD PART.</span></h2>
      <p>The workflow that does not fit off-the-shelf software. The AI capability that still needs production rules. The product that has to survive real users, real infrastructure and eventual handover.</p>
      <p className="final-cta__statement">TELL US WHAT HAS TO WORK.</p>
      <div className="final-cta__actions">
        <a className="primary-action" href="mailto:info@neptabolt.com">START A CONVERSATION <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </div>
  </section>
}
