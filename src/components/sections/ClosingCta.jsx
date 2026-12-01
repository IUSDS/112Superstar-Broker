import { SIZES } from '../../data/images.js'
import { Photo } from '../media/Picture.jsx'
import { CallLink } from '../ui/CallLink.jsx'

/** Full-bleed closing banner "A closer look." used on the yacht and gallery pages. */
export function ClosingCta({ image, alt }) {
  return (
    <section className="closing compact-closing">
      <Photo image={image} alt={alt} sizes={SIZES.fullBleed} />
      <div className="closing-copy">
        <div className="eyebrow">FOR YOUR NEXT CLIENT CHARTER</div>
        <h2>
          A closer look.
          <br />A better-informed proposal.
        </h2>
        <p>
          Share your client’s dates, guest count and preferred experience. Request availability and a charter proposal
          for your brief.
        </p>
        <CallLink label="Request Current Availability" cta="closing" />
      </div>
    </section>
  )
}
