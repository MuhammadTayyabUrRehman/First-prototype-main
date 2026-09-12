import { useEffect, useRef, useState, type FormEvent } from 'react'
import { careersCopy, openRoles } from '../data/careers'
import { contact, emailDraft, validateForm } from '../lib/contact'

export default function CareersSection() {
  const [application, setApplication] = useState<string | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [draft, setDraft] = useState('')
  const formHeading = useRef<HTMLHeadingElement>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const selectedRole = openRoles.find(role => role.id === application)
  useEffect(() => { if (application) formHeading.current?.focus() }, [application])
  const begin = (id: string, button: HTMLButtonElement) => { trigger.current = button; setErrors({}); setDraft(''); setApplication(id) }
  const close = () => { setApplication(null); trigger.current?.focus() }
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const { value, errors: next } = validateForm(event.currentTarget, ['name', 'email', 'introduction'], 'url')
    setErrors(next)
    if (Object.keys(next).length) { setDraft(''); return }
    if (application !== 'internship' && !selectedRole) return
    const label = selectedRole ? selectedRole.title : 'Internship'
    const link = emailDraft(`${label} application — ${value('name')}`, [
      ['Full name', value('name')], ['Email', value('email')], ['Phone', value('phone')],
      ['Application type', selectedRole?.type || 'INTERNSHIP'], ['Role', selectedRole?.title || 'Internship'],
      ['Portfolio / GitHub / LinkedIn', value('url')], ['Short introduction', value('introduction')],
    ], 'CV / RESUME: Attach your document to this email before sending.')
    setDraft(link)
    window.location.assign(link)
  }
  return <section id="careers" className="careers editorial-section" data-nav-tone="obsidian" aria-labelledby="careers-title">
    <header className="editorial-header"><p className="phase-meta phase-meta--dark">CAREERS / ENGINEERING &amp; DESIGN</p><h2 id="careers-title">{careersCopy.heading[0]}<br />{careersCopy.heading[1]}</h2><p>{careersCopy.intro}</p></header>
    <div className="careers__paths">
      <article><span className="phase-meta">01 / EARLY CAREER</span><h3>INTERNSHIPS</h3><p>{careersCopy.internship}</p><button className="career-apply secondary-action" type="button" aria-expanded={application === 'internship'} aria-controls="career-application" onClick={event => begin('internship', event.currentTarget)}>APPLY FOR INTERNSHIP <span aria-hidden="true">↗</span></button><noscript><a href={emailDraft('Internship application', [], 'Include your full name, email, a short introduction and attach your CV or resume.')}>APPLY BY EMAIL ↗</a></noscript></article>
      <article><span className="phase-meta">02 / OPEN ROLES</span><h3>WORK WITH US.</h3><p>{careersCopy.roles}</p>{openRoles.length ? openRoles.map(role => <div className="career-opening" key={role.id}><h4>{role.title}</h4><p>{role.description}</p>{role.requirements && <ul>{role.requirements.map(item => <li key={item}>{item}</li>)}</ul>}<button className="career-apply secondary-action" type="button" aria-expanded={application === role.id} aria-controls="career-application" onClick={event => begin(role.id, event.currentTarget)}>APPLY ↗</button><noscript><a href={emailDraft(`Application — ${role.title}`, [], 'Attach your CV and include your contact details and introduction.')}>APPLY BY EMAIL ↗</a></noscript></div>) : <p className="careers__empty">NO OPEN ROLES AT PRESENT.</p>}</article>
    </div>
    <div id="career-application" className="career-application" hidden={!application} onKeyDown={event => { if (event.key === 'Escape') close() }}>
      <div className="career-application__header"><h3 ref={formHeading} tabIndex={-1}>{selectedRole ? selectedRole.title : 'INTERNSHIP APPLICATION'}</h3><button type="button" onClick={close} aria-label="Close application">CLOSE ×</button></div>
      <form className="project-form career-form" onSubmit={submit} noValidate>
        <p className="form-note">Required fields are marked *. Your application opens in your email app. Attach your CV or resume there before sending.</p>
        {[['name', 'Full name', 'text', 'name'], ['email', 'Email', 'email', 'email'], ['phone', 'Phone (optional)', 'tel', 'tel'], ['url', 'Portfolio / GitHub / LinkedIn (optional)', 'url', 'url']].map(([name, label, type, autoComplete]) => <div className="form-field" key={name}><label htmlFor={`career-${name}`}>{label}{['name', 'email'].includes(name) ? ' *' : ''}</label><input id={`career-${name}`} name={name} type={type} autoComplete={autoComplete} maxLength={name === 'url' ? 500 : 254} required={['name', 'email'].includes(name)} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `career-error-${name}` : undefined} />{errors[name] && <span className="form-error" id={`career-error-${name}`}>{errors[name]}</span>}</div>)}
        <div className="form-field"><label htmlFor="career-type">Application type</label><input id="career-type" value={selectedRole?.type.replaceAll('_', ' ') || 'INTERNSHIP'} readOnly /></div>
        {selectedRole && <div className="form-field"><label htmlFor="career-role">Role</label><input id="career-role" value={selectedRole.title} readOnly /></div>}
        <div className="form-field form-field--brief"><label htmlFor="career-introduction">Short introduction *</label><textarea id="career-introduction" name="introduction" required maxLength={2000} rows={5} aria-invalid={!!errors.introduction} aria-describedby={errors.introduction ? 'career-error-introduction' : undefined} />{errors.introduction && <span className="form-error" id="career-error-introduction">{errors.introduction}</span>}</div>
        <p className="form-note">CV / RESUME — attach it to the prepared email. No files are uploaded from this page.</p>
        <div className="form-submit"><button className="primary-action" type="submit">PREPARE APPLICATION ↗</button><div role="status">{Object.keys(errors).length > 0 && <p>Please check the highlighted fields.</p>}{draft && <p>APPLICATION PREPARED — NOT SENT. Review the email, attach your CV, then send. <a href={draft}>Open the prepared application again</a>.</p>}</div></div>
      </form>
      <a className="careers__contact" href={`mailto:${contact.email}`}>{contact.email}</a>
    </div>
  </section>
}
