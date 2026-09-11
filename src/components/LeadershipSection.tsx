const roles = [
  ['CEO', 'CHIEF EXECUTIVE OFFICER', 'Direction, partnerships, business decisions, and the standard the company is expected to maintain.'],
  ['CTO', 'CHIEF TECHNOLOGY OFFICER', 'Technical architecture, engineering quality, infrastructure strategy, and long-term maintainability.'],
  ['CFO', 'CHIEF FINANCIAL OFFICER', 'Financial control, commercial discipline, planning, and sustainable operating decisions.'],
  ['EXECUTIVE DIRECTOR', 'EXECUTIVE DIRECTOR', 'Delivery alignment, operating cadence, cross-functional execution, and the movement from decision to completion.'],
]
export default function LeadershipSection() {
  return <section id="leadership" className="leadership editorial-section" data-nav-tone="mineral" aria-labelledby="leadership-title">
    <header className="editorial-header"><p className="phase-meta"><span>08</span> / LEADERSHIP</p><h2 id="leadership-title">FOUR ROLES.<br />ONE ENGINEERING STANDARD.</h2><p>Leadership is structured around product direction, engineering, financial control, and execution.</p></header>
    <div className="leadership__rail">{roles.map(([short, title, detail], index) => <article className="leadership__role" key={short}><span className="leadership__index">0{index + 1}</span><div><h3>{short}</h3>{short !== title && <p className="leadership__label">{title}</p>}</div><p>{detail}</p></article>)}</div>
    <p className="editorial-close editorial-close--quiet">ACCOUNTABILITY SHOULD BE AS CLEAR AS THE ARCHITECTURE.</p>
  </section>
}
