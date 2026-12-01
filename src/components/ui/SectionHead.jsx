import { Reveal } from './Reveal.jsx'

/** Eyebrow + heading on the left, optional intro paragraph on the right. */
export function SectionHead({ eyebrow, title, children }) {
  return (
    <Reveal className="section-head">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h2>{title}</h2>
      </div>
      <p>{children}</p>
    </Reveal>
  )
}
