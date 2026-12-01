import { SITE_CONFIG } from '../../config/site.js'

/** tel: link for the charter line (tap-to-call on phones). */
export const TEL_HREF = `tel:${SITE_CONFIG.phoneTel}`

function PhoneIcon() {
  return (
    <span>
      <svg
        className="arrow"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
      </svg>
    </span>
  )
}

/**
 * Every inquiry call-to-action on the site: it dials the charter line (there are
 * no forms — the site has no backend). The phone icon takes the arrow's slot so
 * visitors know the button places a call; the number is always in the accessible
 * name and hover tooltip. `cta` names the button in the click_call analytics event.
 */
export function CallLink({ label, className = 'button', cta, icon = true }) {
  const showsNumber = label.includes(SITE_CONFIG.phoneDisplay)
  return (
    <a
      className={className}
      href={TEL_HREF}
      title={`Call ${SITE_CONFIG.phoneDisplay}`}
      aria-label={showsNumber ? undefined : `${label}: call ${SITE_CONFIG.phoneDisplay}`}
      data-cta={cta}
    >
      {label}
      {icon && <PhoneIcon />}
    </a>
  )
}
