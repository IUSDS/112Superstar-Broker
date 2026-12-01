import { SIZES } from '../../data/images.js'
import { Picture } from '../media/Picture.jsx'

/**
 * Inner-page hero (design `.hero.subhero`): full-bleed photo, shade, and copy
 * anchored bottom-left. The photo is the page's LCP element, so it loads with
 * priority and never fades.
 */
export function SubHero({ image = 'superstar-official-39', alt, eyebrow, title, intro, lead, action }) {
  return (
    <section className="hero subhero">
      <Picture image={image} alt={alt} sizes={SIZES.fullBleed} className="hero-photo" priority />
      <div className="hero-shade" />
      <div className="hero-content">
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
        <div className="hero-bottom">
          <p>{lead}</p>
          {action}
        </div>
      </div>
    </section>
  )
}
