import { SITE_CONFIG } from '../../config/site.js'

const RATES = [
  ['8 days / 7 nights', 'rate8d'],
  ['7 days / 6 nights', 'rate7d'],
  ['6 days / 5 nights', 'rate6d'],
  ['5 days / 4 nights', 'rate5d'],
  ['4 days / 3 nights', 'rate4d'],
  ['3 days / 2 nights', 'rate3d'],
  ['2 days / 1 night', 'rate2d'],
]

/** "Rates and terms." table (#broker-terms), shared by the rates and terms pages. */
export function RatesTermsSection() {
  return (
    <section className="section" id="broker-terms">
      <div className="eyebrow">CHARTER TERMS</div>
      <h2>Rates and terms.</h2>
      <div style={{ overflowX: 'auto', margin: '28px 0' }}>
        <table className="spec-table">
          <thead>
            <tr>
              <th>Duration</th>
              <th>Yacht fee</th>
            </tr>
          </thead>
          <tbody>
            {RATES.map(([duration, key]) => (
              <tr key={key}>
                <th scope="row">{duration}</th>
                {key === 'rate8d' ? (
                  <td>
                    <span>{SITE_CONFIG.rate8d}</span> <small>(proposed; subject to confirmation)</small>
                  </td>
                ) : (
                  <td>{SITE_CONFIG[key]}</td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Applicable taxes and expenses are additional. The eight-day yacht fee is proposed and subject to confirmation in
        the charter proposal.
      </p>
    </section>
  )
}
