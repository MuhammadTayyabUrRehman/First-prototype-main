import { useState } from 'react'
import { ExecutionRail, type ExecutionStage } from './ExecutionRail'

type Scenario = {
  name: string
  stages: ExecutionStage[]
  inspector: Array<[string, string]>
}

const scenarios: Scenario[] = [
  { name: 'ENTERPRISE AI', stages: [{ label: 'REQUEST', detail: 'work enters' }, { label: 'POLICY GATE', detail: 'control applied' }, { label: 'CONTEXT / RAG', detail: 'approved context' }, { label: 'MODEL ROUTER', detail: 'service directed' }, { label: 'RESPONSE', detail: 'application layer' }, { label: 'OBSERVABILITY', detail: 'execution observed' }], inspector: [['TRACE', 'SIMULATED'], ['CONTROL', 'POLICY APPLIED'], ['CONTEXT', 'RETRIEVAL PATH'], ['ROUTING', 'MODEL SERVICE'], ['STATE', 'OBSERVED']] },
  { name: 'CI/CD PIPELINE', stages: [{ label: 'COMMIT', detail: 'source change' }, { label: 'TEST', detail: 'verification' }, { label: 'BUILD', detail: 'artifact prepared' }, { label: 'SECURITY SCAN', detail: 'controls checked' }, { label: 'DEPLOY', detail: 'release path' }, { label: 'OBSERVE', detail: 'delivery observed' }], inspector: [['TRACE', 'SIMULATED'], ['SOURCE', 'COMMIT RECEIVED'], ['CONTROL', 'TEST GATE'], ['DELIVERY', 'DEPLOY PATH'], ['STATE', 'OBSERVED']] },
  { name: 'CLOUD OPERATIONS', stages: [{ label: 'EVENT', detail: 'signal received' }, { label: 'VALIDATE', detail: 'policy checked' }, { label: 'SERVICE', detail: 'workload routed' }, { label: 'DATA', detail: 'state controlled' }, { label: 'TELEMETRY', detail: 'signal captured' }, { label: 'RECOVERY', detail: 'response available' }], inspector: [['TRACE', 'SIMULATED'], ['EVENT', 'VALIDATED'], ['SERVICE', 'CONTROLLED ROUTE'], ['TELEMETRY', 'OBSERVATION PATH'], ['STATE', 'RECOVERY READY']] },
]

export default function SystemArchitectureSection() {
  const [scenarioIndex, setScenarioIndex] = useState(0)
  const [activeStage, setActiveStage] = useState(0)
  const scenario = scenarios[scenarioIndex]

  return <section id="system-architecture" className="execution-console" aria-labelledby="execution-console-title">
    <div className="execution-console__grid" aria-hidden="true" />
    <header className="execution-console__header">
      <p className="phase-meta phase-meta--dark"><span>03</span> / SYSTEM ARCHITECTURE</p>
      <h2 id="execution-console-title">CONTROLLED EXECUTION.<br /><span>VISIBLE AT EVERY STEP.</span></h2>
      <p>From AI requests to production deployments, critical workflows move through explicit gates, observable stages and infrastructure designed to remain under client control.</p>
    </header>
    <div className="execution-console__canvas">
      <div className="execution-console__controls" role="group" aria-label="Execution scenario">
        {scenarios.map((item, index) => <button type="button" className={index === scenarioIndex ? 'is-active' : ''} aria-pressed={index === scenarioIndex} key={item.name} onClick={() => setScenarioIndex(index)}><span>0{index + 1}</span>{item.name}</button>)}
      </div>
      <div className="execution-console__system">
        <div className="execution-console__rail"><ExecutionRail key={scenario.name} stages={scenario.stages} onStageChange={setActiveStage} /></div>
        <aside className="trace-inspector" aria-live="polite">
          <div className="trace-inspector__title"><span>TRACE</span><strong>ILLUSTRATIVE EXECUTION TRACE</strong></div>
          {scenario.inspector.map(([label, value], index) => <p className={index === Math.min(activeStage, scenario.inspector.length - 1) ? 'is-current' : ''} key={label}><span>{label}</span><b>{value}</b></p>)}
        </aside>
      </div>
      <footer className="execution-console__meta"><span>MODE / SIMULATED</span><span>CONTROLLED EXECUTION ENVIRONMENT</span><span>CLIENT-OWNED INFRASTRUCTURE</span></footer>
    </div>
  </section>
}
