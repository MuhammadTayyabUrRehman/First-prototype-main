import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import OwnershipSection from './components/OwnershipSection'
import SystemArchitectureSection from './components/SystemArchitectureSection'
import CapabilitiesSection from './components/CapabilitiesSection'
import LabsSection from './components/LabsSection'
import SelectedWorkSection from './components/SelectedWorkSection'
import HowWeWorkSection from './components/HowWeWorkSection'
import EngineeringStandardSection from './components/EngineeringStandardSection'
import FinalCtaSection from './components/FinalCtaSection'
import SiteFooter from './components/SiteFooter'
import { getMotion } from './lib/motion'
import './styles/phase2.css'
import './styles/phase3.css'
import './styles/execution.css'
import './styles/phase5.css'
import './styles/ceo-polish.css'

const navigation = [
  ['System', '#system-architecture'], ['Work', '#work'], ['Labs', '#products'], ['Contact', '#start'],
]

function App() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [navTheme, setNavTheme] = useState<'obsidian' | 'mineral'>('obsidian')
  const [menuOpen, setMenuOpen] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const updateNav = () => setIsScrolled(window.scrollY > 24)
    window.addEventListener('scroll', updateNav, { passive: true })
    return () => window.removeEventListener('scroll', updateNav)
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const motion = getMotion()
    const hero = heroRef.current
    if (!motion || !hero) return

    const context = motion.gsap.context(() => {
      motion.gsap.to('.rock-stage', { yPercent: -2, scale: 1.018, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: .65 } })
      motion.gsap.to('.background-title', { yPercent: -4, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: .65 } })
      motion.gsap.to('.foreground-title', { yPercent: 3, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: .65 } })
    }, hero)

    return () => context.revert()
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('#top, #ownership, #system-architecture, #solutions, #products, #work, #how-we-work, #engineering-standard, #start')
    const observer = new IntersectionObserver((entries) => {
      const current = entries.find((entry) => entry.isIntersecting)
      if (current) setNavTheme(['ownership', 'solutions', 'work', 'engineering-standard'].includes(current.target.id) ? 'mineral' : 'obsidian')
    }, { rootMargin: '0px 0px -85% 0px', threshold: 0 })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const bounds = heroRef.current?.getBoundingClientRect()
    if (!bounds) return
    setTilt({ x: ((event.clientX - bounds.left) / bounds.width - .5) * 2, y: ((event.clientY - bounds.top) / bounds.height - .5) * 2 })
  }

  return <main className="site-shell">
    <nav className={`top-nav ${isScrolled ? 'top-nav--scrolled' : ''} ${navTheme === 'mineral' ? 'top-nav--mineral' : ''}`} aria-label="Main navigation">
      <a className="wordmark" href="#top" aria-label="Neptabolt home">NEPTABOLT<span>.</span></a>
      <div className="desktop-links">{navigation.map(([label, href]) => <a href={href} key={label}>{label}</a>)}</div>
      <a className="nav-project" href="mailto:info@neptabolt.com">Start a project <ArrowUpRight size={15} /></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen} aria-controls="mobile-navigation">{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
    </nav>
    <div id="mobile-navigation" className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''} ${navTheme === 'mineral' ? 'mobile-menu--mineral' : ''}`}>{navigation.map(([label, href]) => <a onClick={() => setMenuOpen(false)} href={href} key={label}>{label}</a>)}<a href="mailto:info@neptabolt.com">Start a project <ArrowUpRight size={17} /></a></div>
    <section id="top" ref={heroRef} className="hero" onPointerMove={handlePointerMove} onPointerLeave={() => setTilt({ x: 0, y: 0 })}>
      <div className="hero-grain" /><div className="ambient ambient--one" /><div className="ambient ambient--two" /><div className="technical-line" />
      <div className="background-title" aria-hidden="true">NEPTA</div>
      <div className="rock-stage" aria-hidden="true"><div className="rock-orbit" style={{ transform: `translate3d(${tilt.x * 10}px, ${tilt.y * 7}px, 0) rotateX(${-tilt.y * 1.5}deg) rotateY(${tilt.x * 1.8}deg)` }}><img className="obsidian-rock obsidian-rock--fallback" src="/obsidian-hero.png" alt="" /><video className="obsidian-rock obsidian-rock--video" autoPlay muted loop playsInline poster="/obsidian-hero.png"><source src="/obsidian-hero.mp4" type="video/mp4" /></video><div className="rock-warmth" /></div></div>
      <div className="hero-content"><p className="eyebrow"><span /> Engineering the future</p><h1>Build the future.<br /><em>Own every layer.</em></h1><p className="supporting-copy">AI-powered software, cloud-native platforms and enterprise systems — engineered to scale and handed over completely.</p><div className="hero-actions"><a className="primary-action" href="mailto:info@neptabolt.com">Start a project <ArrowUpRight size={17} /></a><a className="secondary-action" href="#system-architecture">Explore the system <span>↓</span></a></div></div>
      <div className="hero-index" aria-hidden="true"><span>01</span><i /><span>04</span></div><div className="foreground-title" aria-hidden="true">BOLT</div>
      <div className="proof-strip"><span>Full source handover</span><span>No vendor lock-in</span><span>Built to scale</span></div><p className="side-note">Independent systems<br />since 2017</p><p className="coordinate">48° 51′ N&nbsp;&nbsp; / &nbsp;&nbsp;02° 21′ E</p>
    </section>
    <OwnershipSection />
    <SystemArchitectureSection />
    <CapabilitiesSection />
    <LabsSection />
    <SelectedWorkSection />
    <HowWeWorkSection />
    <EngineeringStandardSection />
    <FinalCtaSection />
    <SiteFooter />
  </main>
}

export default App
