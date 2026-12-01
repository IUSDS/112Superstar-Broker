import { ClosingCta } from '../components/sections/ClosingCta.jsx'
import { SubHero } from '../components/sections/Hero.jsx'
import { OfferCard } from '../components/sections/OfferCard.jsx'
import { Photo } from '../components/media/Picture.jsx'
import { Arrow } from '../components/ui/Arrow.jsx'
import { SectionHead } from '../components/ui/SectionHead.jsx'
import { SIZES } from '../data/images.js'
import { Link } from '../router/Link.jsx'

const SPECIFICATIONS = [
  ['Builder / model', 'Westport Yachts / Westport 112'],
  ['Built / refit', '2001 / major refit 2021–2022; soft-goods upgrades 2025–2026'],
  ['Length / beam / draft', '112 ft / 23 ft / 5 ft 6 in'],
  ['Gross tonnage', '195 GT ITC'],
  ['Engines', 'Twin MTU 16V2000 diesel'],
  ['Cruising / top speed', '20 knots / 25 knots'],
  ['Tender', 'Shooting Star – 13-foot tender, 50 hp outboard; use subject to captain'],
  [
    'Water activities',
    'Two jet skis, 11-foot FunChill, paddleboard, noodles, inflatable kayak; modular picnic table/awning/jet-ski platform by duration and conditions',
  ],
]

const ACCOMMODATION = [
  ['Guests', '12 cruising / 8 overnight'],
  ['Guest staterooms', '4 en-suite'],
  ['Master suite', 'Full-beam king'],
  ['Forward VIP', 'Queen, en-suite'],
  ['Guest stateroom', 'Queen, en-suite'],
  ['Convertible stateroom', 'Twin / king, en-suite'],
  ['Overnight crew', '4 in 3 crew cabins – captain, chief stewardess, chef and mate'],
  ['Connectivity & comfort', 'Starlink, whole-yacht audio, YouTube TV; electric blinds; individual HVAC in every guest stateroom'],
]

const SPACES = [
  {
    title: 'Flybridge lounge',
    image: 'superstar-img-1008',
    alt: 'Flybridge lounge with bar and helm',
    copy: 'Expandable dining for 8, a 5-seat bar, TV, dimmable lighting and freestanding lounge furniture.',
    link: 'See the spaces',
  },
  {
    title: 'Flybridge hot tub',
    image: 'superstar-img-1001',
    alt: 'Six-person hot tub on the flybridge',
    copy: 'A 6-person hot tub/sunpad on the flybridge.',
    link: 'View gallery',
  },
  {
    title: 'Bow sunpads',
    image: 'superstar-official-42',
    alt: 'Foredeck lounging on the bow sunpads',
    copy: 'Forward seating and sunpads. The aft deck adds dining for 8, a wet bar, outdoor TV and removable side shades.',
    link: 'Explore the yacht',
  },
]

function SpecTable({ rows }) {
  return (
    <table className="spec-table">
      <tbody>
        {rows.map(([label, value]) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            <td>{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default function YachtPage() {
  return (
    <>
      <SubHero
        alt="112-foot Westport motor yacht on Florida’s Gulf Coast"
        eyebrow="THE YACHT"
        title={
          <>
            A proven Westport,
            <br />
            renewed for today.
          </>
        }
        intro="Superstar is a U.S.-flagged motor yacht, chartering from Florida's Gulf Coast."
        lead="Review the principal dimensions, accommodation and onboard spaces for your client’s charter brief."
        action={
          <a className="button" href="#specifications">
            View specifications
            <Arrow />
          </a>
        }
      />

      <section className="section" id="specifications">
        <SectionHead
          eyebrow="PRINCIPAL PARTICULARS"
          title={
            <>
              The details that
              <br />
              shape the experience.
            </>
          }
        />
        <div className="broker-details">
          <div>
            <h3>Yacht specifications</h3>
            <SpecTable rows={SPECIFICATIONS} />
          </div>
          <div>
            <h3>Accommodation &amp; crew</h3>
            <SpecTable rows={ACCOMMODATION} />
          </div>
        </div>
        <p className="fact-note">
          Specifications are provided in good faith. Confirm current configuration and charter particulars with the charter
          team before contracting.
        </p>
      </section>

      <section className="dining">
        <Photo image="superstar-official-6" alt="Main salon lounge seating" sizes={SIZES.dining} />
        <div className="dining-copy">
          <div className="eyebrow">INTERIOR SPACES</div>
          <h2>
            Room for the
            <br />
            whole party.
          </h2>
          <p>
            Main salon with a built-in bar and six movable chairs, two custom sofas, a dining table for eight, pop-up TV and
            surround sound. The country galley seats eight.
          </p>
          <div className="dining-lines">
            <p>Main salon: dining table for 8</p>
            <p>Country galley: seating for 8</p>
            <p>Four en-suite staterooms</p>
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHead
          eyebrow="OPEN-AIR LIVING"
          title={
            <>
              More room.
              <br />
              More ways to unwind.
            </>
          }
        />
        <div className="broker-cards">
          {SPACES.map((space) => (
            <OfferCard
              key={space.title}
              image={space.image}
              alt={space.alt}
              title={space.title}
              action={
                <Link className="textlink" to="/gallery">
                  {space.link}
                  <Arrow />
                </Link>
              }
            >
              {space.copy}
            </OfferCard>
          ))}
        </div>
      </section>

      <ClosingCta image="superstar-official-39" alt="Westport motor yacht on turquoise water" />
    </>
  )
}
