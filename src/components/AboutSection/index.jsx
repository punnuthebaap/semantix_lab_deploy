export function AboutSection() {
  return (
    <section className="section about-section" id="insights">
      <div className="container about-grid">
        <div>
          <p className="section-label">About Semantix Labs</p>
          <h2>Applied AI for Real-World Operations</h2>
          <p className="section-text left-text">
            Semantix Labs is an applied AI company focused on building
            intelligent systems for multilingual communication, document
            intelligence, conversational workflows, and enterprise automation.
          </p>
          <p className="section-text left-text">
            Our mission is to create practical, scalable AI systems that
            improve accessibility, efficiency, and decision-making across
            governance, healthcare, and financial services.
          </p>
        </div>

        <div className="about-visual">
          <div className="about-box">
            <div className="mini-card one"></div>
            <div className="mini-card two"></div>
            <div className="mini-card three"></div>
            <div className="about-center">
              <svg viewBox="0 0 120 120" width="110" height="110">
                <circle cx="60" cy="60" r="46" fill="#DBEAFE" />
                <rect x="35" y="38" width="50" height="36" rx="10" fill="#2563EB" />
                <circle cx="50" cy="55" r="5" fill="#fff" />
                <circle cx="70" cy="55" r="5" fill="#fff" />
                <rect x="48" y="67" width="24" height="4" rx="2" fill="#fff" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
