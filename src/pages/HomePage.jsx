import { OfferCard } from '../components/sections/OfferCard.jsx'
import { SeasonCalendar } from '../components/sections/SeasonCalendar.jsx'
import { HomeHero } from '../components/sections/HomeHero.jsx'
import { Photo } from '../components/media/Picture.jsx'
import { Arrow } from '../components/ui/Arrow.jsx'
import { Reveal } from '../components/ui/Reveal.jsx'
import { SectionHead } from '../components/ui/SectionHead.jsx'
import { SITE_CONFIG } from '../config/site.js'
import { SIZES } from '../data/images.js'
import { CallLink } from '../components/ui/CallLink.jsx'
import { ContactSection } from '../features/contact/ContactSection.jsx'
import { Link } from '../router/Link.jsx'

const OFFERS = [
  {
    title: 'Weekly Gulf Coast Escape',
    // Handover placement kept; the photo is Boca Grande's lighthouse (see README).
    image: 'destination-boca-grande-lighthouse',
    alt: 'Boca Grande lighthouse at sunset over the Gulf of Mexico',
    destinationPhoto: true,
    rate: 'rate7d',
    length: '7 Days / 6 Nights',
    copy: 'Sarasota → St. Petersburg → Tampa → Boca Grande → Sarasota. The full week: a new harbor or anchorage most days, with time at anchor between.',
  },
  {
    title: 'Weekly Southbound Coastal Run',
    // Handover placement kept; the photo is the St. Petersburg waterfront (see README).
    image: 'destination-st-petersburg-marina',
    alt: 'St. Petersburg waterfront and marina from the air at sunset',
    destinationPhoto: true,
    rate: 'rate7d',
    length: '7 Days / 6 Nights',
    copy: 'Sarasota → Boca Grande and the southern Gulf Coast, running down the coast at an unhurried pace and returning to Sarasota.',
  },
  {
    title: 'St. Petersburg & Tampa Bay',
    image: 'destination-tampa',
    alt: 'Downtown Tampa skyline across the water at dusk',
    destinationPhoto: true,
    rate: 'rate6d',
    length: '6 Days / 5 Nights',
    copy: 'Two bay cities in one escape: St. Petersburg’s waterfront and galleries, then Tampa for dinner, a game or a concert.',
  },
  {
    title: 'Boca Grande Slow Week',
    image: 'superstar-official-39',
    alt: 'Aerial view on turquoise water off the Gulf Coast',
    rate: 'rate6d',
    length: '6 Days / 5 Nights',
    copy: 'Six days south of Sarasota with Boca Grande as the anchor: quiet anchorages, beach time and relaxed dining ashore.',
  },
  {
    title: 'St. Petersburg Escape',
    image: 'superstar-official-42',
    alt: 'Bow and foredeck sunpads',
    rate: 'rate5d',
    length: '5 Days / 4 Nights',
    copy: 'Sarasota to St. Petersburg and back with two full days in the city and time at anchor en route.',
  },
  {
    title: 'Tampa Escape',
    image: 'superstar-official-43',
    alt: 'Exterior profile at sunset',
    rate: 'rate5d',
    length: '5 Days / 4 Nights',
    copy: 'Sarasota to Tampa for an event weekend or destination dining, with the yacht as the party’s private address.',
  },
]

const DAY_PARTS = [
  {
    title: 'Morning',
    image: 'superstar-official-42',
    alt: 'Morning on the foredeck',
    copy: 'Breakfast aboard. A new city or anchorage outside the stateroom.',
  },
  {
    title: 'Afternoon',
    image: 'superstar-official-25',
    alt: 'Afternoon lounging on deck',
    copy: 'Coastal cruising, time at anchor, jet skis and the tender where the itinerary and conditions permit.',
  },
  {
    title: 'Evening',
    image: 'superstar-img-3109',
    alt: 'Sunset dining on the aft deck',
    copy: 'Dinner ashore or aboard, then a night in their own stateroom.',
  },
]

const STEPS = [
  ['Dates, group and destination', 'Share preferred dates (or flexibility), cruising and overnight guest counts and the destination or occasion.'],
  ['Preliminary itinerary and expense estimate', 'We confirm availability and outline the route, yacht fee, fuel estimate and other estimated expenses.'],
  ['Charter agreement', 'The charter agreement confirms the dates and applicable terms.'],
  ['Preference and menu planning', 'Guest preferences, menu plan, activities and approved floating setup are finalized with the crew.'],
  ['Embarkation', 'Guests board in Sarasota unless an alternative embarkation is quoted in the proposal.'],
]

function WaveIcon() {
  return (
    <svg className="feature-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M5 32c6-4 12-4 19 0 7-4 13-4 19 0M5 39c6-4 12-4 19 0 7-4 13-4 19 0M24 7v17m-8-8 8 8 8-8" />
    </svg>
  )
}

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <section className="spec-strip" aria-label="Lead facts">
        <div>
          <strong>{SITE_CONFIG.weeklyShort}</strong>
          <span>per week + expenses</span>
        </div>
        <div>
          <strong>8</strong>
          <span>overnight guests</span>
        </div>
        <div>
          <strong>4</strong>
          <span>en-suite staterooms</span>
        </div>
        <div>
          <strong>Gulf Coast</strong>
          <span>planned Exumas / New England 2027</span>
        </div>
      </section>

      <section className="section broker-overview" id="superyacht">
        <Reveal className="editorial-intro">
          <div className="eyebrow">THE YACHT</div>
          <h2>
            A proven Westport,
            <br />
            renewed for today.
          </h2>
          <p>
            Superstar combines the generous spaces and capable performance of the classic Westport 112 with a major
            2021–2022 refit and additional soft-goods upgrades completed in 2025–2026.
          </p>
          <p>
            Across three guest decks, she offers multiple places to dine, gather, work, relax and enjoy the water – with
            four en-suite staterooms for up to eight overnight guests.
          </p>
          <h4 aria-level={3}>At a glance</h4>
          <ul className="highlight-list">
            <li>Up to 12 cruising guests; up to 8 overnight.</li>
            <li>Four en-suite staterooms: master king, VIP queen, queen, convertible twin/king.</li>
            <li>Four-person overnight crew: captain, chief stewardess, chef and mate.</li>
            <li>Flybridge with 6-person hot tub and dining for 8.</li>
            <li>Starlink, whole-yacht audio, YouTube TV.</li>
            <li>Shooting Star 13-foot tender and two jet skis.</li>
            <li>20-knot cruise; 25-knot top speed.</li>
          </ul>
          <Link className="button" to="/yacht">
            Explore the Yacht
            <Arrow />
          </Link>
        </Reveal>
        <Photo image="superstar-official-6" alt="Main salon with spacious indoor seating" sizes={SIZES.half} />
      </section>

      <section className="section" id="destinations">
        <SectionHead
          eyebrow="CHARTER OFFERS — FIVE TO SEVEN DAYS"
          title={
            <>
              Six ways to spend
              <br />a week aboard.
            </>
          }
        >
          Superstar’s featured charters run five to seven days (four to six nights), with the full week as the main
          offering. Two to four day trips are also offered. Each offer departs Sarasota and is planned around the client’s
          dates and pace, subject to captain, weather, berth and availability. <span>{SITE_CONFIG.relocationNote}</span>
        </SectionHead>
        <div className="broker-cards">
          {OFFERS.map((offer) => (
            <OfferCard
              key={offer.title}
              image={offer.image}
              alt={offer.alt}
              destinationPhoto={offer.destinationPhoto}
              title={offer.title}
              price={SITE_CONFIG[offer.rate]}
              priceNote={`${offer.length} · Sarasota departure`}
              action={<CallLink className="textlink" label="Request this charter" cta={`offer:${offer.title}`} />}
            >
              {offer.copy}
            </OfferCard>
          ))}
        </div>
        <p className="fact-note">
          Each multi-day price is for the entire charter, not per day, and includes the yacht and full crew. Actual fuel,
          repositioning when applicable, dockage away from the home marina, provisions, gratuity and optional services are
          additional.
        </p>
        <div className="inline-actions" style={{ marginTop: 28 }}>
          <Link className="button" to="/itineraries">
            See Sample Itineraries
            <Arrow />
          </Link>
        </div>
      </section>

      <SeasonCalendar />

      <section className="section">
        <SectionHead
          eyebrow="CHARTER PARTNERSHIPS"
          title={
            <>
              Clear terms.
              <br />
              One proposal.
            </>
          }
        >
          Every inquiry receives one proposal identifying the yacht fee, itinerary, fuel estimate, menu plan, approved
          activities and estimated additional expenses before confirmation.
        </SectionHead>
        <div className="partnership-grid">
          <Reveal as="article">
            <h3>Availability</h3>
            <p>{SITE_CONFIG.centralAgentNote}</p>
            <p className="form-note broker-response">
              <span>{SITE_CONFIG.responseNote}</span> Charter contact: <span>{SITE_CONFIG.contactName}</span> ·{' '}
              <a href={`mailto:${SITE_CONFIG.operatorEmail}`}>{SITE_CONFIG.operatorEmail}</a>.
            </p>
          </Reveal>
          <Reveal as="article">
            <h3>Rates</h3>
            <p>
              <span>{SITE_CONFIG.weeklyRate}</span>. Multi-day from <span>{SITE_CONFIG.rate2d}</span> for 2 days / 1 night.
            </p>
          </Reveal>
          <Reveal as="article">
            <h3>Expenses</h3>
            <p>{SITE_CONFIG.expenseNote}</p>
          </Reveal>
          <Reveal as="article">
            <h3>Crew</h3>
            <p>
              Superstar is professionally crewed. Overnight charters carry a four-person crew: captain, chief stewardess,
              chef and mate. Chef labor is included on all overnight charters; provisions are priced separately.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section" id="seven-day-charter" style={{ background: 'var(--pale)' }}>
        <SectionHead
          eyebrow="THE WEEKLY CHARTER"
          title={
            <>
              Seven days.
              <br />
              Six nights aboard.
            </>
          }
        />
        <div className="editorial-intro">
          <h3>
            <span>{SITE_CONFIG.weeklyRate}</span>.
          </h3>
          <p>
            Primary professional charter-market rate. Up to eight overnight guests in four en-suite staterooms with a
            four-person crew including chef labor. Same base fee for the Gulf Coast loop (St. Petersburg, Tampa, Boca Grande)
            or the southbound coastal run; expenses vary with route, fuel, provisioning and dockage. Boarding{' '}
            <span>{SITE_CONFIG.boardingTime}</span>; disembarkation <span>{SITE_CONFIG.disembarkTime}</span>.
          </p>
        </div>
        <div className="day-grid">
          {DAY_PARTS.map((part) => (
            <Reveal as="article" key={part.title}>
              <Photo image={part.image} alt={part.alt} sizes={SIZES.dayGrid} />
              <div className="day-title">
                <h3>{part.title}</h3>
              </div>
              <p>{part.copy}</p>
            </Reveal>
          ))}
        </div>
        <div className="every-day">
          <h3>A sample rhythm</h3>
          <p>
            Not a fixed route. The proposal identifies the itinerary, fuel estimate, menu plan and approved activities before
            confirmation.
          </p>
        </div>
      </section>

      <section className="section broker-overview">
        <Photo image="superstar-official-25" alt="Guests gathering aboard" sizes={SIZES.half} />
        <Reveal className="editorial-intro">
          <h2>
            Multi-day escapes,
            <br />
            two to eight days.
          </h2>
          <p>
            A multi-day escape gives the party continuous private use of the yacht, an evening at the destination, a night
            in their own stateroom, breakfast aboard and another day to enjoy the journey.
          </p>
          <h4 aria-level={3}>Pricing, two to eight days</h4>
          <ul className="highlight-list">
            <li>
              Whole-charter prices from <span>{SITE_CONFIG.rate2d}</span> (2 days / 1 night) to{' '}
              <span>{SITE_CONFIG.rate7d}</span> (7 days / 6 nights).
            </li>
            <li>
              Yacht and full crew included; fuel, repositioning, outside dockage, provisions, gratuity and optional services
              additional.
            </li>
            <li>
              Charters under five days: call Brian, <a href={`tel:${SITE_CONFIG.phoneTel}`}>{SITE_CONFIG.phoneDisplay}</a>.
            </li>
          </ul>
          <Link className="textlink" to="/rates#charter-options">
            See full multi-day pricing
            <Arrow />
          </Link>
        </Reveal>
      </section>

      <section className="section" style={{ background: 'var(--pale)' }}>
        <SectionHead
          eyebrow="THE PROPOSAL PROCESS"
          title={
            <>
              From client brief
              <br />
              to confirmed charter.
            </>
          }
        />
        <ol className="planning-list">
          {STEPS.map(([title, copy], index) => (
            <Reveal as="li" key={title}>
              <span className="step-number">{String(index + 1).padStart(2, '0')}.</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </Reveal>
          ))}
        </ol>
        <CallLink label="Request Current Availability" cta="proposal-process" />
      </section>

      <section className="section navy-section">
        <SectionHead
          eyebrow="WHY MULTI-DAY"
          title={
            <>
              More time to make
              <br />
              the journey theirs.
            </>
          }
        />
        <div className="editorial-intro">
          <p>The yacht remains the party’s private address between destinations.</p>
          <p>
            The effective daily yacht fee declines as the stay becomes longer, while each itinerary is quoted around its
            actual route, fuel, provisioning and dockage.
          </p>
        </div>
        <div className="why-grid">
          <Reveal as="article">
            <WaveIcon />
            <h3>Continuous private use.</h3>
            <p>No re-boarding, no second charter day to arrange.</p>
          </Reveal>
          <Reveal as="article">
            <WaveIcon />
            <h3>A night in their own stateroom.</h3>
            <p>Four en-suite staterooms for up to eight guests.</p>
          </Reveal>
          <Reveal as="article">
            <WaveIcon />
            <h3>A declining daily fee.</h3>
            <p>
              From <span>{SITE_CONFIG.rate2d}</span> for 2 days / 1 night to <span>{SITE_CONFIG.rate7d}</span> for 7 days /
              6 nights.
            </p>
          </Reveal>
          <Reveal as="article">
            <WaveIcon />
            <h3>Quoted around the real route.</h3>
            <p>Fuel, dockage and provisioning are estimated for the actual itinerary.</p>
          </Reveal>
        </div>
        <a className="button" href="#seven-day-charter">
          Explore the Weekly Charter
          <Arrow />
        </a>
      </section>

      <section className="closing">
        <Photo image="superstar-official-39" alt="On turquoise water off Florida’s Gulf Coast" sizes={SIZES.fullBleed} />
        <div className="closing-copy">
          <h2>Request current availability.</h2>
          <p>
            Share dates, party size and destination. We confirm availability and provide a proposal showing the yacht fee
            and estimated additional expenses.
          </p>
          <div className="inline-actions">
            <CallLink label="Request Current Availability" cta="home-closing" />
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  )
}
