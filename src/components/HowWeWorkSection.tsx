const stages = [
  ['BOUNDARY', 'DEFINE WHAT THE SYSTEM OWNS.', 'Establish responsibilities, external dependencies, data boundaries, and operational ownership before implementation expands.'],
  ['PROOF', 'MAKE THE IMPORTANT ASSUMPTION RUN.', 'Build a working vertical slice early enough to expose weak architecture before it spreads through the product.'],
  ['HARDEN', 'DESIGN FOR THE FAILURE PATH.', 'Permissions, degraded states, deployment, recovery, and operational behavior are tested before the system is treated as finished.'],
  ['TRANSFER', 'LEAVE SOMETHING ANOTHER ENGINEER CAN CONTINUE.', 'Repository, environments, deployment knowledge, and documentation leave together.'],
]
export default function HowWeWorkSection() {
  return <section id="how-we-work" className="delivery" data-nav-tone="obsidian" aria-labelledby="delivery-title">
    <div className="delivery__grid" aria-hidden="true" />
    <header className="delivery__header"><p className="phase-meta phase-meta--dark"><span>07</span> / DELIVERY</p><h2 id="delivery-title">THE EXIT PLAN<br /><span>STARTS ON DAY ONE.</span></h2><p>Handover is easier when it is designed into the architecture instead of written after the build.</p></header>
    <ol className="delivery__rail">{stages.map(([title, lead, detail], index) => <li key={title} className="delivery-stage"><span>0{index + 1}</span><h3>{title}</h3><h4>{lead}</h4><p>{detail}</p></li>)}</ol>
  </section>
}
