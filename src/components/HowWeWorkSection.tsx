const stages = [
  ['01', 'DISCOVER', 'Clarify the problem, constraints and operating reality before the system takes shape.'],
  ['02', 'ARCHITECT', 'Define the technical boundaries, decisions and delivery path with the team that will own it.'],
  ['03', 'BUILD', 'Engineer the product and infrastructure with visible progress, reviewable choices and controlled execution.'],
  ['04', 'HAND OVER', 'Transfer the source, operating knowledge and context required to keep moving after launch.'],
]

export default function HowWeWorkSection() {
  return <section id="how-we-work" className="delivery" aria-labelledby="delivery-title">
    <div className="delivery__grid" aria-hidden="true" />
    <header className="delivery__header">
      <p className="phase-meta phase-meta--dark"><span>07</span> / HOW WE WORK</p>
      <h2 id="delivery-title">FROM FIRST COMMIT<br /><span>TO FULL HANDOVER.</span></h2>
      <p>A delivery model designed around clarity, engineering ownership and a system your team can continue operating after launch.</p>
    </header>
    <ol className="delivery__rail">
      {stages.map(([number, title, detail]) => <li key={title} className="delivery-stage">
        <span>{number}</span><h3>{title}</h3><p>{detail}</p>
      </li>)}
    </ol>
  </section>
}
