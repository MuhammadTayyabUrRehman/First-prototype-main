import { navigation } from '../lib/navigation'
import { useVideoPause } from '../hooks/useReducedMotion'
export default function SiteFooter() {
  const { paused, toggle } = useVideoPause()
  return <footer className="site-footer" data-nav-tone="obsidian">
    <a className="site-footer__brand" href="#top"><img src="/media/logo/logo.svg" alt="NEPTABOLT Technologies" width={180} height={103} loading="lazy" /><span>AI / SOFTWARE / INFRASTRUCTURE</span><span>ENGINEERED FOR OWNERSHIP.</span></a>
    <nav aria-label="Footer navigation"><ul>{navigation.map(([label, href]) => <li key={label}><a href={href}>{label}</a></li>)}</ul></nav>
    <div className="site-footer__contact"><a href="mailto:info@neptabolt.com">info@neptabolt.com</a><a href="tel:+923209748198">+92 320 9748198</a></div>
    <button className="video-pause" type="button" onClick={toggle} aria-pressed={paused}>{paused ? 'Resume ambient videos' : 'Pause ambient videos'}</button>
  </footer>
}
