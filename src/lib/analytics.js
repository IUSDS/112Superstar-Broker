/**
 * Analytics (handover §22): events are pushed to window.dataLayer; Google Tag
 * Manager maps them to GA4 once SITE_CONFIG.gtmId is set. GTM is loaded after the
 * page is idle so it never competes with the first render.
 */
export function pushEvent(event, params = {}) {
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event, page: window.location.pathname, ...params })
}

/** Raw push without the page field (used for the lead events, as in the handover). */
export function pushRaw(payload) {
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push(payload)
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
