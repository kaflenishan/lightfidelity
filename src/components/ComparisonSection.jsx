import { COMPARISON_ROWS } from '../data/lifiData';

export default function ComparisonSection() {
  return (
    <section id="comparison" className="section" style={{ paddingTop: 24 }}>
      <div className="container">
        <div className="section__header">
          <span className="section__kicker">Technical Comparison</span>
          <h2 className="section__title">Li-Fi vs. Traditional Wi-Fi</h2>
          <p className="section__lead">
            Li-Fi complements Wi-Fi rather than replacing it everywhere—delivering ultra-dense,
            RF-free optical links wherever light already shines.
          </p>
        </div>

        <div className="compare-table-wrap">
          <table className="compare-table">
            <thead>
              <tr>
                <th>Specification</th>
                <th>Li-Fi (Optical)</th>
                <th>Wi-Fi (Radio Frequency)</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature}>
                  <td>
                    <strong>{row.feature}</strong>
                  </td>
                  <td className="compare-table__lifi">{row.lifi}</td>
                  <td className="compare-table__wifi">{row.wifi}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
