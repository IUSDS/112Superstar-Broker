import { useRef, useState } from 'react'
import { SITE_CONFIG } from '../../config/site.js'
import { imageUrl, SIZES } from '../../data/images.js'
import { useReducedMotion } from '../../hooks/useMediaState.js'
import { Link } from '../../router/Link.jsx'
import { Picture } from '../media/Picture.jsx'
import { Arrow } from '../ui/Arrow.jsx'
import { CallLink } from '../ui/CallLink.jsx'

const POSTER = 'superstar-official-39'

/**
 * Overview hero. The responsive photo is always rendered first (fast LCP, the
 * same frame as the film's poster). When SITE_CONFIG.heroFilmUrl is set and the
 * visitor allows motion, the muted film plays over it with a play/pause control.
 */
export function HomeHero() {
  const reducedMotion = useReducedMotion()
  const showFilm = Boolean(SITE_CONFIG.heroFilmUrl) && !reducedMotion

  return (
    <section className="hero">
      <Picture image={POSTER} alt="Aerial view on turquoise water with guests on the bow" sizes={SIZES.fullBleed} className="hero-photo" priority />
      {showFilm && <HeroFilm />}
      <div className="hero-shade" />
      <div className="hero-content">
        <div className="eyebrow">112-FOOT WESTPORT</div>
        <h1>M/Y Superstar.</h1>
        <p>Superstar is a U.S.-flagged motor yacht, chartering from Florida&apos;s Gulf Coast.</p>
        <div className="hero-bottom">
          <p>
            A professionally crewed U.S.-flagged charter yacht for up to eight overnight guests in four en-suite staterooms.
            Florida Gulf Coast home base, with planned Summer 2027 availability in the Exumas and New England.{' '}
            <span>{SITE_CONFIG.weeklyRate}</span>.
          </p>
          <div className="hero-actions">
            <CallLink label="Request Current Availability" cta="home-hero" />
            <Link className="textlink" to="/yacht">
              Explore the Yacht
              <Arrow />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function HeroFilm() {
  const video = useRef(null)
  const [ready, setReady] = useState(false)
  const [paused, setPaused] = useState(false)

  const toggle = () => {
    const film = video.current
    if (film.paused) film.play().catch(() => {})
    else film.pause()
  }

  return (
    <>
      <video
        ref={video}
        className="hero-photo"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={imageUrl(POSTER, 1800)}
        aria-label="M/Y Superstar yacht film"
        onLoadedData={() => setReady(true)}
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
      >
        <source src={SITE_CONFIG.heroFilmUrl} type="video/mp4" />
      </video>
      <button
        type="button"
        className="film-control"
        hidden={!ready}
        aria-label={paused ? 'Play background film' : 'Pause background film'}
        onClick={toggle}
      >
        {paused ? 'Play film' : 'Pause film'}
      </button>
    </>
  )
}
