import { useEffect, type RefObject } from 'react'
import { getMotion } from '../lib/motion'

export function usePageMotion(ref: RefObject<HTMLDivElement | null>, enabled = true) {
  useEffect(() => {
    if (!enabled) return
    let revert: (() => void) | undefined
    const start = () => {
      if (revert || !ref.current) return
      const motion = getMotion()
      if (!motion) return
      const media = motion.gsap.matchMedia()
      media.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
        const context = motion.gsap.context(() => {
          motion.gsap.to('.rock-stage', { yPercent: -2, scale: 1.018, ease: 'none', scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: .65 } })
          motion.gsap.to('.background-title', { yPercent: -4, ease: 'none', scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: .65 } })
          ref.current?.querySelectorAll('.system-stratum, .case-record').forEach(element => {
            motion.gsap.fromTo(element.querySelector('h3')!, { y: 8 }, { y: 0, ease: 'none', scrollTrigger: { trigger: element, start: 'top 90%', end: 'top 45%', scrub: .5 } })
          })
        }, ref.current!)
        return () => context.revert()
      })
      revert = () => media.revert()
    }
    start()
    window.addEventListener('load', start)
    return () => { window.removeEventListener('load', start); revert?.() }
  }, [ref, enabled])
}
