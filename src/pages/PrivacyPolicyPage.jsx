import { LegalLayout, PlaceholderNote } from '../components/sections/LegalLayout.jsx'
import { SITE_CONFIG } from '../config/site.js'

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout title="Privacy Policy">
      <p>
        Operator: <span>{SITE_CONFIG.contactName}</span>.{' '}
        <a href={`mailto:${SITE_CONFIG.operatorEmail}`}>{SITE_CONFIG.operatorEmail}</a>.
      </p>
      <p>
        How inquiry data (name, company, contact details, charter preferences and attribution data) is used to respond to
        charter requests.
      </p>
      <PlaceholderNote />
    </LegalLayout>
  )
}
