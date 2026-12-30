import { useId, useRef, useState } from 'react'
import { TEL_HREF } from '../../components/ui/CallLink.jsx'
import { SITE_CONFIG } from '../../config/site.js'
import { trackLead } from '../../lib/analytics.js'
import { captureAttribution, readAttribution } from '../../lib/attribution.js'

const EMPTY = {
  name: '',
  email: '',
  phone: '',
  dates: '',
  guests: '',
  message: '',
  website: '',
}

const ATTR_FIELDS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'gclid',
  'fbclid',
  'landing_page',
  'referrer',
]

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^[\d\s+\-()]{7,30}$/
const FAIL_PREFIX = "We couldn't send your inquiry. Please call "
const CALL_FALLBACK = `Please call ${SITE_CONFIG.phoneDisplay}.`

function validate(values) {
  const errors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const phone = values.phone.trim()
  const guests = Number.parseInt(values.guests, 10)
  if (!name || name.length > 100) errors.name = 'Enter your name.'
  if (!EMAIL_RE.test(email)) errors.email = 'Enter a valid email address.'
  if (!PHONE_RE.test(phone)) errors.phone = 'Enter a phone number.'
  if (!Number.isInteger(guests) || guests < 1 || guests > 12) errors.guests = 'Enter a guest count from 1 to 12.'
  if (values.dates.trim().length > 200) errors.dates = 'Dates must be 200 characters or fewer.'
  if (values.message.trim().length > 4000) errors.message = 'Message must be 4000 characters or fewer.'
  return errors
}

function CallOrEmail({ message }) {
  if (message === CALL_FALLBACK || message?.startsWith('Please call ')) {
    return (
      <p className="form-error" role="alert">
        Please call <a href={TEL_HREF}>{SITE_CONFIG.phoneDisplay}</a>.
      </p>
    )
  }
  return (
    <p className="form-error" role="alert">
      {FAIL_PREFIX}
      <a href={TEL_HREF}>{SITE_CONFIG.phoneDisplay}</a> or email{' '}
      <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>.
    </p>
  )
}

export function InquiryForm() {
  const formId = useId()
  const formRef = useRef(null)
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [failMessage, setFailMessage] = useState(null)

  const fillAttribution = () => {
    captureAttribution()
    const stored = readAttribution()
    const form = formRef.current
    if (!form) return stored
    for (const name of ATTR_FIELDS) {
      const input = form.elements.namedItem(name)
      if (input && 'value' in input) input.value = stored[name] || ''
    }
    return stored
  }

  const fieldId = (name) => `${formId}-${name}`
  const errorId = (name) => `${formId}-${name}-error`

  const onChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    setFailMessage(null)
    if (Object.keys(nextErrors).length) {
      const first = Object.keys(nextErrors)[0]
      document.getElementById(fieldId(first))?.focus()
      return
    }

    setStatus('sending')
    const stored = fillAttribution()
    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      dates: values.dates.trim(),
      guests: Number.parseInt(values.guests, 10),
      message: values.message.trim(),
      website: values.website,
      page: window.location.pathname,
      ...stored,
    }

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const body = await response.json().catch(() => ({}))
      if (response.ok && body.ok && body.sent) {
        setStatus('sent')
        trackLead({
          form_name: 'superstar_inquiry',
          page: window.location.pathname,
          utm_source: stored.utm_source,
          utm_medium: stored.utm_medium,
          utm_campaign: stored.utm_campaign,
          utm_content: stored.utm_content,
          utm_term: stored.utm_term,
        })
        return
      }
      if (response.ok && body.ok) {
        // Honeypot: look successful, send nothing, fire no conversion.
        setStatus('sent')
        return
      }
      setStatus('idle')
      setFailMessage(typeof body.message === 'string' && body.message ? body.message : '')
    } catch {
      setStatus('idle')
      setFailMessage('')
    }
  }

  if (status === 'sent') {
    return (
      <div className="broker-form self-start">
        <h3>Request availability</h3>
        <p className="form-thanks" role="status">
          Thank you. Brian Crotty personally answers every charter inquiry within 24 hours.
        </p>
        <p className="form-note">
          Prefer to talk? Call{' '}
          <a href={TEL_HREF} data-cta="inquiry-thanks">
            {SITE_CONFIG.phoneDisplay}
          </a>{' '}
          or email <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>.
        </p>
      </div>
    )
  }

  return (
    <form
      className="broker-form self-start"
      ref={(node) => {
        formRef.current = node
        if (node) fillAttribution()
      }}
      onSubmit={onSubmit}
      noValidate
    >
      <h3>Request availability</h3>
      <div className="form-grid">
        <label htmlFor={fieldId('name')}>
          Name
          <input
            id={fieldId('name')}
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            value={values.name}
            onChange={onChange}
            aria-invalid={errors.name ? 'true' : undefined}
            aria-describedby={errors.name ? errorId('name') : undefined}
          />
          {errors.name && (
            <span className="field-error" id={errorId('name')}>
              {errors.name}
            </span>
          )}
        </label>
        <label htmlFor={fieldId('email')}>
          Email
          <input
            id={fieldId('email')}
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={onChange}
            aria-invalid={errors.email ? 'true' : undefined}
            aria-describedby={errors.email ? errorId('email') : undefined}
          />
          {errors.email && (
            <span className="field-error" id={errorId('email')}>
              {errors.email}
            </span>
          )}
        </label>
        <label htmlFor={fieldId('phone')}>
          Phone
          <input
            id={fieldId('phone')}
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={values.phone}
            onChange={onChange}
            aria-invalid={errors.phone ? 'true' : undefined}
            aria-describedby={errors.phone ? errorId('phone') : undefined}
          />
          {errors.phone && (
            <span className="field-error" id={errorId('phone')}>
              {errors.phone}
            </span>
          )}
        </label>
        <label htmlFor={fieldId('guests')}>
          Guests
          <input
            id={fieldId('guests')}
            name="guests"
            type="number"
            inputMode="numeric"
            min={1}
            max={12}
            required
            value={values.guests}
            onChange={onChange}
            aria-invalid={errors.guests ? 'true' : undefined}
            aria-describedby={errors.guests ? errorId('guests') : undefined}
          />
          {errors.guests && (
            <span className="field-error" id={errorId('guests')}>
              {errors.guests}
            </span>
          )}
        </label>
        <label className="full" htmlFor={fieldId('dates')}>
          Dates <span className="optional">(optional)</span>
          <input
            id={fieldId('dates')}
            name="dates"
            type="text"
            placeholder="Mar 12–19, 2027"
            maxLength={200}
            value={values.dates}
            onChange={onChange}
            aria-invalid={errors.dates ? 'true' : undefined}
            aria-describedby={errors.dates ? errorId('dates') : undefined}
          />
          {errors.dates && (
            <span className="field-error" id={errorId('dates')}>
              {errors.dates}
            </span>
          )}
        </label>
        <label className="full" htmlFor={fieldId('message')}>
          Message <span className="optional">(optional)</span>
          <textarea
            id={fieldId('message')}
            name="message"
            rows={4}
            maxLength={4000}
            value={values.message}
            onChange={onChange}
            aria-invalid={errors.message ? 'true' : undefined}
            aria-describedby={errors.message ? errorId('message') : undefined}
          />
          {errors.message && (
            <span className="field-error" id={errorId('message')}>
              {errors.message}
            </span>
          )}
        </label>
      </div>
      {ATTR_FIELDS.map((name) => (
        <input key={name} type="hidden" name={name} defaultValue="" />
      ))}
      <div className="hp" aria-hidden="true">
        <label htmlFor={fieldId('website')}>
          Website
          <input
            id={fieldId('website')}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={onChange}
          />
        </label>
      </div>
      {failMessage !== null ? <CallOrEmail message={failMessage} /> : null}
      <div className="form-actions">
        <button className="button" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Request availability'}
        </button>
      </div>
      <p className="form-note">
        Or call{' '}
        <a href={TEL_HREF} data-cta="inquiry-form">
          {SITE_CONFIG.phoneDisplay}
        </a>{' '}
        · <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
      </p>
    </form>
  )
}
