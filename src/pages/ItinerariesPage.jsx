import { SubHero } from '../components/sections/Hero.jsx'
import { Photo } from '../components/media/Picture.jsx'
import { Arrow } from '../components/ui/Arrow.jsx'
import { Reveal } from '../components/ui/Reveal.jsx'
import { SectionHead } from '../components/ui/SectionHead.jsx'
import { SITE_CONFIG } from '../config/site.js'
import { SIZES } from '../data/images.js'
import { CallLink } from '../components/ui/CallLink.jsx'

const GULF_COAST_WEEK = [
  [
    'Day 1',
    'Sarasota',
    <>
      Board at <span>{SITE_CONFIG.boardingTime}</span>. Welcome aboard, safety briefing, lunch underway and a first anchorage
      off the Sarasota coast. Jet skis and FunChill lounge out, conditions permitting.
    </>,
  ],
  [
    'Day 2',
    'To St. Petersburg',
    'Breakfast aboard, morning cruise north. Afternoon on the St. Petersburg waterfront — galleries, museums, the pier. Dinner ashore or aboard.',
  ],
  [
    'Day 3',
    'St. Petersburg',
    'A full day in the city or at anchor nearby. Paddleboard and kayak in the morning; chef-prepared dinner aboard.',
  ],
  ['Day 4', 'To Tampa', 'Cruise into Tampa Bay. Evening ashore — a game, a concert or a destination dinner — then back to the yacht.'],
  ['Day 5', 'Tampa to Boca Grande', 'Long cruising day south along the coast with lunch underway. Evening at anchor off Boca Grande.'],
  ['Day 6', 'Boca Grande', 'Beach time, tender runs and water activities. Relaxed dinner ashore in Boca Grande.'],
  [
    'Day 7',
    'Return to Sarasota',
    <>
      Breakfast aboard, morning cruise home. Disembark at <span>{SITE_CONFIG.disembarkTime}</span>.
    </>,
  ],
]

function WeekEyebrow() {
  return (
    <div className="eyebrow">
      7 DAYS / 6 NIGHTS — <span>{SITE_CONFIG.rate7d}</span>
    </div>
  )
}

export default function ItinerariesPage() {
  return (
    <>
      <SubHero
        alt="112-foot Westport motor yacht on Florida’s Gulf Coast"
        eyebrow="SAMPLE ITINERARIES"
        title={
          <>
            How a week aboard
            <br />
            can be spent.
          </>
        }
        lead="Sample seven-day routes on Florida’s Gulf Coast. Every itinerary is confirmed in the proposal around the client’s dates, pace and the captain’s judgement of conditions."
        action={
          <a className="button" href="#week">
            The Gulf Coast week
            <Arrow />
          </a>
        }
      />

      <section className="section broker-overview" id="week">
        <Reveal className="editorial-intro">
          <WeekEyebrow />
          <h2>
            The Gulf Coast
            <br />
            week.
          </h2>
          <p>
            Sarasota → St. Petersburg → Tampa → Boca Grande → Sarasota. A new harbor or anchorage most days, with time at
            anchor between.
          </p>
          <ul className="day-list">
            {GULF_COAST_WEEK.map(([day, place, copy]) => (
              <li key={day}>
                <strong>
                  {day}
                  <br />
                  <span style={{ color: 'var(--muted)', fontWeight: 400 }}>{place}</span>
                </strong>
                <p>{copy}</p>
              </li>
            ))}
          </ul>
          <CallLink label="Request this week" cta="itinerary:Gulf Coast week" />
        </Reveal>
        {/* Handover placement kept; the photo is Boca Grande's lighthouse (see README). */}
        <Photo
          image="destination-boca-grande-lighthouse"
          alt="Boca Grande lighthouse at sunset over the Gulf of Mexico"
          sizes={SIZES.half}
          pictureClassName="destination-photo"
        />
      </section>

      <section className="section broker-overview" style={{ background: 'var(--pale)' }}>
        {/* Handover placement kept; the photo is the St. Petersburg waterfront (see README). */}
        <Photo
          image="destination-st-petersburg-marina"
          alt="St. Petersburg waterfront and marina from the air at sunset"
          sizes={SIZES.half}
          pictureClassName="destination-photo"
        />
        <Reveal className="editorial-intro">
          <WeekEyebrow />
          <h2>
            The southbound
            <br />
            coastal run.
          </h2>
          <p>
            Sarasota south to Boca Grande and the southern Gulf Coast at an unhurried pace, with more nights at anchor and
            fewer city stops. Beach mornings, tender runs, long lunches and quiet evenings aboard.
          </p>
          <CallLink label="Request this week" cta="itinerary:Southbound coastal run" />
        </Reveal>
      </section>

      <section className="section">
        <SectionHead
          eyebrow="A DAY ABOARD"
          title={
            <>
              Activities on
              <br />a charter week.
            </>
          }
        >
          Water activities, equipment and tender operations are subject to the itinerary, location, weather and captain
          approval.
        </SectionHead>
        <div className="why-grid">
          <Reveal as="article">
            <h3>On the water</h3>
            <p>Two jet skis, 11-foot FunChill floating lounge, paddleboard and inflatable kayak.</p>
          </Reveal>
          <Reveal as="article">
            <h3>The tender</h3>
            <p>Shooting Star, a 13-foot tender, for beach landings and transfers.</p>
          </Reveal>
          <Reveal as="article">
            <h3>Dining</h3>
            <p>
              Chef-prepared meals aboard — aft deck, salon or flybridge — or dinner ashore in St. Petersburg, Tampa or Boca
              Grande.
            </p>
          </Reveal>
          <Reveal as="article">
            <h3>Timings</h3>
            <p>
              Boarding <span>{SITE_CONFIG.boardingTime}</span>; disembarkation <span>{SITE_CONFIG.disembarkTime}</span>.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
