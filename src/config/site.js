/**
 * Shared site configuration: the single source for contact details, rates,
 * expense notes and season windows. Ported from the handover's site-config.js.
 * Edit values here; every page renders from them.
 *
 * Inquiry CTAs still dial phoneTel (see src/components/ui/CallLink.jsx). The
 * overview and rates pages also post the inquiry form to /api/lead.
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
  boardingTime: 'time to be confirmed',
  disembarkTime: 'time to be confirmed',
  relocationNote: 'Sarasota based with relocation options for multiple gulf coast pick ups.',
  rate8d: '$69,990 + expenses',
  rate7d: '$64,999',
  rate6d: '$61,699',
  rate5d: '$54,199',
  rate4d: '$43,299',
  rate3d: '$32,499',
  rate2d: '$21,699',
  rateHolidayWeek: '$69,000 + expenses',
  weeklyShort: '$64,999',
  weeklyRate: '$64,999 per 7 days / 6 nights',
  pricingNote:
    'The charter price covers the yacht and its staff, plus a $200 cleaning fee and an APA (advance provisioning allowance) of up to 30% of the charter price, paid before the trip. Fuel, dockage, provisions and anything ashore come out of the APA based on actual spend, and the remainder is refunded after the trip. A 30% deposit holds the dates.',
  footerDisclaimer:
    'Rates and itineraries subject to availability, contract, conditions and captain approval. The charter price covers the yacht and its staff, plus a $200 cleaning fee and an APA of up to 30% of the charter price. A 30% deposit holds the dates.',
  expenseNote:
    'The charter price covers the yacht and its staff, plus a $200 cleaning fee and an APA (advance provisioning allowance) of up to 30% of the charter price, paid before the trip. Fuel, dockage, provisions and anything ashore come out of the APA based on actual spend, and the remainder is refunded after the trip. A 30% deposit holds the dates.',
  exumasWindow: 'June 13 – July 27, 2027',
  newEnglandWindow: 'August 4 – September 8, 2027',
  lastUpdated: '2026-12-30',
  heroFilmUrl: '',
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
