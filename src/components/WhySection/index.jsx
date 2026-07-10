import { REASONS } from '../../constants/data.jsx';

export function WhySection() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <p className="section-label">Why Semantix Labs</p>
          <h2>Why Organizations Choose Semantix Labs</h2>
        </div>

        <div className="why-grid">
          {REASONS.map((item) => (
            <div className="why-card" key={item.title}>
              <div className="check-icon">✓</div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
