import { lazy } from 'react'

/**
 * Route table. Each page is its own code-split chunk. Search & social copy
 * (titles, descriptions, share images) lives in src/seo/pages.js. Per-route settings:
 *  - chrome:   'broker' (transparent header over a hero, sticky CTA) | 'legal' (solid header)
 *  - dataPage: value of <body data-page>, which the design CSS keys off
 *  - shell:    loading-shell layout shown while the page chunk downloads
 *  - hero:     the above-the-fold (LCP) photo, preloaded in the page <head>
 */
export const ROUTES = [
  {
    name: 'home',
    hero: 'superstar-official-39',
    path: '/',
    crumb: 'Charter Overview',
    chrome: 'broker',
    dataPage: 'broker',
    service: true,
    shell: 'home',
    load: () => import('./pages/HomePage.jsx'),
  },
  {
    name: 'yacht',
    hero: 'superstar-official-39',
    path: '/yacht',
    crumb: 'The Yacht',
    chrome: 'broker',
    dataPage: 'broker',
    shell: 'subpage',
    load: () => import('./pages/YachtPage.jsx'),
  },
  {
    name: 'itineraries',
    hero: 'superstar-official-39',
    path: '/itineraries',
    crumb: 'Sample Itineraries',
    chrome: 'broker',
    dataPage: 'broker',
    shell: 'subpage',
    load: () => import('./pages/ItinerariesPage.jsx'),
  },
  {
    name: 'gallery',
    hero: 'superstar-official-39',
    path: '/gallery',
    crumb: 'Gallery',
    chrome: 'broker',
    dataPage: 'gallery',
    shell: 'subpage',
    load: () => import('./pages/GalleryPage.jsx'),
  },
  {
    name: 'rates',
    hero: 'superstar-official-39',
    path: '/rates',
    crumb: 'Charter Rates',
    chrome: 'broker',
    dataPage: 'broker',
    service: true,
    shell: 'subpage',
    load: () => import('./pages/RatesPage.jsx'),
  },
  {
    name: 'terms',
    path: '/terms',
    crumb: 'Terms',
    chrome: 'legal',
    dataPage: 'legal',
    shell: 'legal',
    load: () => import('./pages/TermsPage.jsx'),
  },
  {
    name: 'accessibility',
    path: '/accessibility',
    crumb: 'Accessibility',
    chrome: 'legal',
    dataPage: 'legal',
    shell: 'legal',
    load: () => import('./pages/AccessibilityPage.jsx'),
  },
  {
    name: 'privacy-policy',
    path: '/privacy-policy',
    crumb: 'Privacy Policy',
    chrome: 'legal',
    dataPage: 'legal',
    shell: 'legal',
    load: () => import('./pages/PrivacyPolicyPage.jsx'),
  },
  {
    name: 'cookie-preferences',
    path: '/cookie-preferences',
    crumb: 'Cookie Preferences',
    chrome: 'legal',
    dataPage: 'legal',
    shell: 'legal',
    load: () => import('./pages/CookiePreferencesPage.jsx'),
  },
]

export const NOT_FOUND = {
  name: 'not-found',
  path: '/404',
  chrome: 'legal',
  dataPage: 'legal',
  shell: 'legal',
  indexable: false,
  load: () => import('./pages/NotFoundPage.jsx'),
}

/** Primary navigation (header + footer). */
export const NAV_LINKS = [
  { to: '/', label: 'Overview' },
  { to: '/yacht', label: 'The Yacht' },
  { to: '/itineraries', label: 'Sample Itineraries' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/rates', label: 'Rates' },
]

export const LEGAL_LINKS = [
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/terms', label: 'Terms' },
  { to: '/accessibility', label: 'Accessibility' },
  { to: '/cookie-preferences', label: 'Cookie Preferences' },
]

export function matchRoute(pathname) {
  return ROUTES.find((route) => route.path === pathname) ?? NOT_FOUND
}

// --- Code-split page loading -------------------------------------------------

const loaded = new Map()

/** Downloads a page chunk (cached). Used before hydration/prerender and for prefetching. */
export function preloadRoute(route) {
  if (loaded.has(route.name)) return Promise.resolve(loaded.get(route.name))
  return route.load().then((module) => {
    loaded.set(route.name, module.default)
    return module.default
  })
}

export function preloadPath(pathname) {
  return preloadRoute(matchRoute(pathname)).catch(() => {})
}

/**
 * One stable lazy component per route. If the chunk is already loaded (preloaded
 * before hydration/prerender, or prefetched on hover) the loader hands React a
 * synchronously-resolved thenable, so the page renders without suspending and
 * without a loading shell. Otherwise it suspends and the route's shell shows.
 */
export const PAGES = Object.fromEntries(
  [...ROUTES, NOT_FOUND].map((route) => [
    route.name,
    lazy(() => {
      const Page = loaded.get(route.name)
      if (Page) return { then: (resolve) => resolve({ default: Page }) }
      return preloadRoute(route).then((LoadedPage) => ({ default: LoadedPage }))
    }),
  ]),
)
