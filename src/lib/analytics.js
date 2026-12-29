/**
 * Analytics: custom events go to window.dataLayer (GTM, once SITE_CONFIG.gtmId
 * is set) and, when gtag is present, to GA4 as well. GTM is loaded after the
 * page is idle so it never competes with the first render.
 *
 * gtag itself is installed in index.html. The first page_view comes from
 * gtag('config'); later client-side navigations call trackPageView().
 */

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

  // One delegated listener covers every call and download link, including ones
  // rendered later by client-side navigation.
  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a[href]')
    if (!link) return
    const href = link.getAttribute('href')
    if (href.startsWith('tel:')) {
      // Every inquiry CTA dials the charter line, so this is the site's conversion event.
      const placement = link.closest('footer') ? 'footer' : link.closest('.nav') ? 'header' : 'body'
      pushEvent('click_call', {
        placement,
        cta: link.dataset.cta ?? 'inline-number',
        link_text: link.textContent.trim(),
      })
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
