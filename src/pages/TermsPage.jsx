import { LegalLayout, PlaceholderNote } from '../components/sections/LegalLayout.jsx'
import { RatesTermsSection } from '../components/sections/RatesTable.jsx'
import { SITE_CONFIG } from '../config/site.js'

export default function TermsPage() {
  return (
    <LegalLayout title="Terms" after={<RatesTermsSection />}>
      <p>
        Operator: <span>{SITE_CONFIG.contactName}</span>.{' '}
        <a href={`mailto:${SITE_CONFIG.operatorEmail}`}>{SITE_CONFIG.operatorEmail}</a>.
      </p>
      <p>
        Rates and itineraries subject to availability, contract, conditions and captain approval. Fuel, provisions and
        agreed expenses additional unless stated otherwise. Tax treatment is handled in the proposal/contract.
      </p>
      <PlaceholderNote />
    </LegalLayout>
  )
}
