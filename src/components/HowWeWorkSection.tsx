import { useState } from 'react'
import '../styles/delivery-refinement.css'

const stages = [
  ['BOUNDARY', 'DEFINE WHAT THE SYSTEM OWNS.', 'Establish responsibilities, external dependencies, data boundaries, and operational ownership before implementation expands.'],
  ['PROOF', 'MAKE THE IMPORTANT ASSUMPTION RUN.', 'Build a working vertical slice early enough to expose weak architecture before it spreads through the product.'],
  ['HARDEN', 'DESIGN FOR THE FAILURE PATH.', 'Permissions, degraded states, deployment, recovery, and operational behavior are tested before the system is treated as finished.'],
  ['TRANSFER', 'LEAVE SOMETHING ANOTHER ENGINEER CAN CONTINUE.', 'Repository, environments, deployment knowledge, and documentation leave together.'],
]
export default function HowWeWorkSection() {
  const [active, setActive] = useState<number | null>(null)
  const paths = [
    'M12 32H36M36 16H82V48H36ZM82 32H108',
    'M12 32H36V16H60V32H84V48H108',
    'M12 32H36M60 10L84 20V36L60 54L36 36V20ZM84 32H108',
    'M12 20H46V44H12ZM46 32H76M68 24L76 32L68 40M76 20H108V44H76Z',
  ]
  return <section id="how-we-work" className="delivery" data-nav-tone="obsidian" aria-labelledby="delivery-title">
    <div className="delivery__grid" aria-hidden="true" />
    <header className="delivery__header"><p className="phase-meta phase-meta--dark"><span>07</span> / DELIVERY</p><h2 id="delivery-title">THE EXIT PLAN<br /><span>STARTS ON DAY ONE.</span></h2><p>Handover is easier when it is designed into the architecture instead of written after the build.</p></header>
    <ol className="delivery__rail">{stages.map(([title, lead, detail], index) => <li key={title} className={`delivery-stage ${active === index ? 'delivery-stage--selected' : ''}`}>
      <div className="delivery-stage__signal" aria-hidden="true"><span>0{index + 1}</span><svg viewBox="0 0 120 64" fill="none"><path className="delivery-stage__trace" d={paths[index]} /><path className="delivery-stage__energy" d={paths[index]} /></svg></div>
      <h3><button type="button" aria-pressed={active === index} aria-describedby={`delivery-detail-${index}`} onClick={() => setActive(active === index ? null : index)}>{title}<span aria-hidden="true">↗</span></button></h3>
      <h4>{lead}</h4><p id={`delivery-detail-${index}`}>{detail}</p>
    </li>)}</ol>
  </section>
}
