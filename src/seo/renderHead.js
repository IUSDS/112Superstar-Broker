import { SIZES, srcSet } from '../data/images.js'
import { describeTags } from './head.js'

/** Build-time only: serialises buildHead() output to HTML for the prerendered pages. */
const escapeHtml = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Safe inside <script>: no "</script>" breakout.
const serializeJsonLd = (data) => JSON.stringify(data).replace(/</g, '\\u003c')

export function renderHeadTags(head) {
  const lines = [`<title>${escapeHtml(head.title)}</title>`]
  for (const { tag, attrs } of describeTags(head)) {
    const attributes = Object.entries(attrs)
      .map(([name, value]) => `${name}="${escapeHtml(value)}"`)
      .join(' ')
    lines.push(`<${tag} ${attributes}>`)
  }
  // Start the LCP hero download before the parser reaches the inlined CSS.
  // Matches the <picture>'s AVIF source exactly, so it is never fetched twice.
  if (head.hero) {
    lines.push(
      `<link rel="preload" as="image" type="image/avif" fetchpriority="high" imagesrcset="${srcSet(head.hero, 'avif')}" imagesizes="${SIZES.fullBleed}">`,
    )
  }
  for (const data of head.jsonLd) lines.push(`<script type="application/ld+json">${serializeJsonLd(data)}</script>`)
  return lines.join('\n    ')
}
