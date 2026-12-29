import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { swapCallRailNumbers } from '../lib/analytics.js'
import { RouterContext, useLocation } from './context.js'
import { toLocation, withBase } from './location.js'

/**
 * Minimal client router for a small set of static pages (~2 KB instead of a
 * routing library). Uses the History API, keeps clean URLs (/yacht, /gallery…),
 * restores scroll on back/forward and supports cross-page #hash targets.
 */
const savedScroll = new Map()
let keySeed = 0
const newKey = () => `${Date.now().toString(36)}${(keySeed++).toString(36)}`

export function Router({ url, children }) {
  const [location, setLocation] = useState(() => ({
    ...toLocation(url ?? window.location.href),
    key: (typeof window !== 'undefined' && window.history.state?.key) || 'initial',
    action: 'load',
  }))
  const current = useRef(location)

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    if (!window.history.state?.key) window.history.replaceState({ key: current.current.key }, '')
    const onPop = () => {
      const prev = current.current
      const next = toLocation(window.location.href)
      savedScroll.set(prev.key, window.scrollY)
      // Entries created by native #anchor clicks carry no state: treat them as
      // in-page moves rather than page changes.
      const samePage = next.pathname === prev.pathname && next.search === prev.search
      const key = window.history.state?.key ?? `${next.pathname}${next.search}${next.hash}`
      current.current = { ...next, key, action: samePage ? 'hash' : 'pop' }
      setLocation(current.current)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = useCallback((to, { replace = false } = {}) => {
    const url = new URL(withBase(to), window.location.href)
    savedScroll.set(current.current.key, window.scrollY)
    const key = newKey()
    window.history[replace ? 'replaceState' : 'pushState']({ key }, '', url.pathname + url.search + url.hash)
    // Jump to the top now so a loading shell (if any) appears in view.
    if (!url.hash) window.scrollTo({ top: 0, behavior: 'instant' })
    current.current = { ...toLocation(url.href), key, action: 'push' }
    setLocation(current.current)
  }, [])

  const value = useMemo(() => ({ location, navigate }), [location, navigate])
  return <RouterContext value={value}>{children}</RouterContext>
}

/**
 * Applies scroll position once the new page has rendered. Render it inside the
 * page's Suspense boundary so it commits together with the page content.
 */
export function ScrollToLocation() {
  const location = useLocation()
  useLayoutEffect(() => {
    if (location.action === 'load') return // the browser handles the first load
    // Page content has committed after client navigation; re-swap visible numbers.
    swapCallRailNumbers()
    if (location.action === 'hash') {
      const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)))
      target?.scrollIntoView()
      return
    }
    if (location.action === 'pop') {
      window.scrollTo({ top: savedScroll.get(location.key) ?? 0, behavior: 'instant' })
      return
    }
    if (!location.hash) return // already scrolled to top in navigate()
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)))
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location])
  return null
}
