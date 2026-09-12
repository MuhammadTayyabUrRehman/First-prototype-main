import { useEffect, useRef, useState } from 'react'
import { Atom, Braces, Boxes, CreditCard, GitBranch, Layers3, Network, Pause, Play, Search, Workflow, Zap, type LucideIcon } from 'lucide-react'
import '../styles/technology-carousel.css'

// Existing website stack and supplied Labs content; tools, not partnerships.
const technologies: { name: string; icon?: LucideIcon; mark?: string }[] = [
  { name: 'React', icon: Atom },
  { name: 'TypeScript', mark: 'TS' },
  { name: 'Next.js', mark: 'N' },
  { name: 'Tailwind CSS', icon: Braces },
  { name: 'Vite', icon: Zap },
  { name: 'Terraform', icon: Layers3 },
  { name: 'Kubernetes', icon: Network },
  { name: 'Stripe', icon: CreditCard },
  { name: 'RAG', icon: Search },
  { name: 'CI/CD', icon: GitBranch },
  { name: 'APIs', icon: Workflow },
  { name: 'Containers', icon: Boxes },
]

export default function TechnologyCarousel() {
  const sectionRef = useRef<HTMLElement>(null)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    let visible = false
    const sync = () => { section.style.setProperty('--technology-play-state', visible && !document.hidden ? 'running' : 'paused') }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    observer.observe(section)
    document.addEventListener('visibilitychange', sync)
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', sync) }
  }, [])

  return <section ref={sectionRef} className={`technology-carousel ${paused ? 'is-paused' : ''}`} data-nav-tone="mineral" aria-labelledby="technology-title">
    <header className="technology-carousel__header">
      <h2 id="technology-title">THE STACK WE BUILD ON</h2>
      <button className="technology-carousel__toggle" type="button" aria-controls="technology-track" aria-label={paused ? 'Resume technology carousel' : 'Pause technology carousel'} onClick={() => setPaused(value => !value)}>
        {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
        <span>{paused ? 'RESUME' : 'PAUSE'}</span>
      </button>
    </header>
    <div className="technology-carousel__viewport">
      <div id="technology-track" className="technology-carousel__track">
        {[false, true].map(duplicate => <ul className="technology-carousel__group" key={String(duplicate)} aria-hidden={duplicate || undefined}>
          {technologies.map(({ name, icon: Icon, mark }) => <li className="technology-carousel__badge" key={name}>
            <span className="technology-carousel__symbol" aria-hidden="true">{Icon ? <Icon size={18} strokeWidth={1.65} /> : mark}</span><span>{name}</span>
          </li>)}
        </ul>)}
      </div>
    </div>
  </section>
}
