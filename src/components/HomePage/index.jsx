// import home from "../../assets/home.png";

const WHY_ITEMS = [
  { icon: "innovation", text: "AI-First Innovation with Real-World Impact" },
  { icon: "shield", text: "Secure, Ethical and Responsible AI by Design" },
  { icon: "lock", text: "Enterprise-Grade Data Privacy and Security" },
  { icon: "government", text: "Government and Public Sector Expertise" },
  { icon: "layers", text: "End-to-End Digital Transformation Services" },
  { icon: "cloud", text: "Scalable, Cloud-Native Technology Platforms" },
  { icon: "rocket", text: "Faster Time-to-Value" },
  { icon: "handshake", text: "Dedicated, Long-Term Partnership" },
];

const INDUSTRY_ITEMS = [
  { icon: "government", text: "Government and Public Sector" },
  { icon: "building", text: "Enterprises and Global Corporations" },
  { icon: "briefcase", text: "Small and Medium Businesses (SMEs)" },
  { icon: "rocket", text: "Startups and Innovation Ecosystems" },
  { icon: "broadcast", text: "Media and Digital Networks" },
  { icon: "graduation", text: "Educational Institutions" },
  { icon: "health", text: "Healthcare and Professional Services" },
  { icon: "heart", text: "NGOs and Social Impact Organizations" },
  { icon: "chart", text: "Financial and Business Services" },
];

function ListIcon({ type }) {
  const shared = {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.9",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
  };

  switch (type) {
    case "innovation":
      return (
        <svg {...shared}>
          <path d="M12 2l2.2 5.4L20 10l-5.8 2.6L12 18l-2.2-5.4L4 10l5.8-2.6L12 2z" />
        </svg>
      );
    case "shield":
      return (
        <svg {...shared}>
          <path d="M12 21s7-3.7 7-9.4V5l-7-3-7 3v6.6c0 5.7 7 9.4 7 9.4z" />
          <path d="M9.5 12l1.7 1.7 3.3-3.4" />
        </svg>
      );
    case "lock":
      return (
        <svg {...shared}>
          <rect x="5" y="11" width="14" height="10" rx="2" />
          <path d="M8 11V8a4 4 0 118 0v3" />
        </svg>
      );
    case "government":
      return (
        <svg {...shared}>
          <path d="M3 9l9-5 9 5" />
          <path d="M5 9h14" />
          <path d="M7 9v9M12 9v9M17 9v9" />
          <path d="M4 18h16" />
        </svg>
      );
    case "layers":
      return (
        <svg {...shared}>
          <path d="M12 3l9 5-9 5-9-5 9-5z" />
          <path d="M3 12l9 5 9-5" />
          <path d="M3 16l9 5 9-5" />
        </svg>
      );
    case "cloud":
      return (
        <svg {...shared}>
          <path d="M6 18h11a4 4 0 100-8 5.5 5.5 0 00-10.6-1.8A4.5 4.5 0 006 18z" />
        </svg>
      );
    case "rocket":
      return (
        <svg {...shared}>
          <path d="M14 4a7 7 0 016 6l-6.5 6.5-5.5 1.5 1.5-5.5L16 6.5" />
          <circle cx="15" cy="9" r="1.5" />
          <path d="M8 16l-2 2M6 14l-2 2" />
        </svg>
      );
    case "handshake":
      return (
        <svg {...shared}>
          <path d="M8 11l3 3a2 2 0 102.8-2.8L11 8.4" />
          <path d="M3 10l4-4 4 4" />
          <path d="M21 10l-4-4-4 4" />
          <path d="M6.5 13.5l2.5 2.5M17.5 13.5L15 16" />
        </svg>
      );
    case "building":
      return (
        <svg {...shared}>
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M8 7h.01M12 7h.01M16 7h.01M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01" />
        </svg>
      );
    case "briefcase":
      return (
        <svg {...shared}>
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2" />
          <path d="M3 12h18" />
        </svg>
      );
    case "broadcast":
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="2" />
          <path d="M4.9 4.9a10 10 0 000 14.2M19.1 4.9a10 10 0 010 14.2" />
          <path d="M7.8 7.8a6 6 0 000 8.4M16.2 7.8a6 6 0 010 8.4" />
        </svg>
      );
    case "graduation":
      return (
        <svg {...shared}>
          <path d="M3 9l9-4 9 4-9 4-9-4z" />
          <path d="M7 11.5V15c0 1.7 2.2 3 5 3s5-1.3 5-3v-3.5" />
        </svg>
      );
    case "health":
      return (
        <svg {...shared}>
          <path d="M12 21s-7-4.4-7-10a4 4 0 017-2.7A4 4 0 0119 11c0 5.6-7 10-7 10z" />
          <path d="M12 8v6M9 11h6" />
        </svg>
      );
    case "heart":
      return (
        <svg {...shared}>
          <path d="M12 21s-7-4.4-7-10a4 4 0 017-2.7A4 4 0 0119 11c0 5.6-7 10-7 10z" />
        </svg>
      );
    case "chart":
      return (
        <svg {...shared}>
          <path d="M4 19h16" />
          <path d="M7 16v-4M12 16V8M17 16v-6" />
        </svg>
      );
    default:
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="8" />
        </svg>
      );
  }
}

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
          <p className="eyebrow">AI-POWERED SOLUTION </p>
          <h1>Empowering Organizations, Businesses and Consumers</h1>
          <p className="hero-subtext">
            SemantixAI delivers intelligent solutions and digital transformation
            that help organizations, businesses, and consumers innovate,
            automate, and grow in a smarter tomorrow.
          </p>

          <div className="hero-actions">
            <a
              href="/"
              onClick={(event) => onSectionNav(event, "book-demo")}
              className="btn btn-primary"
            >
              Book Demo
            </a>
            <a
              href="/"
              onClick={(event) => onSectionNav(event, "capabilities")}
              className="btn btn-secondary"
            >
              Explore Use Cases
            </a>
          </div>

          {/* <div className="hero-tags">
            <span>Multilingual AI</span>
            <span>Intelligent OCR</span>
            <span>Speech Systems</span>
            <span>Conversational Automation</span>
            <span>Enterprise AI Workflows</span>
          </div> */}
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

              <rect
                x="0"
                y="0"
                width="420"
                height="300"
                rx="24"
                fill="url(#bgGrad)"
                opacity="0.08"
              />

              <rect
                x="110"
                y="75"
                width="160"
                height="120"
                rx="18"
                fill="#2563EB"
              />
              <circle cx="165" cy="125" r="12" fill="#fff" />
              <circle cx="215" cy="125" r="12" fill="#fff" />
              <rect x="160" y="150" width="60" height="8" rx="4" fill="#fff" />

              <rect
                x="90"
                y="185"
                width="200"
                height="30"
                rx="10"
                fill="#1D4ED8"
              />
              <rect
                x="40"
                y="120"
                width="55"
                height="75"
                rx="10"
                fill="#ffffff"
              />
              <rect
                x="320"
                y="100"
                width="55"
                height="85"
                rx="10"
                fill="#ffffff"
              />
              <rect
                x="25"
                y="215"
                width="70"
                height="45"
                rx="8"
                fill="#F59E0B"
              />
              <rect
                x="300"
                y="200"
                width="90"
                height="55"
                rx="10"
                fill="#10B981"
              />
              <rect
                x="150"
                y="40"
                width="85"
                height="25"
                rx="8"
                fill="#ffffff"
              />
              <rect
                x="250"
                y="55"
                width="45"
                height="45"
                rx="8"
                fill="#FDBA74"
              />
              <circle cx="320" cy="50" r="10" fill="#10B981" />
              <circle cx="60" cy="70" r="8" fill="#60A5FA" />
            </svg>
          </div>
        </div>
      </div>

      <div className="container home-details">
        <div className="home-copy">
          <h2>Empowering Organizations Through Intelligent AI Innovation</h2>
          <p>
            SemantixAI helps governments, enterprises, and businesses transform
            the way they operate, engage, and grow through secure, ethical, and
            scalable Artificial Intelligence.
          </p>

          <div className="hero-actions">
            <a
              href="/"
              onClick={(event) => onSectionNav(event, "contacts-us")}
              className="btn btn-primary"
            >
              Request a Consultation
            </a>
          </div>

          <p>
            At SemantixAI, Artificial Intelligence is more than a technological
            advancement; it is the foundation of the next era of innovation and
            digital transformation. We build intelligent, secure, and
            future-ready AI solutions that help governments, enterprises,
            startups, educational institutions, and consumers solve complex
            challenges and unlock lasting value.
          </p>
          <p>
            From AI-powered virtual assistants and enterprise automation
            platforms to digital transformation strategies and citizen
            engagement systems, every solution we build is driven by one
            purpose: creating measurable impact through technology.
          </p>

          <div className="home-highlights-card">
            <div className="home-highlights-grid">
              <div className="home-highlight-panel">
                <h3>Why SemantixAI</h3>
                <ul className="home-icon-list">
                  {WHY_ITEMS.map((item) => (
                    <li key={item.text}>
                      <span className="list-icon" aria-hidden="true">
                        <ListIcon type={item.icon} />
                      </span>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="home-highlight-panel">
                <h3>Industries We Empower</h3>
                <ul className="home-icon-list">
                  {INDUSTRY_ITEMS.map((item) => (
                    <li key={item.text}>
                      <span className="list-icon" aria-hidden="true">
                        <ListIcon type={item.icon} />
                      </span>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <h3>Building the Intelligent Future Together</h3>
          <p>
            SemantixAI is a strategic technology partner, not just an AI vendor.
            By combining innovation, intelligence, and human-centric design, we
            help organizations of every size embrace the future with confidence
            together, shaping a smarter, more connected, AI-powered world.
          </p>
        </div>
      </div>
    </section>
  );
}
