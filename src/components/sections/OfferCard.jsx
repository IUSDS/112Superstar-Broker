import { SIZES } from '../../data/images.js'
import { Photo } from '../media/Picture.jsx'
import { Reveal } from '../ui/Reveal.jsx'

/**
 * Card in a `.broker-cards` grid: photo, title, optional whole-charter price and
 * copy, plus an action (link or inquiry trigger).
 */
export function OfferCard({ image, alt, destinationPhoto = false, title, price, priceNote, children, action }) {
  return (
    <Reveal as="article">
      <Photo
        image={image}
        alt={alt}
        sizes={SIZES.thirds}
        pictureClassName={destinationPhoto ? 'destination-photo' : 'responsive-photo'}
      />
      <h3>{title}</h3>
      {price && (
        <p className="package-price">
          <b style={{ fontWeight: 'inherit' }}>{price}</b>
          <span style={{ display: 'block', marginLeft: 0 }}>{priceNote}</span>
        </p>
      )}
      <p>{children}</p>
      {action}
    </Reveal>
  )
}
