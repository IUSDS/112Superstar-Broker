import { SITE_CONFIG } from '../../config/site.js'
import { CallLink } from '../ui/CallLink.jsx'
import { Reveal } from '../ui/Reveal.jsx'
import { SectionHead } from '../ui/SectionHead.jsx'

const SEASONS = [
  {
    title: 'The Exumas',
    note: <span>{SITE_CONFIG.exumasWindow}</span>,
    weeks: [
      ['Week 1', 'Jun 13–21, 2027 · Not Available'],
      ['Week 2', 'Jun 24–30, 2027'],
      ['Week 3', `Jul 3–9, 2027 · ${SITE_CONFIG.rateHolidayWeek} · Available`],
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
      ['Early August', 'Aug 4–17, 2027 · Not Available'],
      ['Late August', 'Aug 20–26, 2027 · Not Available'],
      ['Short charter', 'Aug 28–30, 2027 · 3 days / 2 nights · Available'],
      ['Holiday week', `Sep 2–8, 2027 · ${SITE_CONFIG.rateHolidayWeek} · Available`],
    ],
    cta: 'Register interest — New England',
  },
  {
    title: 'Positioning cruises',
    note: 'One-way weeks as Superstar moves between seasons. Same weekly fee; ports differ.',
    weeks: [
      ['Gulf Coast one-way', 'Jun 3–9, 2027 · Sarasota to Miami through the Keys'],
      ['East Coast one-way', 'Sep 27–Oct 3, 2027 · Jacksonville to Fort Lauderdale · Available'],
      ['Return one-way', 'Oct 8–14, 2027 · Miami to Sarasota through the Keys · Available'],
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
        Unless noted, each week is <span>{SITE_CONFIG.weeklyRate}</span>. Dates marked Not Available cannot be booked.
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
