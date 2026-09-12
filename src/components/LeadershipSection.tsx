const roles = [
  ['CEO', 'CHIEF EXECUTIVE OFFICER', 'Direction, partnerships, business decisions, and the standard the company is expected to maintain.'],
  ['CTO', 'CHIEF TECHNOLOGY OFFICER', 'Technical architecture, engineering quality, infrastructure strategy, and long-term maintainability.'],
  ['CFO', 'CHIEF FINANCIAL OFFICER', 'Financial control, commercial discipline, planning, and sustainable operating decisions.'],
  ['EXECUTIVE DIRECTOR', 'EXECUTIVE DIRECTOR', 'Delivery alignment, operating cadence, cross-functional execution, and the movement from decision to completion.'],
]
export default function LeadershipSection() {
  return <section id="leadership" className="leadership editorial-section" data-nav-tone="mineral" aria-labelledby="leadership-title">
    <header className="editorial-header"><p className="phase-meta"><span>08</span> / LEADERSHIP</p><h2 id="leadership-title">FOUR ROLES.<br />ONE ENGINEERING STANDARD.</h2><p>Leadership is structured around product direction, engineering, financial control, and execution.</p></header>
    <div className="leadership__rail">{roles.map(([short, title, detail], index) => {
      const file = ['ceo', 'cto', 'cfo', 'executive-director'][index]
      const largest = index < 2 ? 640 : 360
      return <article className="leadership__role" key={short}><div className="leadership__portrait"><img src={`/media/director/${file}-${largest}.webp`} srcSet={`/media/director/${file}-320.webp 320w, /media/director/${file}-${largest}.webp ${largest}w`} sizes="(max-width: 680px) 88px, (max-width: 1200px) 108px, 132px" alt="" width={largest} height={index === 0 ? 568 : index === 1 ? 535 : 420} loading="lazy" decoding="async" /></div><span className="leadership__index">0{index + 1}</span><div className="leadership__identity"><h3>{short}</h3>{short !== title && <p className="leadership__label">{title}</p>}</div><p className="leadership__responsibility">{detail}</p></article>
    })}</div>
    <p className="editorial-close editorial-close--quiet">ACCOUNTABILITY SHOULD BE AS CLEAR AS THE ARCHITECTURE.</p>
  </section>
}
