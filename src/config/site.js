/**
 * Shared site configuration: the single source for contact details, rates,
 * expense notes and season windows. Ported from the handover's site-config.js.
 * Edit values here; every page renders from them.
 *
 * The site has no backend and no forms: every inquiry call-to-action dials
 * phoneTel (see src/components/ui/CallLink.jsx).
 */
export const SITE_CONFIG = {
  phoneDisplay: '941-202-5093',
  phoneTel: '+19412025093',
  email: 'charter@superstar-yacht.com',
  operatorEmail: 'charter@superstar-yacht.com',
  footerName: 'M/Y Superstar',
  responseNote: 'Brian Crotty personally answers every charter inquiry within 24 hours.',
  centralAgentNote: 'Request current availability from the charter team. We reply within 24 hours.',
  contactName: 'Brian Crotty',
  homeBase: 'Sarasota, Florida',
  boardingTime: 'time to be confirmed', // TODO: standard boarding time
  disembarkTime: 'time to be confirmed', // TODO: standard disembarkation time
  relocationNote:
    'Prices shown for Sarasota departures. Departures from St. Petersburg, Tampa or Boca Grande carry a relocation fee — quoted on request.',
  specSheetStatus: 'Placeholder — file to be supplied by Brian.',
  specSheetUrl: '/downloads/superstar-specification-sheet.pdf',
  rate8d: '$69,990 + expenses', // Proposed 8-day rate; confirm before final booking proposal.
  rate7d: '$65,000 + expenses',
  rate6d: '$58,000 + expenses',
  rate5d: '$50,500 + expenses',
  rate4d: '$42,500 + expenses',
  rate3d: '$33,500 + expenses',
  rate2d: '$23,500 + expenses',
  rateHolidayWeek: '$69,000 + expenses', // Sep 2–8, 2027 only (season calendar).
  weeklyShort: '$65,000',
  weeklyRate: '$65,000 per 7 days / 6 nights, plus expenses',
  footerDisclaimer:
    'Rates and itineraries subject to availability, contract, conditions and captain approval. Fuel, provisions and agreed expenses additional unless stated otherwise.',
  expenseNote:
    'Fuel, food and beverages, outside dockage, requested ground transportation, tickets, restaurant charges, special provisioning, repositioning/delivery where applicable, gratuity and any applicable governmental charges are additional unless a proposal specifically states otherwise. Chef service means chef labor; it does not mean that food is included.',
  exumasWindow: 'June 13 – July 27, 2027',
  newEnglandWindow: 'August 4 – September 8, 2027',
  lastUpdated: '2026-12-27',

  // Hero film for the overview page. Export the film as MP4 (H.264, 1920x1080,
  // muted, < 15 MB), place it in public/videos/ and set the path here, e.g.
  // '/videos/superstar-broker-film.mp4'. While empty, the hero photo is shown.
  heroFilmUrl: '',

  // Google Tag Manager container ID (e.g. 'GTM-ABC1234'). While empty, no
  // analytics script loads; events still queue in window.dataLayer.
  gtmId: '',
}

/** Site-wide SEO settings used by the prerender step and the client head manager. */
export const SEO = {
  // Production origin (no trailing slash): used for canonical URLs, the sitemap and
  // the absolute share-image URLs that social platforms fetch. Must be the live domain.
  siteUrl: 'https://www.superstar-yacht.com',
  siteName: 'M/Y Superstar',
  locale: 'en_US',
  // Set to false on staging deployments to emit noindex on every page.
  indexable: true,
}

/** Alt text convention required by the brand: `112 Westport - Superstar - {description}`. */
export const ALT_PREFIX = '112 Westport - Superstar - '
