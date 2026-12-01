import { preloadPath } from '../routes.js'
import { useNavigate } from './context.js'
import { toLocation, withBase } from './location.js'

/**
 * Internal link: renders a real <a href> (crawlable, works without JS) and
 * navigates client-side on click. Pages are prefetched on hover, focus or touch,
 * so navigation is usually instant.
 */
export function Link({ to, onClick, children, ...props }) {
  const navigate = useNavigate()
  const href = withBase(to)

  const handleClick = (event) => {
    onClick?.(event)
    if (event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.altKey || event.ctrlKey || event.shiftKey || props.target) return
    const url = new URL(href, window.location.href)
    if (url.origin !== window.location.origin) return
    const samePage = url.pathname === window.location.pathname && url.search === window.location.search
    if (samePage && url.hash) return // native in-page anchor (smooth scroll via CSS)
    event.preventDefault()
    navigate(to)
  }

  const prefetch = () => preloadPath(toLocation(href).pathname)

  return (
    <a {...props} href={href} onClick={handleClick} onMouseEnter={prefetch} onFocus={prefetch} onTouchStart={prefetch}>
      {children}
    </a>
  )
}
