import './brand-logo.css'

/** Folded N from the supplied brand reference; neutral strokes inherit the surface theme. */
export default function BrandLogo() {
  return <span className="brand-logo" aria-hidden="true">
    <svg className="brand-logo__symbol" viewBox="0 0 304 266" fill="none" focusable="false">
      <path fill="var(--ember, #df5b23)" d="M177 119 267 28 208 151Z M88 139 122 169 21 263 67 201Z" />
      <path fill="currentColor" d="M1 266V86Q1 72 12 67L49 101V201Z M15 64Q22 60 33 60H79Q94 60 107 73L276 231Q284 238 290 235Q282 241 268 241H228Q211 241 199 229Z M253 68 303 0V219Q303 230 294 234L253 198Z" />
    </svg>
    <span className="brand-logo__name">NEPTABOLT<span className="brand-logo__period">.</span></span>
  </span>
}
