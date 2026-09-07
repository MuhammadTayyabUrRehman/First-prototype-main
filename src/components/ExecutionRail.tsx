import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

export type ExecutionStage = {
  label: string
  detail: string
}

type ExecutionRailProps = {
  stages: ExecutionStage[]
  autoPlay?: boolean
  onStageChange?: (index: number) => void
}

export function ExecutionRail({ stages, autoPlay = true, onStageChange }: ExecutionRailProps) {
  const reduceMotion = useReducedMotion()
  const [activeStage, setActiveStage] = useState(reduceMotion ? stages.length - 1 : 0)
  const visibleStage = reduceMotion ? stages.length - 1 : activeStage

  useEffect(() => {
    onStageChange?.(visibleStage)
  }, [onStageChange, visibleStage])

  useEffect(() => {
    if (!autoPlay || reduceMotion) return
    const interval = window.setInterval(() => setActiveStage((current) => (current + 1) % stages.length), 1350)
    return () => window.clearInterval(interval)
  }, [autoPlay, reduceMotion, stages.length])

  const progress = reduceMotion ? 1 : (visibleStage + 1) / stages.length

  return <div className="execution-rail">
    <svg className="execution-rail__svg" viewBox="0 0 1000 260" preserveAspectRatio="none" aria-hidden="true">
      <path className="execution-rail__baseline" d="M55 133 H945" />
      <path className="execution-rail__boundary" d="M55 88 H945 M55 178 H945" />
      {stages.map((_, index) => {
        const x = 70 + (860 / Math.max(stages.length - 1, 1)) * index
        return <g key={index}><path className="execution-rail__marker" d={`M${x} 88 V178`} /><circle className="execution-rail__node" cx={x} cy="133" r="5" /></g>
      })}
      <motion.path className="execution-rail__trace" d="M55 133 H945" initial={false} animate={{ pathLength: progress }} transition={{ duration: reduceMotion ? 0 : .8, ease: [.22, 1, .36, 1] }} />
    </svg>
    <div className="execution-rail__stages" style={{ gridTemplateColumns: `repeat(${stages.length}, minmax(0, 1fr))` }}>
      {stages.map((stage, index) => <div className={`execution-stage ${index === visibleStage ? 'execution-stage--active' : ''} ${index < visibleStage || reduceMotion ? 'execution-stage--complete' : ''}`} key={stage.label}>
        <span>0{index + 1}</span><strong>{stage.label}</strong><i>{stage.detail}</i>
      </div>)}
    </div>
  </div>
}
