import LabsMedia from './LabsMedia'

type LabProduct = {
  name: string[]
  description: string
  secondary: string
  status: string
  labels: string[]
  media: { src: string; poster: string }
}

const products: LabProduct[] = [
  { name: ['NEPTABOLT', 'AI PLATFORM'], description: 'Enterprise AI infrastructure.', secondary: 'Controlled foundations for model access, retrieval, security boundaries, and enterprise AI integration.', status: 'LIVE', labels: ['LLM GATEWAY', 'RAG', 'ENTERPRISE SECURITY'], media: { src: '/media/labs/neptabolt-ai-platform.mp4', poster: '/media/labs/neptabolt-ai-platform.jpeg' } },
  { name: ['DEVOPS', 'ACCELERATOR'], description: 'Production infrastructure and CI/CD foundations.', secondary: 'Reusable infrastructure and release foundations for teams that need to ship without beginning from an empty environment.', status: 'LIVE', labels: ['TERRAFORM', 'KUBERNETES', 'CI/CD'], media: { src: '/media/labs/devops-accelerator.mp4', poster: '/media/labs/devops-accelerator.jpeg' } },
  { name: ['SAAS', 'STARTER KIT'], description: 'Foundation for modern multi-tenant B2B SaaS products.', secondary: 'A production-minded starting structure for the repeated engineering beneath authentication, tenancy, billing, administration, and deployment.', status: 'PRIVATE BETA', labels: ['NEXT.JS', 'MULTI-TENANT', 'STRIPE'], media: { src: '/media/labs/saas-starter-kit.mp4', poster: '/media/labs/saas-starter-kit.jpeg' } },
]

export default function LabsSection() {
  return <section id="products" className="labs" data-nav-tone="obsidian" aria-labelledby="labs-title">
    <div className="labs__grid" aria-hidden="true" />
    <header className="labs__header">
      <p className="phase-meta phase-meta--dark"><span>06</span> / NEPTABOLT LABS</p>
      <h2 id="labs-title">STOP REBUILDING<br /><span>THE FOUNDATION.</span></h2>
      <p>Production-ready engineering foundations designed to give teams a faster starting point without creating another dependency.</p>
    </header>
    <div className="labs__products">
      {products.map((product, index) => <article className={`labs-product labs-product--${index + 1}`} key={product.name.join(' ')}>
        <div className="labs-product__media"><LabsMedia {...product.media} preload={index === 0 ? 'metadata' : 'none'} /></div>
        <p className="labs-product__ghost" aria-hidden="true">0{index + 1}</p>
        <div className="labs-product__scrim" aria-hidden="true" />
        <div className="labs-product__content">
          <header className="labs-product__identity">
            <span className="labs-product__number">0{index + 1}</span>
            <h3>{product.name[0]}<br /><span>{product.name[1]}</span></h3>
            <div className="labs-product__status"><i /><span>{product.status}</span></div>
          </header>
          <div className="labs-product__body">
            <div className="labs-product__copy"><p>{product.description}</p><p className="labs-product__secondary">{product.secondary}</p><div>{product.labels.map((label) => <span key={label}>{label}</span>)}</div></div>
          </div>
        </div>
      </article>)}
    </div>
  </section>
}
