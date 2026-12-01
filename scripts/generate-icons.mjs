/**
 * Favicon & app icons from one source: scripts/brand/favicon.svg (yacht mark).
 *
 *   npm run icons
 *
 * Writes to public/:
 *   favicon.svg            modern browsers (crisp at any size)
 *   favicon.ico            16/32/48 px, legacy browsers + the automatic /favicon.ico request
 *   apple-touch-icon.png   180 px, iOS home screen (full-bleed; iOS rounds the corners)
 *   icon-192.png, icon-512.png           Android / PWA
 *   icon-maskable-512.png  Android adaptive icon (artwork inside the 80% safe zone)
 *   site.webmanifest
 */
import sharp from 'sharp'
import { copyFile, readFile, writeFile } from 'node:fs/promises'

const SOURCE = 'scripts/brand/favicon.svg'
const OUT = 'public'
const NAVY = '#12294b'

const svg = await readFile(SOURCE, 'utf8')
// Square, full-bleed variant (for platforms that apply their own corner mask).
const fullBleed = svg.replace('rx="14"', 'rx="0"')
// Maskable: shrink the artwork to 78% around the centre so no mask can clip it.
const maskable = fullBleed.replace('<g id="art">', '<g id="art" transform="translate(32 32) scale(.78) translate(-32 -32)">')
if (maskable === fullBleed) throw new Error('favicon.svg must wrap its artwork in <g id="art">')

const render = (source, size) =>
  sharp(Buffer.from(source), { density: Math.max(72, (size / 64) * 72 * 2) })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toBuffer()

await copyFile(SOURCE, `${OUT}/favicon.svg`)
await writeFile(`${OUT}/apple-touch-icon.png`, await render(fullBleed, 180))
await writeFile(`${OUT}/icon-192.png`, await render(svg, 192))
await writeFile(`${OUT}/icon-512.png`, await render(svg, 512))
await writeFile(`${OUT}/icon-maskable-512.png`, await render(maskable, 512))
await writeFile(`${OUT}/favicon.ico`, ico(await Promise.all([16, 32, 48].map((s) => render(svg, s))), [16, 32, 48]))

await writeFile(
  `${OUT}/site.webmanifest`,
  JSON.stringify(
    {
      name: "M/Y Superstar — 112' Westport Yacht Charter",
      short_name: 'M/Y Superstar',
      start_url: '/',
      display: 'browser',
      background_color: NAVY,
      theme_color: NAVY,
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    null,
    2,
  ) + '\n',
)
console.log('Icons written to public/: favicon.svg, favicon.ico, apple-touch-icon.png, icon-192/512.png, icon-maskable-512.png, site.webmanifest')

/** Minimal ICO container holding PNG-encoded images (supported by all current browsers). */
function ico(pngs, sizes) {
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(pngs.length, 4)
  let offset = 6 + 16 * pngs.length
  const entries = pngs.map((png, i) => {
    const entry = Buffer.alloc(16)
    entry.writeUInt8(sizes[i] % 256, 0)
    entry.writeUInt8(sizes[i] % 256, 1)
    entry.writeUInt8(0, 2)
    entry.writeUInt8(0, 3)
    entry.writeUInt16LE(1, 4)
    entry.writeUInt16LE(32, 6)
    entry.writeUInt32LE(png.length, 8)
    entry.writeUInt32LE(offset, 12)
    offset += png.length
    return entry
  })
  return Buffer.concat([header, ...entries, ...pngs])
}
