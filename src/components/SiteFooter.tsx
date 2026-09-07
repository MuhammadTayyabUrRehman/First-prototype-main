const navigation = [
  ['System', '#system-architecture'], ['Work', '#work'], ['Labs', '#products'], ['Contact', '#start'],
]

export default function SiteFooter() {
  return <footer className="site-footer">
    <a className="site-footer__brand" href="#top">NEPTABOLT <span>AI / SOFTWARE / INFRASTRUCTURE</span></a>
    <nav aria-label="Footer navigation"><ul>{navigation.map(([label, href]) => <li key={label}><a href={href}>{label}</a></li>)}</ul></nav>
    <div className="site-footer__contact"><a href="mailto:info@neptabolt.com">info@neptabolt.com</a><a href="tel:+923209748198">+92 320 9748198</a></div>
  </footer>
}
