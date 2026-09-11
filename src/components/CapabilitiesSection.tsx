import { useState } from 'react'

const capabilities = [
  ['AI PRODUCTS', 'Production AI applications, RAG systems, model gateways, internal copilots, and governed AI workflows.'],
  ['AUTOMATION', 'Operational automations that connect systems, reduce repetitive work, and preserve clear control over what runs and why.'],
  ['SAAS PRODUCTS', 'Multi-tenant B2B products with authentication, permissions, billing, data isolation, admin systems, and production infrastructure.'],
  ['WEB APPLICATIONS', 'Custom web products, internal platforms, operational tools, portals, and headless experiences.'],
  ['ANDROID + MOBILE', 'Mobile-first and Android products for connected and unreliable-network environments, including offline-first workflows when required.'],
  ['BACKEND + APIs', 'Application services, integrations, data flows, APIs, background processing, audit trails, and access control.'],
  ['DEVOPS + INFRASTRUCTURE', 'Cloud environments, containers, CI/CD, deployment systems, observability foundations, and infrastructure handover.'],
]
export default function CapabilitiesSection() {
  const [active, setActive] = useState(0)
  return <section id="solutions" className="capabilities" data-nav-tone="mineral" aria-labelledby="capabilities-title">
    <header className="capabilities__header"><p className="phase-meta"><span>04</span> / CAPABILITIES</p><h2 id="capabilities-title">SOFTWARE FOR WORK<br />THAT CANNOT STAY GENERIC.</h2></header>
    <div className="capabilities__system">
      <div className="capability-index" role="group" aria-label="Select a capability">{capabilities.map(([title, description], index) => <article className={`capability-entry ${active === index ? 'capability-entry--active' : ''}`} key={title}>
        <button type="button" aria-pressed={active === index} aria-controls="capability-detail" onClick={() => setActive(index)} onFocus={() => setActive(index)} onPointerEnter={event => { if (event.pointerType === 'mouse') setActive(index) }}><span>0{index + 1}</span><strong>{title}</strong><i aria-hidden="true">↗</i></button>
        <div className="capability-static"><h3>{title}</h3><p>{description}</p></div>
      </article>)}</div>
      <div id="capability-detail" className="capability-canvas" aria-live="polite" aria-atomic="true"><span className="phase-meta">0{active + 1} / 07</span><h3>{capabilities[active][0]}</h3><p>{capabilities[active][1]}</p><div className="capability-datum" aria-hidden="true">{capabilities.map(([title], index) => <i className={active === index ? 'is-active' : ''} key={title} />)}</div></div>
    </div>
    <p className="editorial-close editorial-close--quiet">THE INTERFACE IS VISIBLE. THE ENGINEERING BEHIND IT IS THE PRODUCT TOO.</p>
  </section>
}
