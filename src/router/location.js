const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')

/** Normalises an href into { pathname, search, hash } relative to the app base. */
export function toLocation(href) {
  const url = new URL(href, 'http://localhost')
  let pathname = url.pathname
  if (BASE && pathname.startsWith(BASE)) pathname = pathname.slice(BASE.length)
  pathname = pathname.replace(/\/index\.html$/, '/').replace(/(.)\/+$/, '$1') || '/'
  return { pathname, search: url.search, hash: url.hash }
}

/** Prefixes app-absolute paths with the deploy base (no-op at the domain root). */
export function withBase(to) {
  return to.startsWith('/') ? `${BASE}${to}` : to
}
