import { useState } from 'react'

type Capability = {
  title: string
  description: string
  focus: string[]
  technologies?: string[]
  diagram: string
}

const capabilities: Capability[] = [
  { title: 'AI SOLUTIONS', description: 'Enterprise AI integration, custom LLM applications, intelligent automation and AI agents.', focus: ['CUSTOM LLM & AI AGENTS', 'RAG', 'INTELLIGENT PROCESS AUTOMATION', 'AI STRATEGY & ARCHITECTURE'], technologies: ['OPENAI API', 'ANTHROPIC', 'LANGCHAIN', 'PGVECTOR'], diagram: 'intelligence' },
  { title: 'SOFTWARE ENGINEERING', description: 'Full-stack web, mobile and custom SaaS platforms engineered for scale, security and maintainability.', focus: ['CUSTOM WEB APPLICATIONS', 'SAAS PRODUCT DEVELOPMENT', 'MOBILE APPLICATIONS', 'API & MICROSERVICES'], technologies: ['REACT', 'NEXT.JS', 'NODE.JS', 'FASTAPI'], diagram: 'software' },
  { title: 'CLOUD & INFRASTRUCTURE', description: 'Cloud-native architecture, migration, delivery automation and production platform engineering.', focus: ['CLOUD ARCHITECTURE & MIGRATIONS', 'DEVOPS & CI/CD', 'CONTAINER ORCHESTRATION', 'SITE RELIABILITY ENGINEERING'], technologies: ['AWS', 'GOOGLE CLOUD', 'DOCKER', 'KUBERNETES', 'TERRAFORM'], diagram: 'cloud' },
  { title: 'ENTERPRISE SYSTEMS', description: 'Mission-critical operational systems designed around real enterprise workflows.', focus: ['ERP & CRM', 'LEGACY MODERNIZATION', 'DATA WAREHOUSING & BI', 'SYSTEM INTEGRATION & AUTOMATION'], technologies: ['POSTGRESQL', 'BIGQUERY', 'APIS', 'CLOUD INFRASTRUCTURE'], diagram: 'enterprise' },
  { title: 'DIGITAL TRANSFORMATION', description: 'Modernisation of fragmented or manual operations into integrated digital systems.', focus: ['TECHNOLOGY STRATEGY', 'WORKFLOW AUTOMATION', 'DIGITAL READINESS', 'CHANGE SUPPORT'], diagram: 'transformation' },
  { title: 'DIGITAL EXPERIENCE', description: 'High-performance digital products and interfaces connecting engineering quality with user experience.', focus: ['CORPORATE WEBSITES & CMS', 'UI/UX & PRODUCT DESIGN', 'DIGITAL BRANDING', 'TECHNICAL SEO & PERFORMANCE'], technologies: ['REACT', 'NEXT.JS', 'VITE', 'MOBILE'], diagram: 'experience' },
]

function CapabilityDiagram({ variant }: { variant: string }) {
  return <div className={`capability-diagram capability-diagram--${variant}`} aria-hidden="true">
    <div className="capability-diagram__axis"><span>INPUT</span><i /><span>OUTPUT</span></div>
    <div className="capability-diagram__field">
      <i className="capability-diagram__path" />
      <span className="capability-diagram__node capability-diagram__node--a" />
      <span className="capability-diagram__node capability-diagram__node--b" />
      <span className="capability-diagram__node capability-diagram__node--c" />
      <span className="capability-diagram__node capability-diagram__node--d" />
      <span className="capability-diagram__module capability-diagram__module--a" />
      <span className="capability-diagram__module capability-diagram__module--b" />
      <span className="capability-diagram__module capability-diagram__module--c" />
    </div>
    <span className="capability-diagram__coordinate">SYS / {variant.toUpperCase()}</span>
  </div>
}

function CapabilityDetails({ capability, index, mobile = false }: { capability: Capability, index: number, mobile?: boolean }) {
  return <div className={mobile ? 'capability-mobile-panel__inner' : 'capability-canvas__inner'}>
    <div className="capability-canvas__meta"><span>CONFIG / 0{index + 1}</span><span>ENGINEERING SYSTEM</span></div>
    <p className="capability-canvas__description">{capability.description}</p>
    <div className="capability-canvas__focus">
      <span>FOCUS DISCIPLINES</span>
      <ul>{capability.focus.map((item) => <li key={item}>{item}</li>)}</ul>
    </div>
    <CapabilityDiagram variant={capability.diagram} />
    {capability.technologies && <div className="capability-canvas__technologies">{capability.technologies.map((item) => <span key={item}>{item}</span>)}</div>}
  </div>
}

export default function CapabilitiesSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  return <section id="solutions" className="capabilities" aria-labelledby="capabilities-title">
    <header className="capabilities__header">
      <p className="phase-meta"><span>04</span> / CAPABILITIES</p>
      <h2 id="capabilities-title">ENGINEERING ACROSS<br />THE FULL SPECTRUM<span>.</span></h2>
      <p>Six practices. One engineering standard. Built to scale and handed over the same way.</p>
    </header>
    <div className="capabilities__system">
      <div className="capability-index">
        {capabilities.map((capability, index) => {
          const active = activeIndex === index
          const panelId = `capability-mobile-${index}`
          return <article className={`capability-entry ${active ? 'capability-entry--active' : ''}`} key={capability.title}>
            <button type="button" aria-pressed={active} aria-expanded={active} aria-controls={panelId} onClick={() => setActiveIndex(index)} onFocus={() => setActiveIndex(index)} onPointerEnter={(event) => { if (event.pointerType === 'mouse') setActiveIndex(index) }}>
              <span>0{index + 1}</span><strong>{capability.title}</strong><i aria-hidden="true">↗</i>
            </button>
            <div className="capability-mobile-panel" id={panelId} aria-hidden={!active}><CapabilityDetails capability={capability} index={index} mobile /></div>
          </article>
        })}
      </div>
      <div className="capability-canvas" aria-live="polite">
        <CapabilityDetails capability={capabilities[activeIndex]} index={activeIndex} />
      </div>
    </div>
  </section>
}
