const layers = [
  ['INTELLIGENCE', 'AI SYSTEMS / AUTOMATION', 'LLM applications, RAG, model gateways, internal copilots, agents, and workflow automation built around real operating constraints.'],
  ['EXPERIENCE', 'WEB / ANDROID / MOBILE', 'Web applications, mobile-first products, Android applications, field software, and interfaces designed for the environments in which people actually use them.'],
  ['APPLICATION', 'SOFTWARE / SAAS', 'Multi-tenant SaaS products, internal platforms, operational workflows, APIs, backend services, and system integrations.'],
  ['DATA', 'STATE / ACCESS / SYNCHRONIZATION', 'Persistence, permissions, background processing, auditability, offline synchronization, and controlled movement of data between systems.'],
  ['INFRASTRUCTURE', 'DEPLOYMENT / OPERATIONS', 'Cloud environments, containers, CI/CD, runtime configuration, observability, deployment pipelines, and operational handover.'],
]
export default function SystemArchitectureSection() {
  return <section id="system-architecture" className="system-section editorial-section" data-nav-tone="obsidian" aria-labelledby="system-title">
    <header className="editorial-header"><p className="phase-meta phase-meta--dark"><span>01</span> / SYSTEM</p><h2 id="system-title">FROM INTELLIGENCE<br />TO INFRASTRUCTURE.</h2><p>A useful interface is only one layer. We engineer the intelligence, application logic, data, deployment, and operational foundations as parts of the same system.</p></header>
    <div className="system-strata">{layers.map(([title, label, detail], index) => <article className="system-stratum" key={title}><span className="system-stratum__number">0{index + 1}</span><div><h3>{title}</h3><p className="system-stratum__label">{label}</p></div><p>{detail}</p></article>)}</div>
    <p className="editorial-close">ONE SYSTEM.<br />NOT FIVE CONTRACTORS.</p>
  </section>
}
