import home from '../../assets/home.png';

export function Hero({ onSectionNav }) {
  // return (
  //   <section className="hero" id="home">
  //     <div className="container hero-grid">
  //       <div className="hero-content">
  //         <img
  //           src={home}
  //           alt="home"
  //         />

  //         <div className="home-copy">
  //           <h2>Empowering Organizations Through Intelligent AI Innovation</h2>
  //           <p>
  //             SemantixAI helps governments, enterprises, and businesses transform the
  //             way they operate, engage, and grow through secure, ethical, and scalable
  //             Artificial Intelligence.
  //           </p>

  //           <div className="hero-actions">
  //             <a
  //               href="/"
  //               onClick={(event) => onSectionNav(event, 'contacts-us')}
  //               className="btn btn-primary"
  //             >
  //               Request a Consultation
  //             </a>
  //           </div>

  //           <p>
  //             At SemantixAI, Artificial Intelligence is more than a technological
  //             advancement; it is the foundation of the next era of innovation and
  //             digital transformation. We build intelligent, secure, and future-ready AI
  //             solutions that help governments, enterprises, startups, educational
  //             institutions, and consumers solve complex challenges and unlock lasting
  //             value.
  //           </p>
  //           <p>
  //             From AI-powered virtual assistants and enterprise automation platforms to
  //             digital transformation strategies and citizen engagement systems, every
  //             solution we build is driven by one purpose: creating measurable impact
  //             through technology.
  //           </p>

  //           <h3>Why SemantixAI</h3>
  //           <ul>
  //             <li>AI-First Innovation with Real-World Impact</li>
  //             <li>Secure, Ethical and Responsible AI by Design</li>
  //             <li>Enterprise-Grade Data Privacy and Security</li>
  //             <li>Government and Public Sector Expertise</li>
  //             <li>End-to-End Digital Transformation Services</li>
  //             <li>Scalable, Cloud-Native Technology Platforms</li>
  //             <li>Faster Time-to-Value</li>
  //             <li>Dedicated, Long-Term Partnership</li>
  //           </ul>

  //           <h3>Industries We Empower</h3>
  //           <ul>
  //             <li>Government and Public Sector</li>
  //             <li>Enterprises and Global Corporations</li>
  //             <li>Small and Medium Businesses (SMEs)</li>
  //             <li>Startups and Innovation Ecosystems</li>
  //             <li>Media and Digital Networks</li>
  //             <li>Educational Institutions</li>
  //             <li>Healthcare and Professional Services</li>
  //             <li>NGOs and Social Impact Organizations</li>
  //             <li>Financial and Business Services</li>
  //           </ul>

  //           <h3>Building the Intelligent Future Together</h3>
  //           <p>
  //             SemantixAI is a strategic technology partner, not just an AI vendor. By
  //             combining innovation, intelligence, and human-centric design, we help
  //             organizations of every size embrace the future with confidence together,
  //             shaping a smarter, more connected, AI-powered world.
  //           </p>
  //         </div>
  //       </div>
        
  //     </div>
  //   </section>
  // );


   return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="eyebrow">Multilingual AI • Intelligent OCR • Speech Systems</p>
          <h1>
            Building Multilingual AI Systems for Governance, Healthcare &
            Financial Services
          </h1>
          <p className="hero-subtext">
            Semantix Labs develops intelligent AI solutions across OCR, Speech
            AI, Conversational AI, and workflow automation for real-world
            operational transformation.
          </p>

          <div className="hero-actions">
            <a
              href="/"
              onClick={(event) => onSectionNav(event, 'book-demo')}
              className="btn btn-primary"
            >
              Book Demo
            </a>
            <a
              href="/"
              onClick={(event) => onSectionNav(event, 'capabilities')}
              className="btn btn-secondary"
            >
              Explore Use Cases
            </a>
          </div>

          <div className="hero-tags">
            <span>Multilingual AI</span>
            <span>Intelligent OCR</span>
            <span>Speech Systems</span>
            <span>Conversational Automation</span>
            <span>Enterprise AI Workflows</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card">
            <svg viewBox="0 0 420 300" className="hero-illustration">
              <defs>
                <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0F4CFF" />
                  <stop offset="100%" stopColor="#00C2FF" />
                </linearGradient>
              </defs>

              <rect x="0" y="0" width="420" height="300" rx="24" fill="url(#bgGrad)" opacity="0.08" />

              <rect x="110" y="75" width="160" height="120" rx="18" fill="#2563EB" />
              <circle cx="165" cy="125" r="12" fill="#fff" />
              <circle cx="215" cy="125" r="12" fill="#fff" />
              <rect x="160" y="150" width="60" height="8" rx="4" fill="#fff" />

              <rect x="90" y="185" width="200" height="30" rx="10" fill="#1D4ED8" />
              <rect x="40" y="120" width="55" height="75" rx="10" fill="#ffffff" />
              <rect x="320" y="100" width="55" height="85" rx="10" fill="#ffffff" />
              <rect x="25" y="215" width="70" height="45" rx="8" fill="#F59E0B" />
              <rect x="300" y="200" width="90" height="55" rx="10" fill="#10B981" />
              <rect x="150" y="40" width="85" height="25" rx="8" fill="#ffffff" />
              <rect x="250" y="55" width="45" height="45" rx="8" fill="#FDBA74" />
              <circle cx="320" cy="50" r="10" fill="#10B981" />
              <circle cx="60" cy="70" r="8" fill="#60A5FA" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
