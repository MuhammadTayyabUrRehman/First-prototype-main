import { useState, useSyncExternalStore } from 'react'

const subscribe = () => () => undefined

const ownershipItems = [
  { title: 'CODE', lead: 'THE REPOSITORY MOVES WITH THE PRODUCT.', detail: 'Source, structure, tests, dependencies, and technical decisions remain visible and maintainable.' },
  { title: 'INFRASTRUCTURE', lead: 'DEPLOYMENT IS PART OF THE DELIVERABLE.', detail: 'Environments, runtime configuration, release paths, and operational controls are treated as part of the system.' },
  { title: 'DOCUMENTATION', lead: 'THE SYSTEM SHOULD SURVIVE THE PEOPLE WHO BUILT IT.', detail: 'Architecture notes, environment guidance, and operational runbooks explain how the product is deployed, recovered, and extended.' },
]

export default function OwnershipSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false)

  return <section id="ownership" className="ownership" data-nav-tone="mineral" aria-labelledby="ownership-title">
    <div className="ownership__intro">
      <p className="phase-meta"><span>03</span> / OWNERSHIP</p>
      <h2 id="ownership-title">BUILT TO<br />HAND OVER<span>.</span></h2>
      <p className="ownership__premise">A system is not finished because it works on our machines. It is finished when your team can operate it, understand it, recover it, and continue from it.</p>
    </div>
    <div className="ownership__index">
      {ownershipItems.map((item, index) => {
        const isActive = activeIndex === index
        const panelId = `ownership-panel-${index}`
        return <article className={`ownership-row ${isActive ? 'ownership-row--active' : ''}`} key={item.title}>
          <button className="ownership-row__trigger" type="button" disabled={!hydrated} aria-expanded={hydrated ? isActive : true} aria-controls={panelId}
            onClick={() => setActiveIndex(index)} onFocus={() => setActiveIndex(index)}
            onPointerEnter={(event) => { if (event.pointerType === 'mouse') setActiveIndex(index) }}>
            <span className="ownership-row__number">0{index + 1}</span>
            <span className="ownership-row__title">{item.title}</span>
            <span className="ownership-row__arrow" aria-hidden="true">↘</span>
          </button>
          <div className="ownership-row__panel" id={panelId} aria-hidden={hydrated && !isActive}>
            <div><p className="ownership-row__lead">{item.lead}</p><p className="ownership-row__detail">{item.detail}</p></div>
          </div>
        </article>
      })}
    </div>
    <div className="ownership__close"><p>AND YOU OWN<br />ALL OF IT<span>.</span></p></div>
  </section>
}
