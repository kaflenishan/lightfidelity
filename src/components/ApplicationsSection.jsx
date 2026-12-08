import { APPLICATIONS } from '../data/lifiData';

export default function ApplicationsSection() {
  return (
    <section id="applications" className="section">
      <div className="container">
        <div className="section__header">
          <span className="section__kicker">Real-World Uses</span>
          <h2 className="section__title">Where Li-Fi Solves What Wi-Fi Cannot</h2>
          <p className="section__lead">
            Visible light communication opens up environments where radio frequencies are banned,
            unsafe, congested, or physically insecure.
          </p>
        </div>

        <div className="apps-grid">
          {APPLICATIONS.map((app) => (
            <article key={app.id} className="app-card">
              <div>
                <div className="app-card__tag">{app.tag}</div>
                <h3 className="app-card__title">{app.title}</h3>
                <p className="app-card__desc">{app.description}</p>
              </div>
              <div className="app-card__metric">{app.metric}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
