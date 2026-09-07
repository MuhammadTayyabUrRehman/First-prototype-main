const principles = [
  ['OWNERSHIP', 'The source, infrastructure and operating context are built to remain under your control.'],
  ['OBSERVABILITY', 'Systems are designed so the teams responsible for them can see what is happening and act with confidence.'],
  ['MAINTAINABILITY', 'Clear architecture, practical documentation and deliberate boundaries keep the system understandable over time.'],
  ['SECURITY', 'Controls are considered throughout the system, from technical decisions to deployment and operation.'],
]

export default function EngineeringStandardSection() {
  return <section id="engineering-standard" className="engineering-standard" aria-labelledby="engineering-standard-title">
    <header className="engineering-standard__header">
      <p className="phase-meta"><span>08</span> / ENGINEERING STANDARD</p>
      <h2 id="engineering-standard-title">BUILT FOR THE TEAM<br /><span>THAT INHERITS IT.</span></h2>
    </header>
    <div className="engineering-standard__principles">
      {principles.map(([name, detail], index) => <article className="standard-principle" key={name}>
        <span>0{index + 1}</span><h3>{name}</h3><p>{detail}</p>
      </article>)}
    </div>
  </section>
}
