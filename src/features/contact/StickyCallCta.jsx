import { useEffect, useState } from 'react'
import { CallLink } from '../../components/ui/CallLink.jsx'
import { useContactSection } from './context.js'

/**
 * Mobile-only floating call button (shown ≤760px by the design CSS). Steps aside
 * while the page's inquiry section is on screen, which has its own call link.
 */
export function StickyCallCta() {
  const { section } = useContactSection()
  const [sectionInView, setSectionInView] = useState(false)

  useEffect(() => {
    if (!section || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver((entries) => entries.forEach((e) => setSectionInView(e.isIntersecting)), {
      threshold: 0.15,
    })
    observer.observe(section)
    return () => observer.disconnect()
  }, [section])

  return (
    <CallLink
      label="Request Availability"
      className={section && sectionInView ? 'button sticky-cta is-hidden' : 'button sticky-cta'}
      cta="sticky-mobile"
    />
  )
}
