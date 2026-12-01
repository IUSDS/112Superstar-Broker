import { useState } from 'react'
import { ContactSectionContext } from './context.js'

export function ContactProvider({ children }) {
  const [section, setSection] = useState(null)
  return <ContactSectionContext value={{ section, setSection }}>{children}</ContactSectionContext>
}
