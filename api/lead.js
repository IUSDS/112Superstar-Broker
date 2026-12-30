/**
 * Superstar charter inquiry. POST JSON to /api/lead.
 *
 * Sends with Resend when RESEND_API_KEY and LEAD_FROM_EMAIL are set.
 * Until those exist, returns 503 with a friendly "please call" message
 * (same pattern as kokomo.club) and never reports ok.
 */

const PHONE_DISPLAY = '941-202-5093'
const CALL_FALLBACK = `Please call ${PHONE_DISPLAY}.`
const RATE_WINDOW_MS = 10 * 60 * 1000
const RATE_MAX = 5
const MAX_BODY = 20_000
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^[\d\s+\-()]{7,30}$/

const hits = new Map()

function json(body, status) {
  return Response.json(body, { status, headers: { 'cache-control': 'no-store' } })
}

function hostOf(value) {
  if (!value) return ''
  try {
    return new URL(value).hostname.toLowerCase()
  } catch {
    return ''
  }
}

function allowedHost(host) {
  if (!host) return false
  if (host === 'superstar-yacht.com' || host === 'www.superstar-yacht.com') return true
  if (host === 'localhost' || host === '127.0.0.1') return true
  return host.endsWith('.vercel.app')
}

function isCrossSite(request) {
  const originHost = hostOf(request.headers.get('origin'))
  if (originHost) return !allowedHost(originHost)
  const refererHost = hostOf(request.headers.get('referer'))
  if (refererHost) return !allowedHost(refererHost)
  return true
}

function clientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  return request.headers.get('x-real-ip') || 'unknown'
}

function rateLimited(ip) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((at) => now - at < RATE_WINDOW_MS)
  if (recent.length >= RATE_MAX) {
    hits.set(ip, recent)
    return true
  }
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.clear()
  return false
}

function asString(value) {
  return typeof value === 'string' ? value.trim() : value == null ? '' : String(value).trim()
}

function stripBreaks(value) {
  return asString(value).replace(/[\r\n]+/g, ' ')
}

function validate(payload) {
  const errors = {}
  const name = asString(payload.name)
  const email = asString(payload.email)
  const phone = asString(payload.phone)
  const dates = asString(payload.dates)
  const message = asString(payload.message)
  const guestsRaw = payload.guests
  const guests = typeof guestsRaw === 'number' ? guestsRaw : Number.parseInt(String(guestsRaw ?? ''), 10)

  if (name.length < 1 || name.length > 100) errors.name = 'Enter your name (1–100 characters).'
  if (!EMAIL_RE.test(email)) errors.email = 'Enter a valid email address.'
  if (!PHONE_RE.test(phone)) errors.phone = 'Enter a phone number.'
  if (!Number.isInteger(guests) || guests < 1 || guests > 12) errors.guests = 'Enter a guest count from 1 to 12.'
  if (dates.length > 200) errors.dates = 'Dates must be 200 characters or fewer.'
  if (message.length > 4000) errors.message = 'Message must be 4000 characters or fewer.'

  if (Object.keys(errors).length) return { ok: false, errors }

  return {
    ok: true,
    value: {
      name,
      email,
      phone,
      dates,
      guests,
      message,
      utm_source: asString(payload.utm_source).slice(0, 200),
      utm_medium: asString(payload.utm_medium).slice(0, 200),
      utm_campaign: asString(payload.utm_campaign).slice(0, 200),
      utm_content: asString(payload.utm_content).slice(0, 200),
      utm_term: asString(payload.utm_term).slice(0, 200),
      gclid: asString(payload.gclid).slice(0, 200),
      fbclid: asString(payload.fbclid).slice(0, 200),
      landing_page: asString(payload.landing_page).slice(0, 500),
      referrer: asString(payload.referrer).slice(0, 500),
      page: asString(payload.page).slice(0, 200),
    },
  }
}

function emailText(lead) {
  return [
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    `Phone: ${lead.phone}`,
    `Dates: ${lead.dates || '-'}`,
    `Guests: ${lead.guests}`,
    `Message: ${lead.message || '-'}`,
    '',
    `UTM source: ${lead.utm_source || '-'}`,
    `UTM medium: ${lead.utm_medium || '-'}`,
    `UTM campaign: ${lead.utm_campaign || '-'}`,
    `UTM content: ${lead.utm_content || '-'}`,
    `UTM term: ${lead.utm_term || '-'}`,
    `gclid: ${lead.gclid || '-'}`,
    `fbclid: ${lead.fbclid || '-'}`,
    `Landing page: ${lead.landing_page || '-'}`,
    `Referrer: ${lead.referrer || '-'}`,
    `Form page: ${lead.page || '-'}`,
  ].join('\n')
}

async function sendLead(lead) {
  const key = process.env.RESEND_API_KEY
  const from = process.env.LEAD_FROM_EMAIL
  const to = process.env.LEAD_TO_EMAIL || 'brian@kokomoyachts.com'
  if (!key || !from) {
    console.error('lead email skipped: RESEND_API_KEY or LEAD_FROM_EMAIL is not set')
    return { status: 'skipped' }
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      from,
      to: to.split(',').map((item) => item.trim()).filter(Boolean),
      reply_to: lead.email,
      subject: `Superstar inquiry: ${stripBreaks(lead.name)}`,
      text: emailText(lead),
    }),
  })
  if (!response.ok) return { status: 'failed', code: response.status }
  return { status: 'sent' }
}

export default {
  async fetch(request) {
    if (request.method !== 'POST') return json({ ok: false, error: 'method', message: 'Method Not Allowed' }, 405)
    if (isCrossSite(request)) return json({ ok: false, error: 'forbidden', message: 'Forbidden' }, 403)

    const declared = Number(request.headers.get('content-length') ?? '0')
    if (Number.isFinite(declared) && declared > MAX_BODY) return json({ ok: false, error: 'too_large' }, 413)

    const type = request.headers.get('content-type') ?? ''
    if (!type.toLowerCase().includes('application/json')) {
      return json({ ok: false, error: 'unsupported_media_type' }, 415)
    }

    let text
    try {
      text = await request.text()
    } catch {
      return json({ ok: false, error: 'invalid', message: 'Could not read the form.' }, 400)
    }
    if (text.length > MAX_BODY) return json({ ok: false, error: 'too_large' }, 413)

    let payload
    try {
      payload = JSON.parse(text)
    } catch {
      return json({ ok: false, error: 'invalid', message: 'Could not read the form.' }, 400)
    }
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      return json({ ok: false, error: 'invalid', message: 'Could not read the form.' }, 400)
    }

    if (rateLimited(clientIp(request))) {
      return json({ ok: false, error: 'rate_limited', message: CALL_FALLBACK }, 429)
    }

    // Honeypot: a hidden field people never see. If it is filled, drop the note silently.
    if (typeof payload.website === 'string' && payload.website.trim() !== '') {
      return json({ ok: true, sent: false }, 200)
    }

    const parsed = validate(payload)
    if (!parsed.ok) return json({ ok: false, error: 'invalid', errors: parsed.errors }, 400)

    let delivery
    try {
      delivery = await sendLead(parsed.value)
    } catch (error) {
      console.error('lead email failed', error)
      return json({ ok: false, error: 'send_failed', message: CALL_FALLBACK }, 502)
    }

    if (delivery.status === 'skipped') {
      return json({ ok: false, error: 'unavailable', message: CALL_FALLBACK }, 503)
    }
    if (delivery.status === 'failed') {
      console.error('lead email failed', delivery.code)
      return json({ ok: false, error: 'send_failed', message: CALL_FALLBACK }, 502)
    }

    return json({ ok: true, sent: true }, 200)
  },
}
