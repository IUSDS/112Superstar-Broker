import { SITE_CONFIG } from '../../config/site.js'
import { Link } from '../../router/Link.jsx'
import { LEGAL_LINKS, NAV_LINKS } from '../../routes.js'

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Link className="brand" to="/">
            M/Y SUPERSTAR<small>112&#39; WESTPORT</small>
          </Link>
          <p>
            112 feet. Entirely yours.
            <br />
            Florida Gulf Coast home base; planned Summer 2027 availability in the Exumas and New England.
          </p>
        </div>
        <div className="footer-links">
          <div>
            {NAV_LINKS.map(({ to, label }) => (
              <Link key={to} to={to}>
                {label}
              </Link>
            ))}
          </div>
          <div>
            <span>{SITE_CONFIG.contactName}</span>
            <a href={`tel:${SITE_CONFIG.phoneTel}`}>{SITE_CONFIG.phoneDisplay}</a>
            <a href={`mailto:${SITE_CONFIG.email}`}>
              <span>{SITE_CONFIG.email}</span>
            </a>
            <span>{SITE_CONFIG.homeBase}</span>
          </div>
          <div>
            {LEGAL_LINKS.map(({ to, label }) => (
              <Link key={to} to={to}>
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <p className="footer-disclaimer">{SITE_CONFIG.footerDisclaimer}</p>
      <div className="footer-bottom">
        <span>
          © 2026 <span>{SITE_CONFIG.footerName}</span>
        </span>
        <span>
          Website &amp; marketing by <a href="https://iusdigitalsolutions.com">IUS Digital Solutions</a>
        </span>
      </div>
    </footer>
  )
}
