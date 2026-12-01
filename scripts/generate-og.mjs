/**
 * Social share images (Open Graph / X cards): one branded 1200×630 JPEG per page,
 * rendered from the site's own photography and Onest typography in headless Chrome.
 *
 *   npm run og                 (needs Google Chrome or Edge installed)
 *   CHROME_PATH=/path/to/chrome npm run og
 *
 * Card content (photo, crop, eyebrow, headline) lives in src/seo/pages.js. Output:
 *   public/og/{page}-{hash}.jpg   content-hashed, so platforms re-fetch changed cards
 *   src/seo/og-manifest.json      page → file, read by the <head> builder
 * Re-run after changing card copy, photos or the phone number.
 */
import puppeteer from 'puppeteer-core'
import sharp from 'sharp'
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { PAGE_SEO } from '../src/seo/pages.js'
import { SITE_CONFIG } from '../src/config/site.js'

const OUT_DIR = path.resolve('public/og')
const MANIFEST = path.resolve('src/seo/og-manifest.json')
const WIDTH = 1200
const HEIGHT = 630
const MAX_BYTES = 300 * 1024 // WhatsApp and some messengers skip larger previews

const chrome = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((p) => p && existsSync(p))
if (!chrome) throw new Error('Chrome/Edge not found. Set CHROME_PATH to a Chromium-based browser.')

const fileUrl = (p) => pathToFileURL(path.resolve(p)).href
const font = fileUrl('src/assets/fonts/onest-latin-wght-normal.woff2')
const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

function cardHtml({ image, focus, eyebrow, headline }) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  @font-face{font-family:Onest;src:url(${font}) format('woff2');font-weight:100 900}
  *{box-sizing:border-box}html,body{margin:0}
  .card{position:relative;width:${WIDTH}px;height:${HEIGHT}px;overflow:hidden;background:#12294b;color:#fff;font-family:Onest,Arial,sans-serif}
  .card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${focus}}
  .shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(7,26,45,.62) 0%,rgba(7,26,45,0) 30%,rgba(6,25,43,.2) 52%,rgba(6,25,43,.9) 100%)}
  .brand{position:absolute;left:64px;top:50px;font-size:30px;font-weight:500;letter-spacing:.09em;line-height:1.15;text-shadow:0 1px 10px #07172d55}
  .brand small{display:block;font-size:13px;letter-spacing:.22em;margin-top:7px}
  .copy{position:absolute;left:64px;bottom:58px;max-width:760px}
  .eyebrow{font-size:16px;font-weight:500;letter-spacing:.19em;text-transform:uppercase;margin-bottom:22px}
  h1{margin:0;font-size:78px;font-weight:400;line-height:1.04;letter-spacing:-.045em}
  .call{position:absolute;right:64px;bottom:64px;text-align:right}
  .call span{display:block;font-size:13px;font-weight:500;letter-spacing:.19em;text-transform:uppercase;color:#d7e2ee;margin-bottom:8px}
  .call strong{font-size:30px;font-weight:400;letter-spacing:-.02em}
  </style></head><body><div class="card">
  <img src="${fileUrl(`public/images/${image}-${largest(image)}.jpg`)}">
  <div class="shade"></div>
  <div class="brand">M/Y SUPERSTAR<small>112-FOOT WESTPORT</small></div>
  <div class="copy"><div class="eyebrow">${escape(eyebrow)}</div><h1>${headline.map(escape).join('<br>')}</h1></div>
  <div class="call"><span>Charter inquiries</span><strong>${escape(SITE_CONFIG.phoneDisplay)}</strong></div>
  </div></body></html>`
}

const files = await readdir('public/images')
function largest(id) {
  const widths = files.map((f) => f.match(new RegExp(`^${id}-(\\d+)\\.jpg$`))?.[1]).filter(Boolean).map(Number)
  if (!widths.length) throw new Error(`No JPEG for image "${id}" in public/images`)
  return Math.max(...widths)
}

await rm(OUT_DIR, { recursive: true, force: true })
await mkdir(OUT_DIR, { recursive: true })
const tmp = path.resolve('node_modules/.og-card.html')
const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: ['--force-color-profile=srgb'] })
const page = await browser.newPage()
await page.setViewport({ width: WIDTH, height: HEIGHT, deviceScaleFactor: 1 })
const manifest = {}

for (const [name, seo] of Object.entries(PAGE_SEO)) {
  if (!seo.share?.card) continue
  await writeFile(tmp, cardHtml(seo.share.card))
  await page.goto(pathToFileURL(tmp).href, { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  const png = await page.screenshot({ type: 'png' })
  let quality = 84
  let jpg
  do {
    jpg = await sharp(png).jpeg({ quality, mozjpeg: true, progressive: true }).toBuffer()
    quality -= 4
  } while (jpg.length > MAX_BYTES && quality > 60)
  const hash = createHash('sha256').update(jpg).digest('hex').slice(0, 8)
  const file = `${name}-${hash}.jpg`
  await writeFile(path.join(OUT_DIR, file), jpg)
  manifest[name] = { file, width: WIDTH, height: HEIGHT, type: 'image/jpeg' }
  console.log(`✓ ${file}  ${(jpg.length / 1024).toFixed(0)} KB`)
}

await browser.close()
await rm(tmp, { force: true })
await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n')
console.log(`\nShare images → public/og/; manifest → ${path.relative(process.cwd(), MANIFEST)}`)
