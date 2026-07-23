import aboutUsImage from '../../assets/about-us-ai.svg';

export function AboutUsSection() {
  return (
    <section className="section" id="about-us">
      <div className="container">
        <div className="content-with-illustration">
          <div>
            <p className="section-label">About Us</p>
            <h2>Building Trusted AI, Together</h2>
            <p className="lede">
              SemantixAI was founded on a simple belief: Artificial Intelligence should
              strengthen institutions, protect data, and create real value - not just
              automate tasks. We work across Artificial Intelligence, Intelligent
              Automation, Data Intelligence, Digital Marketing, and Smart Governance to
              help organizations transform how they operate, engage with people, and make
              decisions.
            </p>
            <p className="lede">
              We are more than a technology company. We are a trusted transformation
              partner, helping governments, enterprises, and businesses build resilient
              institutions and digitally empowered communities - responsibly, securely,
              and at scale.
            </p>
          </div>
          <div className="section-illustration-wrap">
            <img
              src={aboutUsImage}
              alt="SemantixAI about us illustration"
              className="section-illustration"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="card-grid about-values-grid">
          <div className="info-card">
            <div className="icon-wrap blue">
              <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#2563EB" strokeWidth="2">
                <circle cx="12" cy="12" r="9" />
                <path d="M8 12l2.5 2.5L16 9" />
              </svg>
            </div>
            <h3>Our Mission</h3>
            <p>
              To empower organizations, businesses, and consumers through intelligent,
              ethical, and scalable Artificial Intelligence solutions that accelerate
              innovation, enhance operational excellence, and drive sustainable digital
              transformation.
            </p>
          </div>
          <div className="info-card">
            <div className="icon-wrap green">
              <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#10B981" strokeWidth="2">
                <path d="M12 2l2.6 6.2L21 9l-5 4.4L17.4 20 12 16.6 6.6 20 8 13.4 3 9l6.4-.8z" />
              </svg>
            </div>
            <h3>Our Vision</h3>
            <p>
              To become one of the world&apos;s most trusted Artificial Intelligence and
              Digital Transformation companies - enabling governments, enterprises, and
              communities to thrive in an AI-powered future through innovation, trust,
              and excellence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
