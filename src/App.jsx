import { Suspense, useEffect, useRef } from 'react'
import { Footer } from './components/layout/Footer.jsx'
import { Header } from './components/layout/Header.jsx'
import { PageShell } from './components/shell/PageShell.jsx'
import { ChromeContext } from './components/ui/chrome.js'
import { ContactProvider } from './features/contact/ContactProvider.jsx'
import { StickyCallCta } from './features/contact/StickyCallCta.jsx'
import { pushEvent, swapCallRailNumbers, trackMeta, trackPageView } from './lib/analytics.js'
import { useLocation } from './router/context.js'
import { Router, ScrollToLocation } from './router/Router.jsx'
import { matchRoute, PAGES } from './routes.js'
import { applyHead, buildHead } from './seo/head.js'

export function App({ url }) {
  return (
    <Router url={url}>
      <Site />
    </Router>
  )
}

function Site() {
  const { pathname } = useLocation()
  const route = matchRoute(pathname)
  const Page = PAGES[route.name]
  const firstRender = useRef(true)

  // Keep <head>, <body data-page> and analytics in step with the route.
  useEffect(() => {
    document.body.dataset.page = route.dataPage
    applyHead(buildHead(route), { isNavigation: !firstRender.current })
    // gtag('config') already sent page_view for the first load.
    if (firstRender.current) firstRender.current = false
    else {
      trackPageView()
      // Base pixel already sent PageView on first load.
      trackMeta('PageView')
    }
    pushEvent('view_broker_resource', { asset_name: document.title })
    // Header/footer numbers remount with the route; page body may still be loading.
    const frame = requestAnimationFrame(() => swapCallRailNumbers())
    return () => cancelAnimationFrame(frame)
  }, [route])

  return (
    <ChromeContext value={route.chrome}>
      {/* Keyed by route: header menu state and the sticky CTA reset on navigation. */}
      <ContactProvider key={route.name}>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header route={route} />
        <main id="main">
          <Suspense fallback={<PageShell variant={route.shell} />}>
            <Page />
            <ScrollToLocation />
          </Suspense>
        </main>
        {route.chrome === 'broker' && <StickyCallCta />}
        <Footer />
      </ContactProvider>
    </ChromeContext>
  )
}
