import { useLayoutEffect, useRef, useState } from 'react'
import { altText, getImage, imageUrl, SIZES, srcSet } from '../../data/images.js'

/**
 * Responsive photo: AVIF → WebP → JPEG with srcset/sizes, intrinsic width/height
 * (no layout shift) and the brand alt-text convention applied automatically.
 *
 * - `alt` is the plain description; it is rendered as `112 Westport - Superstar - {alt}`.
 * - `priority` is for the above-the-fold hero (LCP): eager + high fetch priority,
 *   and no fade-in so it paints as early as possible.
 * - `eager` loads immediately but keeps the fade-in (e.g. the lightbox).
 * - Other images lazy-load. After hydration, an image still downloading is marked
 *   data-state="loading" (shows the shimmer shell, see app.css) and fades in on load.
 */
export function Picture({
  image,
  alt,
  sizes = SIZES.half,
  className,
  pictureClassName = 'responsive-photo',
  priority = false,
  eager = false,
}) {
  const { width, height, widths } = getImage(image)
  const ref = useRef(null)
  const [state, setState] = useState(undefined)

  useLayoutEffect(() => {
    const img = ref.current
    if (priority || !img) return
    if (img.complete && img.naturalWidth > 0) return
    setState('loading')
  }, [priority, image])

  const settle = () => setState((s) => (s === 'loading' ? 'loaded' : s))

  return (
    <picture className={pictureClassName}>
      <source type="image/avif" srcSet={srcSet(image, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(image, 'webp')} sizes={sizes} />
      <img
        ref={ref}
        className={className}
        src={imageUrl(image, widths.at(-1))}
        srcSet={srcSet(image, 'jpg')}
        sizes={sizes}
        width={width}
        height={height}
        alt={altText(alt)}
        loading={priority || eager ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding={priority ? 'sync' : 'async'}
        data-state={state}
        onLoad={settle}
        onError={settle}
      />
    </picture>
  )
}

/** The design's `.photo` frame with a picture inside. */
export function Photo({ className, ...picture }) {
  return (
    <div className={className ? `photo ${className}` : 'photo'}>
      <Picture {...picture} />
    </div>
  )
}
