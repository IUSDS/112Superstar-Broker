import { useState } from 'react'
import { SITE_CONFIG } from '../../config/site.js'
import { useScrolledPast } from '../../hooks/useMediaState.js'
import { cn } from '../../lib/cn.js'
import { Link } from '../../router/Link.jsx'
import { NAV_LINKS } from '../../routes.js'
import { CallLink } from '../ui/CallLink.jsx'

const CALL_LABEL = `Call ${SITE_CONFIG.phoneDisplay}`

/**
 * Site header. Broker pages: transparent over the hero, turning solid navy once
 * scrolled past 40px. Legal pages: always solid. ≤760px collapses into a menu.
 * The charter line is shown on every page (button on desktop, menu link below 1100px).
 */
export function Header({ route }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const legal = route.chrome === 'legal'
  const scrolled = useScrolledPast(40)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={cn('nav', (legal || scrolled) && 'scrolled')}>
      <Link className="brand" to="/" onClick={closeMenu}>
        M/Y SUPERSTAR<small>112-FOOT WESTPORT</small>
      </Link>
      <nav className={cn('navlinks', menuOpen && 'open')} aria-label="Main navigation">
        {NAV_LINKS.map(({ to, label }) => (
          <Link key={to} to={to} aria-current={route.path === to ? 'page' : undefined} onClick={closeMenu}>
            {label}
          </Link>
        ))}
        <CallLink className="nav-inquire" label={CALL_LABEL} icon={false} cta="header-menu" />
      </nav>
      <div className="navright">{!legal && <CallLink label={CALL_LABEL} cta="header" />}</div>
      <button
        className="menu-button"
        type="button"
        aria-expanded={menuOpen}
        aria-label="Toggle navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? 'Close' : 'Menu'}
      </button>
    </header>
  )
}
