/**
 * Static prerender (runs after `vite build` + the SSR build, see package.json).
 *
 * For every route it writes fully rendered HTML (dist/<route>.html), so
 * visitors and crawlers get complete content on first byte and React only hydrates.
 * Per page it also:
 *  - injects the route's <title>, meta description, canonical, Open Graph, JSON-LD
 *  - inlines the stylesheet (removes the only render-blocking request)
 *  - checks every image's alt text, the inquiry form on home/rates, and share images exist
 *  - preloads the Onest font and the page's own JS chunk
 * Finally it writes 404.html, sitemap.xml and robots.txt, and removes the SSR bundle.
 */
import { existsSync } from 'node:fs'
import { readdir, readFile, rm, writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const DIST = path.resolve('dist')
const SSR_DIR = path.resolve('dist-ssr')

const { render, ROUTES, NOT_FOUND, SEO, SITE_CONFIG, ALT_PREFIX } = await import(
  pathToFileURL(path.join(SSR_DIR, 'entry-server.js')).href
)
const template = await readFile(path.join(DIST, 'index.html'), 'utf8')
const manifest = JSON.parse(await readFile(path.join(DIST, '.vite', 'manifest.json'), 'utf8'))
const assets = await readdir(path.join(DIST, 'assets'))

// 1. Inline the stylesheet.
const cssLink = template.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/)
if (!cssLink) throw new Error('Stylesheet link not found in dist/index.html')
const css = await readFile(path.join(DIST, cssLink[1]), 'utf8')
const base = template.replace(cssLink[0], () => `<style>${css}</style>`)

// 2. Preload the primary (latin) font file.
const font = assets.find((file) => /^onest-latin-wght-normal-.*\.woff2$/.test(file))
const fontPreload = font ? `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin>` : ''

// 3. Modulepreload for each page chunk (+ its shared imports) so it downloads in
//    parallel with the entry bundle instead of after it.
const preloadedByVite = new Set([...template.matchAll(/(?:src|href)="\/([^"]+\.js)"/g)].map((m) => m[1]))
function pageChunks(route) {
  const name = route.name.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase())
  const key = Object.keys(manifest).find((k) => k.endsWith(`/pages/${name}Page.jsx`))
  if (!key) throw new Error(`No chunk found for route "${route.name}"`)
  const files = new Set()
  const walk = (k) => {
    const chunk = manifest[k]
    if (!chunk || files.has(chunk.file)) return
    files.add(chunk.file)
    chunk.imports?.forEach(walk)
  }
  walk(key)
  return [...files].filter((file) => !preloadedByVite.has(file))
}

// Build-time SEO & CTA guards: errors fail the build, warnings are printed.
const errors = []
const warnings = []
async function audit(route, html, headData) {
  const where = route.path
  for (const [, alt] of html.matchAll(/<img\b[^>]*?\balt="([^"]*)"/g)) {
    if (!alt.startsWith(ALT_PREFIX) || alt.length <= ALT_PREFIX.length + 3) errors.push(`${where}: image alt "${alt}" does not follow "${ALT_PREFIX}{description}"`)
  }
  const imgs = html.match(/<img\b/g)?.length ?? 0
  const alts = html.match(/<img\b[^>]*?\balt="/g)?.length ?? 0
  if (imgs !== alts) errors.push(`${where}: ${imgs - alts} image(s) without alt text`)
  const hasForm = /<form\b/.test(html)
  if ((route.path === '/' || route.path === '/rates') && !hasForm) {
    errors.push(`${where}: missing the inquiry form`)
  }
  if (route.path !== '/' && route.path !== '/rates' && hasForm) {
    errors.push(`${where}: contains a <form> outside the overview and rates pages`)
  }
  if (html.includes('/downloads/superstar-specification-sheet.pdf')) {
    errors.push(`${where}: links to the unpublished specification sheet PDF`)
  }
  if (/iusdigital/i.test(html)) errors.push(`${where}: still mentions IUS`)
  if (/href="[^"]*#(inquiry|broker-inquiry)"/.test(html)) errors.push(`${where}: a CTA still links to the old inquiry form`)
  if (!headData.image.alt.startsWith(ALT_PREFIX)) errors.push(`${where}: share image alt must follow the alt-text format`)
  const ogFile = path.join(DIST, new URL(headData.image.url).pathname)
  if (!existsSync(ogFile)) errors.push(`${where}: share image ${headData.image.url} missing — run npm run og`)
  if (headData.title.length > 60) warnings.push(`${where}: title is ${headData.title.length} chars (Google shows ~60)`)
  if (headData.description.length > 160 || headData.description.length < 70) {
    warnings.push(`${where}: description is ${headData.description.length} chars (aim for 70–160)`)
  }
}

async function writePage(route, outFile) {
  const { html, head, headData } = await render(route.path)
  await audit(route, html, headData)
  const preloads = [fontPreload, ...pageChunks(route).map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`)]
    .filter(Boolean)
    .join('\n    ')
  const page = base
    .replace('<!--app-head-->', () => `${head}\n    ${preloads}`)
    .replace('<div id="root"><!--app-html-->', () => `<div id="root" data-route="${route.name}">${html}`)
    .replace('data-page="broker"', `data-page="${route.dataPage}"`)
  await mkdir(path.dirname(outFile), { recursive: true })
  await writeFile(outFile, page)
  console.log(`  ${route.path.padEnd(22)} → ${path.relative(process.cwd(), outFile)}  (${(page.length / 1024).toFixed(1)} KB)`)
}

// Clean URLs as flat files (/yacht → yacht.html): served directly by vite preview,
// Netlify, Cloudflare Pages, GitHub Pages and Vercel (cleanUrls).
console.log('Prerendering:')
for (const route of ROUTES) {
  const outFile = path.join(DIST, route.path === '/' ? 'index.html' : `${route.path.slice(1)}.html`)
  await writePage(route, outFile)
}
await writePage(NOT_FOUND, path.join(DIST, '404.html'))

// 4. sitemap.xml + robots.txt
const indexable = ROUTES.filter((route) => SEO.indexable && route.indexable !== false)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map((r) => `  <url><loc>${SEO.siteUrl}${r.path}</loc><lastmod>${SITE_CONFIG.lastUpdated}</lastmod></url>`).join('\n')}
</urlset>
`
await writeFile(path.join(DIST, 'sitemap.xml'), sitemap)
await writeFile(
  path.join(DIST, 'robots.txt'),
  SEO.indexable ? `User-agent: *\nAllow: /\n\nSitemap: ${SEO.siteUrl}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n',
)
console.log(`  sitemap.xml (${indexable.length} URLs), robots.txt (${SEO.indexable ? 'indexable' : 'noindex'})`)

await rm(SSR_DIR, { recursive: true, force: true })

for (const warning of warnings) console.warn(`  ⚠ ${warning}`)
if (errors.length) {
  for (const error of errors) console.error(`  ✗ ${error}`)
  throw new Error(`Prerender checks failed (${errors.length}).`)
}
console.log('  ✓ SEO & CTA checks passed: image alt format, inquiry form, share images, title/description lengths')
