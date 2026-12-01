import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './App.jsx'
import { matchRoute, NOT_FOUND, preloadRoute, ROUTES } from './routes.js'
import { buildHead } from './seo/head.js'
import { renderHeadTags } from './seo/renderHead.js'
import { ALT_PREFIX, SEO, SITE_CONFIG } from './config/site.js'

/** Build-time renderer used by scripts/prerender.mjs to write static HTML per route. */
export { ROUTES, NOT_FOUND, SEO, SITE_CONFIG, ALT_PREFIX }

export async function render(url) {
  const route = matchRoute(new URL(url, 'http://localhost').pathname)
  await preloadRoute(route)
  const html = renderToString(
    <StrictMode>
      <App url={url} />
    </StrictMode>,
  )
  const headData = buildHead(route)
  return { html, head: renderHeadTags(headData), headData, route }
}
