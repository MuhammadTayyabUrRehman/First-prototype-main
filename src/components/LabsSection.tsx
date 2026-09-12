import LabsMedia from './LabsMedia'
import { portfolioItems as products } from '../data/portfolio'

export default function LabsSection() {
  return <section id="products" className="labs" data-nav-tone="obsidian" aria-labelledby="labs-title">
    <div className="labs__grid" aria-hidden="true" />
    <header className="labs__header">
      <p className="phase-meta phase-meta--dark"><span>06</span> / NEPTABOLT LABS</p>
      <h2 id="labs-title">STOP REBUILDING<br /><span>THE FOUNDATION.</span></h2>
      <p>Production-ready engineering foundations designed to give teams a faster starting point without creating another dependency.</p>
    </header>
    <div className="labs__products">
      {products.map((product, index) => <article className={`labs-product labs-product--${index + 1}`} key={product.id}>
        <div className="labs-product__media"><LabsMedia src={product.video!} poster={product.image} preload={index === 0 ? 'metadata' : 'none'} /></div>
        <p className="labs-product__ghost" aria-hidden="true">0{index + 1}</p>
        <div className="labs-product__scrim" aria-hidden="true" />
        <div className="labs-product__content">
          <header className="labs-product__identity">
            <span className="labs-product__number">0{index + 1}</span>
            <h3>{product.titleLines[0]}<br /><span>{product.titleLines[1]}</span></h3>
            {product.statusLabel && <div className="labs-product__status"><i /><span>{product.statusLabel}</span></div>}
          </header>
          <div className="labs-product__body">
            <div className="labs-product__copy"><p>{product.description}</p><p className="labs-product__secondary">{product.detail}</p><div>{product.tags.map((label) => <span key={label}>{label}</span>)}</div></div>
          </div>
        </div>
      </article>)}
    </div>
  </section>
}
