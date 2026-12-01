import { LegalLayout, PlaceholderNote } from '../components/sections/LegalLayout.jsx'
import { SITE_CONFIG } from '../config/site.js'

export default function AccessibilityPage() {
  return (
    <LegalLayout title="Accessibility">
      <p>
        These pages target WCAG 2.2 AA: keyboard navigation, visible focus, labelled form fields and descriptive alt text.
        Report an issue by phone at <a href={`tel:${SITE_CONFIG.phoneTel}`}>{SITE_CONFIG.phoneDisplay}</a> or email at{' '}
        <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>.
      </p>
      <PlaceholderNote />
    </LegalLayout>
  )
}
