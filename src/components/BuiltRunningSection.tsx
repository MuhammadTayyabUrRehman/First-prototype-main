import { liveProducts } from '../data/portfolio'
export default function BuiltRunningSection() {
  if (!liveProducts.length) return null
  return <section id="live-systems" className="live-systems editorial-section" data-nav-tone="obsidian" aria-labelledby="live-title"><header className="editorial-header"><p className="phase-meta phase-meta--dark">PRODUCTS / IN OPERATION</p><h2 id="live-title">BUILT &amp; RUNNING.</h2></header><div className="live-ledger">{liveProducts.map((item, index) => <article key={item.id}><span className="phase-meta">0{index + 1} / LIVE</span><h3>{item.name}</h3><p>{item.description}</p><img src={item.image} alt="" width={1376} height={768} loading="lazy" decoding="async" /><a href={item.liveUrl} target="_blank" rel="noopener noreferrer">VIEW LIVE ↗</a></article>)}</div></section>
}
