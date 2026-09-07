import LabsMedia from './LabsMedia'

type CaseStudy = {
  sector: string
  title: string[]
  focus: string[]
  context: string
  handover?: string[]
  media: { src: string; poster: string }
}

const cases: CaseStudy[] = [
  { sector: 'FINANCIAL SERVICES', title: ['INTERNAL OPERATIONS', 'PLATFORM'], focus: ['WORKFLOW ARCHITECTURE', 'ROLE-BASED PERMISSIONS', 'AUDITABILITY', 'INFRASTRUCTURE HANDOVER'], context: 'A regulated operations workflow was moved away from spreadsheet-dependent processes into a role-controlled application with auditable record changes.', handover: ['REPOSITORY', 'INFRASTRUCTURE', 'PIPELINE', 'RUNBOOKS'], media: { src: '/media/work/financial-operations-platform.mp4', poster: '/media/work/financial-operations-platform.jpeg' } },
  { sector: 'RETAIL', title: ['HEADLESS COMMERCE', 'REPLATFORM'], focus: ['HEADLESS ARCHITECTURE', 'CMS-CONTROLLED MERCHANDISING', 'CHECKOUT INFRASTRUCTURE', 'DEPLOYMENT RESILIENCE'], context: 'A monolithic storefront was separated into a headless architecture, giving merchandising control through CMS-managed content and a more deliberate release path.', media: { src: '/media/work/headless-commerce-replatform.mp4', poster: '/media/work/headless-commerce-replatform.jpeg' } },
  { sector: 'LOGISTICS', title: ['FIELD MOBILE APP', '& CLOUD BACKEND'], focus: ['OFFLINE-FIRST OPERATION', 'DATA SYNCHRONIZATION', 'CLOUD API', 'DEPLOYMENT OWNERSHIP'], context: 'Field workflows requiring unreliable connectivity were supported by an offline-first mobile application with synchronization and a cloud backend.', media: { src: '/media/work/logistics-field-platform.mp4', poster: '/media/work/logistics-field-platform.jpeg' } },
]

export default function SelectedWorkSection() {
  return <section id="work" className="selected-work" aria-labelledby="work-title">
    <header className="selected-work__header">
      <p className="phase-meta"><span>06</span> / SELECTED WORK</p>
      <h2 id="work-title">THE WORK<br />WITHOUT THE THEATRE<span>.</span></h2>
      <p>Selected engagements are shown by problem, architecture and handover rather than by logo or unverifiable performance claims.</p>
    </header>
    <div className="case-records">
      {cases.map((caseStudy, index) => <article className="case-record" key={caseStudy.title.join(' ')}>
        <div className="case-record__number" aria-hidden="true">0{index + 1}</div>
        <div className="case-record__main">
          <p className="case-record__sector">{caseStudy.sector}</p>
          <h3>{caseStudy.title[0]}<br /><span>{caseStudy.title[1]}</span></h3>
          <p className="case-record__context">{caseStudy.context}</p>
        </div>
        <div className="case-record__technical">
          <LabsMedia {...caseStudy.media} tone="light" className="case-record__media" preload={index === 0 ? 'metadata' : 'none'} />
          <div className="case-record__focus"><span>FOCUS</span>{caseStudy.focus.map((item) => <p key={item}>{item}</p>)}</div>
          {caseStudy.handover && <div className="case-record__handover"><span>HANDOVER</span>{caseStudy.handover.map((item) => <i key={item}>{item}</i>)}</div>}
        </div>
      </article>)}
    </div>
  </section>
}
