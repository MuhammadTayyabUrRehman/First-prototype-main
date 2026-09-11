import { useRef, useState, type FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'

const types = ['AI / RAG / Agents', 'Automation', 'SaaS Product', 'Web Application', 'Android / Mobile Application', 'Internal Operations Platform', 'Backend / API / Integration', 'DevOps / Infrastructure', 'Existing Product Review', 'Other']
const fields = [
  { name: 'name', label: 'Name', autoComplete: 'name', required: true },
  { name: 'email', label: 'Work email', autoComplete: 'email', required: true },
  { name: 'company', label: 'Company / organization', autoComplete: 'organization', required: true },
  { name: 'budget', label: 'Budget range', required: false },
  { name: 'timeline', label: 'Target timeline', required: false },
]
export default function FinalCtaSection() {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [handoff, setHandoff] = useState('')
  const formRef = useRef<HTMLFormElement>(null)
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const value = (name: string) => String(data.get(name) || '').trim()
    const next: Record<string, string> = {}
    for (const name of ['name', 'email', 'company', 'type', 'brief']) if (!value(name)) next[name] = 'Please complete this field.'
    if (value('email') && !(form.elements.namedItem('email') as HTMLInputElement).validity.valid) next.email = 'Enter a valid email address.'
    setErrors(next)
    if (Object.keys(next).length) {
      setHandoff('')
      ;(form.elements.namedItem(Object.keys(next)[0]) as HTMLElement)?.focus()
      return
    }
    const body = [`Name: ${value('name')}`, `Work email: ${value('email')}`, `Company: ${value('company')}`, `Project type: ${value('type')}`, `Budget: ${value('budget') || 'Not specified'}`, `Timeline: ${value('timeline') || 'Not specified'}`, '', 'What needs to work?', value('brief')].join('\n')
    const link = `mailto:info@neptabolt.com?subject=${encodeURIComponent('Project brief — ' + value('company'))}&body=${encodeURIComponent(body)}`
    setHandoff(link)
    // This prepares an email; it is not a server submission or a receipt.
    window.location.href = link
  }
  const error = (name: string) => errors[name] && <span id={`error-${name}`} className="form-error">{errors[name]}</span>
  const renderField = (field: (typeof fields)[number]) => <div className={`form-field form-field--${field.name}`} key={field.name}><label htmlFor={`brief-${field.name}`}>{field.label}{field.required ? ' *' : ' (optional)'}</label><input id={`brief-${field.name}`} name={field.name} type={field.name === 'email' ? 'email' : 'text'} autoComplete={field.autoComplete} required={field.required} maxLength={field.name === 'email' ? 254 : 160} aria-invalid={!!errors[field.name]} aria-describedby={errors[field.name] ? `error-${field.name}` : undefined} />{error(field.name)}</div>
  return <section id="start" className="final-cta" data-nav-tone="obsidian" aria-labelledby="start-title">
    <div className="final-cta__grain" aria-hidden="true" /><p className="final-cta__wordmark" aria-hidden="true">NEPTABOLT</p>
    <div className="final-cta__content">
      <p className="phase-meta phase-meta--dark"><span>09</span> / CONTACT</p><h2 id="start-title">BRING THE<br /><span>HARD PART.</span></h2>
      <p className="contact-intro">The workflow that does not fit off-the-shelf software. The AI capability that still needs production rules. The product that has to survive real users, real infrastructure, and eventual handover.</p>
      <h3 className="contact-statement">TELL US WHAT HAS TO WORK.</h3>
      <form ref={formRef} className="project-form" onSubmit={submit} noValidate>
        <p className="form-note">Required fields are marked *. Your brief opens in your email app; nothing is sent until you send the email.</p>
        {fields.filter(field => field.required).map(renderField)}
        <div className="form-field form-field--type"><label htmlFor="brief-type">Project type *</label><select id="brief-type" name="type" required defaultValue="" aria-invalid={!!errors.type} aria-describedby={errors.type ? 'error-type' : undefined}><option value="" disabled>Select a project type</option>{types.map(type => <option key={type}>{type}</option>)}</select>{error('type')}</div>
        <div className="form-field form-field--brief"><label htmlFor="brief-description">What needs to work? *</label><textarea id="brief-description" name="brief" rows={5} required maxLength={3000} aria-invalid={!!errors.brief} aria-describedby={errors.brief ? 'error-brief' : undefined} />{error('brief')}</div>
        {fields.filter(field => !field.required).map(renderField)}
        <div className="form-submit"><button className="primary-action" type="submit">START THE CONVERSATION <ArrowUpRight size={16} aria-hidden="true" /></button><div role="status">{Object.keys(errors).length > 0 && <p>Please check the highlighted fields.</p>}{handoff && <p>BRIEF PREPARED — NOT SENT.<br />Send it from your email app. If nothing opened, <a href={handoff}>open the prepared email again</a> or contact us below.</p>}</div></div>
      </form>
      <div className="direct-contact"><a href="mailto:info@neptabolt.com">info@neptabolt.com</a><a href="tel:+923209748198">+92 320 9748198</a></div>
    </div>
  </section>
}
