import { Arrow } from '../../components/ui/Arrow.jsx'
import { TEL_HREF } from '../../components/ui/CallLink.jsx'
import { SITE_CONFIG } from '../../config/site.js'
import { InquiryForm } from './InquiryForm.jsx'
import { useContactSection } from './context.js'

/**
 * "Request current availability" section (#broker-inquiry) on the overview and
 * rates pages. The inquiry form posts to /api/lead; the charter line and email
 * stay visible next to it so a visitor can still call or write.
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
      <InquiryForm />
    </section>
  )
}
