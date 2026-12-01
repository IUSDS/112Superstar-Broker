import { createContext, use } from 'react'

/**
 * Shares the page's "Contact us now" section element (if it has one) with the
 * mobile sticky call button, which steps aside while that section is on screen.
 */
export const ContactSectionContext = createContext({ section: null, setSection: () => {} })

export function useContactSection() {
  return use(ContactSectionContext)
}
