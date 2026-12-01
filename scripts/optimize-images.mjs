/**
 * Image pipeline: imports only the photos the site uses from the UI/UX handover,
 * keeps the handover's JPEG + WebP renditions, adds AVIF renditions (the smallest
 * modern format) and writes src/data/image-manifest.json with real dimensions.
 *
 *   npm run images                       # uses ./MY-Superstar-Charter-Resources-HTML/assets
 *   npm run images -- path/to/assets     # custom handover folder
 *
 * Outputs to public/images/{id}-{width}.{avif,webp,jpg}. Re-running skips files
 * that already exist, so it is safe to run again after adding a photo to USED.
 */
import sharp from 'sharp'
import { existsSync } from 'node:fs'
import { copyFile, mkdir, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const SRC = path.resolve(process.argv[2] ?? 'MY-Superstar-Charter-Resources-HTML/assets')
const OUT = path.resolve('public/images')
const MANIFEST = path.resolve('src/data/image-manifest.json')

// The handover's two destination files are named after each other's subject
// (verified visually): import them under names that match what they show.
const SOURCE_NAME = {
  'destination-boca-grande-lighthouse': 'destination-st-petersburg',
  'destination-st-petersburg-marina': 'destination-boca-grande',
}

// Every photo referenced by the site. Unused handover photos are not imported.
const USED = [
  'destination-boca-grande-lighthouse', 'destination-st-petersburg-marina', 'destination-tampa',
  'superstar-official-1', 'superstar-official-2', 'superstar-official-4', 'superstar-official-6',
  'superstar-official-25', 'superstar-official-39', 'superstar-official-42',
  'superstar-official-43', 'superstar-official-44',
  'superstar-img-0990', 'superstar-img-0992', 'superstar-img-1001', 'superstar-img-1008',
  'superstar-img-1018', 'superstar-img-1023', 'superstar-img-1027', 'superstar-img-1028',
  'superstar-img-1030', 'superstar-img-1032', 'superstar-img-1033', 'superstar-img-1036',
  'superstar-img-1037', 'superstar-img-1038', 'superstar-img-1039', 'superstar-img-1040',
  'superstar-img-1041', 'superstar-img-1042', 'superstar-img-1043', 'superstar-img-1044',
  'superstar-img-1045', 'superstar-img-1046', 'superstar-img-3109',
  'yacht-f117c2d954f6',
]

const AVIF = { quality: 55, effort: 5 }
const WEBP = { quality: 80, effort: 5 }
const JPEG = { quality: 80, mozjpeg: true, progressive: true }
const MIN_WIDTH = 800

const files = await readdir(SRC)
await mkdir(OUT, { recursive: true })
const manifest = {}

for (const id of USED) {
  const src = SOURCE_NAME[id] ?? id
  const sized = files
    .map((f) => f.match(new RegExp(`^${src}-(\\d+)\\.jpg$`)))
    .filter(Boolean)
    .map((m) => Number(m[1]))
    .sort((a, b) => a - b)

  if (sized.length) {
    // Handover already supplies resized JPEG + WebP: copy them, add AVIF.
    for (const w of sized) {
      const jpg = path.join(SRC, `${src}-${w}.jpg`)
      await copyIfMissing(jpg, out(id, w, 'jpg'))
      await copyIfMissing(path.join(SRC, `${src}-${w}.webp`), out(id, w, 'webp'))
      await encodeIfMissing(sharp(jpg), out(id, w, 'avif'), 'avif')
    }
    const { width, height } = await sharp(path.join(SRC, `${src}-${sized.at(-1)}.jpg`)).metadata()
    manifest[id] = { width, height, widths: sized }
  } else {
    // Only an original file exists: build the responsive set from it.
    const original = files.find((f) => f.startsWith(`${src}-original.`))
    if (!original) throw new Error(`No source found for ${id} in ${SRC}`)
    const source = path.join(SRC, original)
    const { width, height } = await sharp(source).rotate().metadata()
    const widths = [...new Set([Math.min(MIN_WIDTH, width), width])]
    for (const w of widths) {
      const resized = () => sharp(source).rotate().resize({ width: w, withoutEnlargement: true })
      await encodeIfMissing(resized(), out(id, w, 'jpg'), 'jpg')
      await encodeIfMissing(resized(), out(id, w, 'webp'), 'webp')
      await encodeIfMissing(resized(), out(id, w, 'avif'), 'avif')
    }
    manifest[id] = { width, height, widths }
  }
  console.log(`✓ ${id}  ${manifest[id].width}x${manifest[id].height}  [${manifest[id].widths.join(', ')}]`)
}

await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n')
console.log(`\n${USED.length} photos → ${path.relative(process.cwd(), OUT)}; manifest → ${path.relative(process.cwd(), MANIFEST)}`)

function out(id, w, ext) {
  return path.join(OUT, `${id}-${w}.${ext}`)
}

async function copyIfMissing(from, to) {
  if (!existsSync(to)) await copyFile(from, to)
}

async function encodeIfMissing(pipeline, to, format) {
  if (existsSync(to)) return
  if (format === 'avif') await pipeline.avif(AVIF).toFile(to)
  else if (format === 'webp') await pipeline.webp(WEBP).toFile(to)
  else await pipeline.jpeg(JPEG).toFile(to)
}
