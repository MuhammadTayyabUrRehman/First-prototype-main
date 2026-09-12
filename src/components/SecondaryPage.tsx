import SiteNavigation from './SiteNavigation'
import SiteFooter from './SiteFooter'
import { portfolioItems } from '../data/portfolio'
import { legalDocuments } from '../data/legal'
import { contact } from '../lib/contact'

export default function SecondaryPage({ path }: { path: string }) {
  const key = path.replace(/^\/|\/$/g, '')
  const document = legalDocuments['/' + key]
  return <div className="site-shell">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <SiteNavigation home={false} />
    <main id="main-content" tabIndex={-1} className="secondary-page editorial-section" data-nav-tone="mineral">
      {key === 'portfolio' ? <>
        <header className="editorial-header"><p className="phase-meta">PORTFOLIO / ENGINEERING FOUNDATIONS</p><h1>THE SYSTEMS<br />UNDERNEATH.</h1><p>Reusable engineering foundations from NEPTABOLT Labs.</p></header>
        <div className="portfolio-ledger">{portfolioItems.map((item, index) => <article key={item.id}>
          <div className="portfolio-card__media"><img src={item.image} alt="" width={1600} height={900} loading="lazy" decoding="async" /><p className="phase-meta">0{index + 1} / {item.category}</p></div>
          <div className="portfolio-ledger__copy"><h2>{item.name}</h2><div><p>{item.description}</p><p>{item.detail}</p>{item.statusLabel && <p className="phase-meta">{item.statusLabel}</p>}<ul>{item.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
            {item.liveUrl && item.liveVerifiedOn && <a href={item.liveUrl} target="_blank" rel="noopener noreferrer">VIEW LIVE ↗</a>}
            {item.designUrl && <a href={item.designUrl} target="_blank" rel="noopener noreferrer">VIEW DESIGN ↗</a>}
          </div></div>
        </article>)}</div>
      </> : document ? <article className="legal-document">
        <p className="phase-meta">NEPTABOLT / DOCUMENTS</p><h1>{document.title}</h1>
        {document.approved ? <>{document.updated && <p>Last updated: {document.updated}</p>}{document.sections.map(section => <section key={section.heading}><h2>{section.heading}</h2><p>{section.body}</p></section>)}</> : <p>For {document.title.toLowerCase()} enquiries, contact <a href={`mailto:${contact.email}`}>{contact.email}</a>.</p>}
        <a href="/">BACK TO SITE ↗</a>
      </article> : <article className="legal-document"><p className="phase-meta">404 / NOT FOUND</p><h1>NO PAGE HERE.</h1><a href="/">BACK TO SITE ↗</a></article>}
    </main>
    <SiteFooter home={false} />
  </div>
}
