import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/app.css'
import { App } from './App.jsx'
import { SITE_CONFIG } from './config/site.js'
import { initAnalytics } from './lib/analytics.js'
import { captureAttribution } from './lib/attribution.js'
import { toLocation } from './router/location.js'
import { matchRoute, preloadRoute } from './routes.js'

async function start() {
  const container = document.getElementById('root')
  const app = (
    <StrictMode>
      <App />
    </StrictMode>
  )

  // Load the current page's chunk first so hydration renders synchronously and
  // matches the prerendered HTML exactly (no loading shell on first paint).
  const route = matchRoute(toLocation(window.location.href).pathname)
  await preloadRoute(route)

  // Hydrate only HTML prerendered for this route. If a host served another page's
  // HTML (e.g. an SPA fallback), render fresh instead of hydrating a mismatch.
  if (container.dataset.route === route.name) {
    hydrateRoot(container, app)
  } else {
    container.textContent = ''
    createRoot(container).render(app)
  }

  window.__ssHydrated = true
  captureAttribution()
  initAnalytics(SITE_CONFIG.gtmId)
}

start()
