import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import OwnershipSection from './components/OwnershipSection'
import SystemArchitectureSection from './components/SystemArchitectureSection'
import DirectionSection from './components/DirectionSection'
import LeadershipSection from './components/LeadershipSection'
import CapabilitiesSection from './components/CapabilitiesSection'
import LabsSection from './components/LabsSection'
import LabsMedia from './components/LabsMedia'
import SelectedWorkSection from './components/SelectedWorkSection'
import HowWeWorkSection from './components/HowWeWorkSection'
import FinalCtaSection from './components/FinalCtaSection'
import SiteFooter from './components/SiteFooter'
import { navigation } from './lib/navigation'
import { usePageMotion } from './hooks/usePageMotion'
import './styles/phase2.css'
import './styles/phase3.css'
import './styles/phase5.css'
import './styles/ceo-polish.css'
import './styles/integration.css'

function App() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [navTheme, setNavTheme] = useState('obsidian')
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLButtonElement>(null)
  const pageRef = useRef<HTMLDivElement>(null)
  usePageMotion(pageRef)

  useEffect(() => {
    let frame = 0
    let previousScrolled = false
    let previousTone = 'obsidian'
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-nav-tone]'))
    const update = () => {
      frame = 0
      const scrolled = window.scrollY > 24
      if (scrolled !== previousScrolled) { previousScrolled = scrolled; setIsScrolled(scrolled) }
      const navY = window.innerWidth <= 900 ? 34 : 38
      const current = sections.find(section => { const rect = section.getBoundingClientRect(); return rect.top <= navY && rect.bottom > navY })
      const tone = current?.dataset.navTone || previousTone
      if (tone !== previousTone) { previousTone = tone; setNavTheme(tone) }
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule) }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') { setMenuOpen(false); menuRef.current?.focus() } }
    const resize = () => { if (window.innerWidth > 900) setMenuOpen(false) }
    document.addEventListener('keydown', close)
    window.addEventListener('resize', resize)
    return () => { document.removeEventListener('keydown', close); window.removeEventListener('resize', resize) }
  }, [menuOpen])

  return <div className="site-shell" ref={pageRef}>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <nav className={`top-nav ${isScrolled ? 'top-nav--scrolled' : ''} ${navTheme === 'mineral' ? 'top-nav--mineral' : ''}`} aria-label="Main navigation">
      <a className="wordmark" href="#top" aria-label="Neptabolt home">NEPTABOLT<span>.</span></a>
      <div className="desktop-links">{navigation.map(([label, href]) => <a href={href} key={label}>{label}</a>)}</div>
      <a className="nav-project" href="#start">Start a project <ArrowUpRight size={15} aria-hidden="true" /></a>
      <button ref={menuRef} className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation">{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
    </nav>
    <nav id="mobile-navigation" aria-label="Mobile navigation" inert={!menuOpen} className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''} ${navTheme === 'mineral' ? 'mobile-menu--mineral' : ''}`}>{navigation.map(([label, href]) => <a onClick={() => setMenuOpen(false)} href={href} key={label}>{label}</a>)}<a onClick={() => setMenuOpen(false)} href="#start">Start a project <ArrowUpRight size={17} aria-hidden="true" /></a></nav>
    <main id="main-content" tabIndex={-1}>
      <section id="top" className="hero" data-nav-tone="obsidian" aria-labelledby="hero-title">
        <div className="hero-grain" aria-hidden="true" /><div className="ambient ambient--one" aria-hidden="true" /><div className="ambient ambient--two" aria-hidden="true" /><div className="technical-line" aria-hidden="true" />
        <div className="background-title" aria-hidden="true">NEPTA</div>
        <div className="rock-stage" aria-hidden="true"><LabsMedia src="/obsidian-hero.mp4" poster="/obsidian-hero.png" hero /></div>
        <div className="hero-content"><p className="eyebrow"><span /> AI / SOFTWARE / INFRASTRUCTURE</p><h1 id="hero-title">Powerful technology.<br /><em>Built to be yours.</em></h1><p className="supporting-copy">NEPTABOLT engineers AI systems, automations, SaaS products, web and mobile applications, and the infrastructure that keeps them running.</p><p className="supporting-copy supporting-copy--continuation">We design for the point after launch too: operation, maintenance, deployment, documentation, and handover.</p><div className="hero-actions"><a className="primary-action" href="#start">Start a project <ArrowUpRight size={17} aria-hidden="true" /></a><a className="secondary-action" href="#system-architecture">Explore the system <span>↓</span></a></div></div>
        <div className="hero-index" aria-hidden="true"><span>00</span><i /><span>09</span></div><div className="foreground-title" aria-hidden="true">BOLT</div>
        <div className="proof-strip"><span>Full source handover</span><span>No vendor lock-in</span><span>Built to scale</span></div><p className="side-note">Engineering from intelligence<br />to infrastructure</p>
      </section>
      <SystemArchitectureSection />
      <DirectionSection />
      <OwnershipSection />
      <CapabilitiesSection />
      <SelectedWorkSection />
      <LabsSection />
      <HowWeWorkSection />
      <LeadershipSection />
      <FinalCtaSection />
    </main>
    <SiteFooter />
  </div>
}
export default App
