import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navigation } from '../lib/navigation'

export default function SiteNavigation({ home = true }: { home?: boolean }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [navTheme, setNavTheme] = useState('obsidian')
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLButtonElement>(null)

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

  return <>
    <nav className={`top-nav ${isScrolled ? 'top-nav--scrolled' : ''} ${navTheme === 'mineral' ? 'top-nav--mineral' : ''}`} aria-label="Main navigation">
      <a className="wordmark" href={home ? '#top' : '/#top'} aria-label="NEPTABOLT"><span className="nav-symbol" aria-hidden="true"><img src="/media/logo/logo.svg" alt="" width={1140} height={649} /></span><span className="nav-word">NEPTABOLT<span>.</span></span></a>
      <div className="desktop-links">{navigation.map(([label, href]) => <a href={home ? href : `/${href}`} key={label}>{label}</a>)}</div>
      <a className="nav-project" href={home ? '#start' : '/#start'}>Start a project <ArrowUpRight size={15} aria-hidden="true" /></a>
      <button ref={menuRef} className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation">{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
    </nav>
    <nav id="mobile-navigation" aria-label="Mobile navigation" inert={!menuOpen} className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''} ${navTheme === 'mineral' ? 'mobile-menu--mineral' : ''}`}>{navigation.map(([label, href]) => <a onClick={() => setMenuOpen(false)} href={home ? href : `/${href}`} key={label}>{label}</a>)}<a onClick={() => setMenuOpen(false)} href={home ? '#start' : '/#start'}>Start a project <ArrowUpRight size={17} aria-hidden="true" /></a></nav>
  </>
}
