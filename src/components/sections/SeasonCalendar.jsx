import { SITE_CONFIG } from '../../config/site.js'
import { CallLink } from '../ui/CallLink.jsx'
import { Reveal } from '../ui/Reveal.jsx'
import { SectionHead } from '../ui/SectionHead.jsx'

const SEASONS = [
  {
    title: 'The Exumas',
    note: <span>{SITE_CONFIG.exumasWindow}</span>,
    weeks: [
      ['Week 1', 'Jun 15–21, 2027'],
      ['Week 2', 'Jun 24–30, 2027'],
      ['Week 3', 'Jul 3–9, 2027'],
      ['Week 4', 'Jul 12–18, 2027'],
      ['Week 5', 'Jul 21–27, 2027'],
    ],
    cta: 'Register interest — Exumas',
  },
  {
    title: 'New England',
    note: (
      <>
        <span>{SITE_CONFIG.newEnglandWindow}</span>. Newport, Martha’s Vineyard, Nantucket and the Hamptons.
      </>
    ),
    weeks: [
      ['Week 1', 'Aug 15–21, 2027'],
      ['Week 2', 'Aug 24–30, 2027'],
      ['Week 3', 'Sep 2–8, 2027'],
    ],
    cta: 'Register interest — New England',
  },
  {
    title: 'Positioning cruises',
    note: 'One-way weeks as Superstar moves between seasons. Same weekly fee; ports differ.',
    weeks: [
      ['Gulf Coast one-way', 'Jun 4–10, 2027 · Sarasota through the Keys to Miami'],
      ['Coastal cruise', 'Sep 10–16, 2027 · New England down the East Coast'],
      ['Coastal cruise', 'Sep 19–25, 2027 · Down the east coast of Florida'],
      ['Return cruise', 'Sep 28–Oct 4, 2027 · Miami or the Keys to Sarasota'],
    ],
    cta: 'Register interest — cruises',
  },
]

/** 2027 seasonal calendar (#summer-2027). "Register interest" calls the charter line. */
export function SeasonCalendar() {
  return (
    <section className="section" id="summer-2027" style={{ background: 'var(--pale)' }}>
      <SectionHead
        eyebrow="2027 SEASONAL CALENDAR"
        title={
          <>
            Choose a<br />
            charter week.
          </>
        }
      >
        Each week is 7 days / 6 nights, <span>{SITE_CONFIG.weeklyRate}</span>. Only bookable charter weeks are listed.
      </SectionHead>
      <div className="season-grid">
        {SEASONS.map((season) => (
          <Reveal as="article" key={season.title}>
            <h3>{season.title}</h3>
            <p className="fact-note" style={{ marginTop: 8 }}>
              {season.note}
            </p>
            <ul className="season-weeks">
              {season.weeks.map(([label, dates]) => (
                <li key={dates}>
                  <strong>{label}</strong>
                  <span>{dates}</span>
                </li>
              ))}
            </ul>
            <CallLink label={season.cta} cta={`register-interest:${season.title}`} />
          </Reveal>
        ))}
      </div>
      <p className="fact-note">Seasonal itineraries and berths are subject to final confirmation. Confirm the exact week when you call.</p>
    </section>
  )
}
