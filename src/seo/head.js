import { ALT_PREFIX, SEO, SITE_CONFIG } from '../config/site.js'
import OG_IMAGES from './og-manifest.json'
import { DEFAULT_SHARE, PAGE_SEO } from './pages.js'

/**
 * Per-route <head>: title, description, canonical, robots, Open Graph + X (Twitter)
 * cards and schema.org JSON-LD. One tag description feeds both the build-time
 * prerender (renderHead.js → HTML) and client-side navigation (applyHead → DOM),
 * so the two never drift apart. Copy lives in src/seo/pages.js.
 */
const absolute = (path) => `${SEO.siteUrl}${path}`
const amount = (rate) => Number(rate.replace(/[^0-9.]/g, ''))

export function buildHead(route) {
  const seo = PAGE_SEO[route.name]
  if (!seo) throw new Error(`No SEO copy for route "${route.name}" in src/seo/pages.js`)
  const canonical = route.name === 'not-found' ? null : absolute(route.path === '/' ? '/' : route.path)
  const indexable = SEO.indexable && route.indexable !== false

  const shareKey = seo.share?.card ? route.name : DEFAULT_SHARE
  const card = OG_IMAGES[shareKey]
  if (!card) throw new Error(`No share image for "${shareKey}". Run: npm run og`)
  const image = {
    url: absolute(`/og/${card.file}`),
    width: card.width,
    height: card.height,
    type: card.type,
    alt: `${ALT_PREFIX}${PAGE_SEO[shareKey].share.alt}`,
  }

  return {
    title: seo.title,
    description: seo.description,
    shareTitle: seo.share?.title ?? seo.title,
    shareDescription: seo.share?.description ?? seo.description,
    canonical,
    robots: indexable ? 'index,follow,max-image-preview:large' : 'noindex,follow',
    image,
    hero: route.hero ?? null,
    jsonLd: structuredData(route, canonical, image),
  }
}

/** Every <meta>/<link> tag for a page, as { tag, key, attrs } (key = the attribute that identifies it). */
export function describeTags(head) {
  const meta = (name, content) => ({ tag: 'meta', key: 'name', attrs: { name, content } })
  const prop = (property, content) => ({ tag: 'meta', key: 'property', attrs: { property, content } })
  return [
    meta('description', head.description),
    meta('robots', head.robots),
    head.canonical && { tag: 'link', key: 'rel', attrs: { rel: 'canonical', href: head.canonical } },
    // Open Graph: Facebook, LinkedIn, WhatsApp, iMessage, Slack, Teams, Pinterest…
    prop('og:type', 'website'),
    prop('og:site_name', SEO.siteName),
    prop('og:locale', SEO.locale),
    prop('og:title', head.shareTitle),
    prop('og:description', head.shareDescription),
    head.canonical && prop('og:url', head.canonical),
    prop('og:image', head.image.url),
    prop('og:image:secure_url', head.image.url),
    prop('og:image:type', head.image.type),
    prop('og:image:width', String(head.image.width)),
    prop('og:image:height', String(head.image.height)),
    prop('og:image:alt', head.image.alt),
    // X (Twitter)
    meta('twitter:card', 'summary_large_image'),
    meta('twitter:title', head.shareTitle),
    meta('twitter:description', head.shareDescription),
    meta('twitter:image', head.image.url),
    meta('twitter:image:alt', head.image.alt),
  ].filter(Boolean)
}

function structuredData(route, url, image) {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'M/Y Superstar',
    alternateName: ["Superstar 112' Westport", 'Superstar'],
    url: absolute('/'),
    logo: absolute('/icon-512.png'),
    image: image.url,
    telephone: SITE_CONFIG.phoneTel,
    email: SITE_CONFIG.email,
    address: { '@type': 'PostalAddress', addressLocality: 'Sarasota', addressRegion: 'FL', addressCountry: 'US' },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE_CONFIG.phoneTel,
      contactType: 'reservations',
      areaServed: 'US',
      availableLanguage: 'English',
    },
  }
  if (!url) return [organization]

  const data = [organization]
  if (route.path === '/') {
    data.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: SEO.siteName, url: absolute('/') })
  }
  const crumbs = [{ name: 'Charter Overview', item: absolute('/') }]
  if (route.path !== '/') crumbs.push({ name: route.crumb, item: url })
  data.push({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, i) => ({ '@type': 'ListItem', position: i + 1, ...crumb })),
  })
  if (route.service) data.push(serviceSchema(url, image))
  return data
}

function serviceSchema(url, image) {
  const offer = (name, rate) => ({
    '@type': 'Offer',
    name,
    price: amount(rate),
    priceCurrency: 'USD',
    description: 'Charter price covers the yacht and staff, plus a $200 cleaning fee and an APA of up to 30% of the charter price. A 30% deposit holds the dates.',
    availability: 'https://schema.org/InStock',
  })
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'M/Y Superstar private yacht charter',
    serviceType: 'Private yacht charter',
    url,
    image: image.url,
    provider: { '@type': 'Person', name: SITE_CONFIG.contactName, telephone: SITE_CONFIG.phoneTel },
    areaServed: ['Florida Gulf Coast', 'Exumas (planned 2027)', 'New England (planned 2027)'],
    offers: [
      offer('Weekly charter – 7 days / 6 nights', SITE_CONFIG.rate7d),
      offer('Multi-day charter – 2 days / 1 night', SITE_CONFIG.rate2d),
      offer('Multi-day charter – 3 days / 2 nights', SITE_CONFIG.rate3d),
      offer('Multi-day charter – 4 days / 3 nights', SITE_CONFIG.rate4d),
      offer('Multi-day charter – 5 days / 4 nights', SITE_CONFIG.rate5d),
      offer('Multi-day charter – 6 days / 5 nights', SITE_CONFIG.rate6d),
    ],
  }
}

/** Brings document.head in line with `head` after a client-side navigation. */
export function applyHead(head, { isNavigation = false } = {}) {
  const doc = document.head
  document.title = head.title
  for (const { tag, key, attrs } of describeTags(head)) {
    let element = doc.querySelector(`${tag}[${key}="${attrs[key]}"]`)
    if (!element) {
      element = document.createElement(tag)
      doc.appendChild(element)
    }
    for (const [name, value] of Object.entries(attrs)) element.setAttribute(name, value)
  }
  if (!head.canonical) {
    doc.querySelectorAll('link[rel="canonical"], meta[property="og:url"]').forEach((node) => node.remove())
  }
  if (isNavigation) {
    doc.querySelectorAll('script[type="application/ld+json"]').forEach((node) => node.remove())
    for (const data of head.jsonLd) {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.textContent = JSON.stringify(data)
      doc.appendChild(script)
    }
  }
}
