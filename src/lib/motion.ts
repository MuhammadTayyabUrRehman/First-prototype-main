type GsapContext = { revert: () => void }
type ScrollTrigger = Record<string, unknown>
type Gsap = {
  registerPlugin: (plugin: ScrollTrigger) => void
  context: (callback: () => void, scope?: Element | string) => GsapContext
  to: (target: string | Element, vars: Record<string, unknown>) => unknown
}

declare global {
  interface Window {
    gsap?: Gsap
    ScrollTrigger?: ScrollTrigger
  }
}

let registered = false

export function getMotion() {
  if (typeof window === 'undefined' || !window.gsap || !window.ScrollTrigger) return null
  if (!registered) {
    window.gsap.registerPlugin(window.ScrollTrigger)
    registered = true
  }
  return { gsap: window.gsap, ScrollTrigger: window.ScrollTrigger }
}
