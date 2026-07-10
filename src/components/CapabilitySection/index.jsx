import { CAPABILITIES } from '../../constants/data.jsx';

export function CapabilitySection() {
  return (
    <section className="section" id="capabilities">
      <div className="container">
        <div className="section-head">
          <p className="section-label">Our Core Capabilities</p>
          <h2>Core AI Capabilities</h2>
        </div>

        <div className="card-grid capability-grid">
          {CAPABILITIES.map((item) => (
            <div
              className={`info-card capability-card ${item.color}`}
              key={item.title}
            >
              <div className="icon-wrap">{item.icon}</div>
              <h3>{item.title}</h3>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
