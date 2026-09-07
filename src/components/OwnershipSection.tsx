import { useState } from 'react'

const ownershipItems = [
  { title: 'CODE', lead: 'Your source. Your repository. Your future team.', detail: 'Clients receive and own the source so the system remains inspectable, maintainable and transferable beyond NEPTABOLT.' },
  { title: 'INFRASTRUCTURE', lead: 'Built to run under your control.', detail: 'Deployment architecture should remain reproducible and capable of operating within infrastructure controlled by the client.' },
  { title: 'DOCUMENTATION', lead: 'Knowledge travels with the system.', detail: 'Technical decisions, operating knowledge and implementation context should remain understandable to the teams responsible for the platform next.' },
]

export default function OwnershipSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  return <section id="ownership" className="ownership" aria-labelledby="ownership-title">
    <div className="ownership__intro">
      <p className="phase-meta"><span>02</span> / OWNERSHIP</p>
      <h2 id="ownership-title">BUILT TO<br />HAND OVER<span>.</span></h2>
      <p className="ownership__premise">Technology should create leverage — not dependency.</p>
    </div>
    <div className="ownership__index">
      {ownershipItems.map((item, index) => {
        const isActive = activeIndex === index
        const panelId = `ownership-panel-${index}`
        return <article className={`ownership-row ${isActive ? 'ownership-row--active' : ''}`} key={item.title}>
          <button className="ownership-row__trigger" type="button" aria-expanded={isActive} aria-controls={panelId}
            onClick={() => setActiveIndex(index)} onFocus={() => setActiveIndex(index)}
            onPointerEnter={(event) => { if (event.pointerType === 'mouse') setActiveIndex(index) }}>
            <span className="ownership-row__number">0{index + 1}</span>
            <span className="ownership-row__title">{item.title}</span>
            <span className="ownership-row__arrow" aria-hidden="true">↘</span>
          </button>
          <div className="ownership-row__panel" id={panelId} aria-hidden={!isActive}>
            <div><p className="ownership-row__lead">{item.lead}</p><p className="ownership-row__detail">{item.detail}</p></div>
          </div>
        </article>
      })}
    </div>
    <div className="ownership__close"><p>YOURS FROM THE BEGINNING<span>.</span></p></div>
  </section>
}
