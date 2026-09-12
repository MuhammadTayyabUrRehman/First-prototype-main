export const contact = { email: 'info@neptabolt.com', phone: '+92 320 9748198', telephone: '+923209748198' }
export function emailDraft(subject: string, fields: Array<[string, string]>, note = '') {
  const body = fields.map(([label, value]) => `${label}: ${value.trim() || 'Not specified'}`).join('\n') + (note ? `\n\n${note}` : '')
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
export function validateForm(form: HTMLFormElement, required: string[], optionalUrl?: string) {
  const data = new FormData(form)
  const value = (name: string) => String(data.get(name) || '').trim()
  const errors: Record<string, string> = {}
  for (const name of required) if (!value(name)) errors[name] = 'Please complete this field.'
  const email = form.elements.namedItem('email') as HTMLInputElement
  if (value('email') && !email.validity.valid) errors.email = 'Enter a valid email address.'
  if (optionalUrl && value(optionalUrl)) {
    try { const url = new URL(value(optionalUrl)); if (!['https:', 'http:'].includes(url.protocol)) throw new Error() }
    catch { errors[optionalUrl] = 'Enter a complete http:// or https:// URL.' }
  }
  if (Object.keys(errors).length) (form.elements.namedItem(Object.keys(errors)[0]) as HTMLElement)?.focus()
  return { value, errors }
}
