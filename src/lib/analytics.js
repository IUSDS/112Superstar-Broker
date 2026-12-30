/**
 * Analytics: custom events go to window.dataLayer and, when gtag is present,
 * to GA4 and Google Ads. Meta events go through trackMeta() when fbq is loaded.
 *
 * gtag and the Meta pixel are installed in index.html. The first page_view
 * comes from gtag('config'); later client-side navigations call trackPageView().
 * The first Meta PageView comes from the base pixel; later navigations call
 * trackMeta('PageView').
 */

const ADS_CALL = 'AW-18658235361/hZEeCO-tjdgdEOGn-MBF'
const ADS_LEAD = 'AW-18658235361/Z_qTCJyojdgdEOGn-MBF'

function sendGtagEvent(event, params = {}) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', event, params)
  }
}

export function pushEvent(event, params = {}) {
  window.dataLayer = window.dataLayer || []
  const payload = { event, page: window.location.pathname, ...params }
  window.dataLayer.push(payload)
  sendGtagEvent(event, { page: payload.page, ...params })
}

/** Raw push without the page field (used for the lead events, as in the handover). */
export function pushRaw(payload) {
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push(payload)
}

/** GA4 page_view for a client-side route change (config already counted first load). */
export function trackPageView() {
  sendGtagEvent('page_view', {
    page_title: document.title,
    page_location: window.location.href,
    page_path: `${window.location.pathname}${window.location.search}`,
  })
}

/** Meta standard event. No-ops until the pixel script has defined window.fbq. */
export function trackMeta(event, params) {
  if (typeof window.fbq === 'function') {
    if (params) window.fbq('track', event, params)
    else window.fbq('track', event)
  }
}

function sendAdsConversion(sendTo) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'conversion', { send_to: sendTo })
  }
}

function placementOf(link) {
  return link.closest('footer') ? 'footer' : link.closest('.nav') ? 'header' : 'body'
}

/**
 * Lead conversion after the API confirms a real send. Call once per successful
 * submit; the thank-you state replaces the form so a second fire cannot happen.
 */
export function trackLead(params = {}) {
  pushEvent('generate_lead', {
    form_name: 'superstar_inquiry',
    ...params,
  })
  sendAdsConversion(ADS_LEAD)
  trackMeta('Lead')
}

/**
 * Re-run CallRail number swap after client-side navigation. Numbers are in the
 * markup as plain text / tel: links; swap.js also watches DOM mutations, but
 * CallTrk.swap() covers React remounts if the observer misses a paint.
 */
export function swapCallRailNumbers() {
  if (window.CallTrk && typeof window.CallTrk.swap === 'function') {
    window.CallTrk.swap()
  }
}

export function initAnalytics(gtmId) {
  window.dataLayer = window.dataLayer || []

  // One delegated listener covers every call, email and download link, including
  // ones rendered later by client-side navigation.
  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a[href]')
    if (!link) return
    const href = link.getAttribute('href') || ''
    if (href.startsWith('tel:')) {
      // Every inquiry CTA dials the charter line, so this is the site's conversion event.
      const placement = placementOf(link)
      const cta = link.dataset.cta ?? 'inline-number'
      const link_text = link.textContent.trim()
      pushEvent('click_call', { placement, cta, link_text })
      pushEvent('click_to_call', { placement, cta, link_text })
      sendAdsConversion(ADS_CALL)
      trackMeta('Contact')
    } else if (href.startsWith('mailto:')) {
      pushEvent('email_click', { placement: placementOf(link), link_url: href })
      trackMeta('Contact')
    } else if (link.hasAttribute('download') || /\.pdf(?:$|[?#])/i.test(href)) {
      pushEvent('file_download', { filename: href, audience: 'broker' })
    }
  })

  if (gtmId) {
    const load = () => {
      pushRaw({ 'gtm.start': Date.now(), event: 'gtm.js' })
      const script = document.createElement('script')
      script.async = true
      script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`
      document.head.appendChild(script)
    }
    const whenIdle = () => (window.requestIdleCallback ? requestIdleCallback(load, { timeout: 4000 }) : setTimeout(load, 1500))
    if (document.readyState === 'complete') whenIdle()
    else window.addEventListener('load', whenIdle, { once: true })
  }
}
