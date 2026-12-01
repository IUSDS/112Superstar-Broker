import { SITE_CONFIG } from '../../config/site.js'
import { Link } from '../../router/Link.jsx'
import { Arrow } from '../ui/Arrow.jsx'
import { TEL_HREF } from '../ui/CallLink.jsx'

/** Shared template for the legal and 404 pages. */
export function LegalLayout({ eyebrow = 'LEGAL', title, children, after }) {
  return (
    <>
      <section className="section" style={{ paddingTop: 190, minHeight: '70svh' }}>
        <div className="editorial-intro reveal visible">
          <div className="eyebrow">{eyebrow}</div>
          <h1 style={{ fontSize: 'clamp(36px,4.1vw,62px)' }}>{title}</h1>
          {children}
          <div className="inline-actions">
            <Link className="button" to="/">
              Back to charter overview
              <Arrow />
            </Link>
            <a className="textlink" href={TEL_HREF} data-cta="legal-page">
              {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
      {after}
    </>
  )
}

export function PlaceholderNote() {
  return <p className="fact-note">Placeholder page — approved legal copy to be supplied before launch.</p>
}
