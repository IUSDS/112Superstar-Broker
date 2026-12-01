import { SubHero } from '../components/sections/Hero.jsx'
import { OfferCard } from '../components/sections/OfferCard.jsx'
import { RatesTermsSection } from '../components/sections/RatesTable.jsx'
import { SeasonCalendar } from '../components/sections/SeasonCalendar.jsx'
import { Arrow } from '../components/ui/Arrow.jsx'
import { SectionHead } from '../components/ui/SectionHead.jsx'
import { SITE_CONFIG } from '../config/site.js'
import { CallLink } from '../components/ui/CallLink.jsx'
import { ContactSection } from '../features/contact/ContactSection.jsx'

const CARD_COPY =
  'Yacht and full four-person crew included. From St. Petersburg, Tampa or Boca Grande: relocation fee applies — quoted on request.'

const PACKAGES = [
  { title: '8 Days / 7 Nights', rate: 'rate8d', note: 'proposed yacht fee · Sarasota departure', image: 'superstar-official-43', alt: 'Exterior profile at sunset' },
  { title: '7 Days / 6 Nights', rate: 'rate7d', note: 'whole charter · Sarasota departure', image: 'superstar-official-43', alt: 'Exterior profile at sunset' },
  { title: '6 Days / 5 Nights', rate: 'rate6d', note: 'whole charter · Sarasota departure', image: 'superstar-img-1001', alt: 'Six-person hot tub on the flybridge' },
  { title: '5 Days / 4 Nights', rate: 'rate5d', note: 'whole charter · Sarasota departure', image: 'superstar-official-42', alt: 'Bow and foredeck sunpads from above' },
  { title: '2 Days / 1 Night', rate: 'rate2d', note: 'whole charter · Sarasota departure', image: 'superstar-official-39', alt: 'Aerial view on turquoise water' },
  { title: '3 Days / 2 Nights', rate: 'rate3d', note: 'whole charter · Sarasota departure', image: 'superstar-official-6', alt: 'Main salon lounge seating' },
  { title: '4 Days / 3 Nights', rate: 'rate4d', note: 'whole charter · Sarasota departure', image: 'superstar-img-1008', alt: 'Flybridge lounge with bar and helm' },
]

const BRIEF_STEPS = [
  ['01 / THE BRIEF', 'Dates & guests', 'Share preferred dates, duration, cruising and overnight guest counts (up to 12 cruising; up to 8 overnight).'],
  ['02 / THE EXPERIENCE', 'Route & preferences', 'Outline cruising areas, dining preferences, water activities and special occasions.'],
  ['03 / THE ARRANGEMENT', 'Availability & terms', 'Request a proposal covering the yacht fee, inclusions, estimated additional expenses and applicable charter terms.'],
]

export default function RatesPage() {
  return (
    <>
      <SubHero
        alt="112-foot Westport motor yacht on Florida’s Gulf Coast"
        eyebrow="CHARTER DETAILS"
        title={
          <>
            Charter rates,
            <br />
            two to eight days.
          </>
        }
        lead="Whole-charter pricing for multi-day Gulf Coast escapes and planned Summer 2027 weeks. Yacht and full crew included; expenses additional."
        action={
          <a className="button" href="#charter-options">
            See multi-day pricing
            <Arrow />
          </a>
        }
      />

      <section className="section" id="charter-options">
        <SectionHead
          eyebrow="MULTI-DAY CHARTER PRICING"
          title={
            <>
              Five to seven days, with the full week as the primary offering.
              <br />
              Two to four days also available.
            </>
          }
        >
          <span>{SITE_CONFIG.relocationNote}</span>
        </SectionHead>
        <div className="broker-cards">
          {PACKAGES.map((pkg) => (
            <OfferCard
              key={pkg.title}
              image={pkg.image}
              alt={pkg.alt}
              title={pkg.title}
              price={SITE_CONFIG[pkg.rate]}
              priceNote={pkg.note}
              action={<CallLink className="textlink" label="Request proposal" cta={`rate:${pkg.title}`} />}
            >
              {CARD_COPY}
            </OfferCard>
          ))}
        </div>
        <p className="fact-note">
          The eight-day rate of $69,990 is proposed and subject to confirmation. Each multi-day price is for the entire
          charter, not per day, and includes the yacht and full crew. Actual fuel, repositioning when applicable, dockage
          away from the home marina, provisions, gratuity and optional services are additional.
        </p>
        <p className="fact-note">{SITE_CONFIG.expenseNote}</p>
      </section>

      <SeasonCalendar />

      <section className="section navy-section">
        <SectionHead
          eyebrow="BUILDING THE PROPOSAL"
          title={
            <>
              From client brief
              <br />
              to charter details.
            </>
          }
        />
        <div className="broker-steps">
          {BRIEF_STEPS.map(([number, title, copy]) => (
            <article key={number}>
              <span className="number">{number}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <ContactSection />
      <RatesTermsSection />
    </>
  )
}
