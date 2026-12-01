import { Arrow } from '../../components/ui/Arrow.jsx'
import { CallLink, TEL_HREF } from '../../components/ui/CallLink.jsx'
import { SITE_CONFIG } from '../../config/site.js'
import { useContactSection } from './context.js'

/**
 * "Request current availability" section (#broker-inquiry) on the overview and
 * rates pages. The handover's inquiry form is replaced by a "Contact us now"
 * panel with the charter line: the site has no backend, so inquiries are by phone.
 */
export function ContactSection() {
  const { setSection } = useContactSection()
  return (
    <section className="section broker-details" id="broker-inquiry" ref={setSection}>
      <div>
        <div className="eyebrow">CHARTER INQUIRY</div>
        <h2>
          Request current
          <br />
          availability.
        </h2>
        <p className="broker-lead">
          Share dates, party size and destination. We confirm availability and provide a proposal showing the yacht fee
          and estimated additional expenses.
        </p>
        <p className="broker-lead">
          <span>{SITE_CONFIG.contactName}</span>
          <br />
          <a href={TEL_HREF}>{SITE_CONFIG.phoneDisplay}</a>
        </p>
        <a className="textlink" href={`mailto:${SITE_CONFIG.email}`}>
          <span>{SITE_CONFIG.email}</span>
          <Arrow />
        </a>
        <p className="fact-note">
          <span>{SITE_CONFIG.responseNote}</span>
        </p>
      </div>
      <div className="broker-form self-start">
        <h3>Contact us now</h3>
        <a
          className="block text-[clamp(40px,4.4vw,62px)] leading-[1.05] tracking-[-0.045em] text-navy"
          href={TEL_HREF}
          data-cta="contact-number"
        >
          {SITE_CONFIG.phoneDisplay}
        </a>
        <p className="form-note">
          {SITE_CONFIG.contactName}, charter contact · {SITE_CONFIG.homeBase}
        </p>
        <div className="form-actions">
          <CallLink label="Call now" cta="contact-section" />
        </div>
      </div>
    </section>
  )
}
