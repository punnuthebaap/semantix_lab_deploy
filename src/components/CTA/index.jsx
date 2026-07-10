export function CTA({ onOpenDemoModal }) {
  return (
    <section className="cta-section" id="book-demo">
      <div className="container cta-box">
        <p className="section-label cta-label">Final CTA</p>
        <h2>Let's Build Intelligent AI Systems Together</h2>
        <p>
          Explore how Semantix Labs can help transform operations using OCR,
          Speech AI, Conversational AI, and intelligent automation systems.
        </p>
        <div className="hero-actions cta-actions">
          <a
            href="/"
            onClick={(event) => onOpenDemoModal(event, 'book-demo')}
            className="btn btn-primary"
          >
            Book Demo
          </a>
          <a
            href="/"
            onClick={(event) => onOpenDemoModal(event, 'talk-team')}
            className="btn btn-dark"
          >
            Talk to Our Team
          </a>
        </div>
      </div>
    </section>
  );
}
