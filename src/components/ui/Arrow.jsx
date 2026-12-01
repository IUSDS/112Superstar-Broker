import { use } from 'react'
import { ChromeContext } from './chrome.js'

/**
 * The design's arrow glyph. Broker pages and the legal templates use two slightly
 * different drawings in the handover; the page chrome picks the right one.
 */
const ARROWS = {
  broker: { d: 'M4 12h15M13 5l7 7-7 7', width: 1.5 },
  legal: { d: 'M5 12h14M13 6l6 6-6 6', width: 1.6 },
}

export function Arrow() {
  const { d, width } = ARROWS[use(ChromeContext)] ?? ARROWS.broker
  return (
    <span>
      <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={width} aria-hidden="true">
        <path d={d} />
      </svg>
    </span>
  )
}
