/**
 * First-touch campaign attribution for the inquiry form. Captured once per
 * browser session so UTMs survive client-side navigation. Safe to call only
 * in the browser (never during prerender).
 */
const STORAGE_KEY = 'ss_attribution'
const PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid']

const empty = () => ({
  utm_source: '',
  utm_medium: '',
  utm_campaign: '',
  utm_content: '',
  utm_term: '',
  gclid: '',
  fbclid: '',
  landing_page: '',
  referrer: '',
})

export function captureAttribution() {
  try {
    if (sessionStorage.getItem(STORAGE_KEY)) return
    const params = new URLSearchParams(window.location.search)
    const data = empty()
    for (const key of PARAMS) data[key] = params.get(key) || ''
    data.landing_page = `${window.location.pathname}${window.location.search}`
    data.referrer = document.referrer || ''
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    // Private mode or blocked storage: the form still submits without attribution.
  }
}

export function readAttribution() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return empty()
    return { ...empty(), ...JSON.parse(raw) }
  } catch {
    return empty()
  }
}
