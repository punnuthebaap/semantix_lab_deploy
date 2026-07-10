import { INDUSTRIES } from '../../constants/data.jsx';

export function IndustrySection() {
  return (
    <section className="section section-light">
      <div className="container">
        <div className="section-head">
          <p className="section-label">Industries We Focus On</p>
          <h2>Focused on High-Impact Operational Transformation</h2>
        </div>

        <div className="card-grid industries-grid">
          {INDUSTRIES.map((item) => (
            <div
              className={`info-card industry-card ${item.color}`}
              key={item.title}
            >
              <div className="industry-top">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
