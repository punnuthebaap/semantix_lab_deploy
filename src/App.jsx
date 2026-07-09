import { useEffect, useState } from "react";
import "./App.css";
import CareerPage from "./CareerPage";
import LoginPage from "./LoginPage";

const capabilities = [
  {
    title: "OCR & Document AI",
    color: "orange",
    points: ["Handwritten OCR", "PDF Extraction", "Form Digitization"],
    icon: (
      <svg viewBox="0 0 64 64" className="capability-svg">
        <rect x="10" y="8" width="34" height="48" rx="4" fill="#F59E0B" />
        <rect x="16" y="16" width="22" height="4" fill="white" />
        <rect x="16" y="24" width="18" height="4" fill="white" />
        <rect x="16" y="32" width="20" height="4" fill="white" />
        <rect x="46" y="18" width="8" height="28" rx="2" fill="#FDBA74" />
      </svg>
    ),
  },
  {
    title: "Speech AI",
    color: "blue",
    points: ["Speech-to-Text", "Voice Assistants", "Language AI"],
    icon: (
      <svg viewBox="0 0 64 64" className="capability-svg">
        <rect x="26" y="10" width="12" height="28" rx="6" fill="#2563EB" />
        <rect x="20" y="38" width="24" height="6" rx="3" fill="#1D4ED8" />
        <line x1="32" y1="44" x2="32" y2="56" stroke="#1D4ED8" strokeWidth="2" />
        <line x1="24" y1="56" x2="40" y2="56" stroke="#1D4ED8" strokeWidth="2" />
      </svg>
    ),
  },
  {
    title: "Conversational AI",
    color: "green",
    points: ["Chatbots", "WhatsApp AI", "Customer Support"],
    icon: (
      <svg viewBox="0 0 64 64" className="capability-svg">
        <rect x="10" y="14" width="28" height="20" rx="6" fill="#10B981" />
        <rect x="26" y="28" width="28" height="20" rx="6" fill="#059669" />
        <circle cx="22" cy="24" r="2" fill="#fff" />
        <circle cx="30" cy="24" r="2" fill="#fff" />
        <circle cx="38" cy="38" r="2" fill="#fff" />
        <circle cx="46" cy="38" r="2" fill="#fff" />
      </svg>
    ),
  },
  {
    title: "AI Workflow Automation",
    color: "teal",
    points: ["Process Automation", "Intelligent Routing", "Workflow Orchestration"],
    icon: (
      <svg viewBox="0 0 64 64" className="capability-svg">
        <circle cx="20" cy="32" r="6" fill="#14B8A6" />
        <circle cx="44" cy="20" r="6" fill="#0F766E" />
        <circle cx="44" cy="44" r="6" fill="#2DD4BF" />
        <line x1="20" y1="32" x2="44" y2="20" stroke="#0F766E" strokeWidth="3" />
        <line x1="20" y1="32" x2="44" y2="44" stroke="#0F766E" strokeWidth="3" />
      </svg>
    ),
  },
];

const industries = [
  {
    title: "Governance",
    desc: "Public systems, grievance workflows, and citizen interaction.",
    color: "gold",
    icon: (
      <svg viewBox="0 0 64 64" className="industry-svg">
        <rect x="8" y="26" width="48" height="6" fill="#F59E0B" />
        <polygon points="32,10 10,26 54,26" fill="#D97706" />
        <rect x="14" y="32" width="6" height="16" fill="#FBBF24" />
        <rect x="26" y="32" width="6" height="16" fill="#FBBF24" />
        <rect x="38" y="32" width="6" height="16" fill="#FBBF24" />
      </svg>
    ),
  },
  {
    title: "Healthcare",
    desc: "Medical document AI, patient interaction, and workflow support.",
    color: "red",
    icon: (
      <svg viewBox="0 0 64 64" className="industry-svg">
        <rect x="20" y="12" width="24" height="40" rx="6" fill="#EF4444" />
        <rect x="28" y="20" width="8" height="24" fill="white" />
        <rect x="24" y="28" width="16" height="8" fill="white" />
      </svg>
    ),
  },
  {
    title: "BFSI",
    desc: "KYC, loan workflows, and conversational banking automation.",
    color: "blue",
    icon: (
      <svg viewBox="0 0 64 64" className="industry-svg">
        <rect x="12" y="20" width="40" height="24" rx="4" fill="#2563EB" />
        <circle cx="32" cy="32" r="6" fill="#93C5FD" />
        <rect x="18" y="26" width="28" height="2" fill="#DBEAFE" />
      </svg>
    ),
  },
];

const reasons = [
  {
    title: "Multilingual AI Expertise",
    desc: "Built for Indian language environments and voice-first accessibility.",
  },
  {
    title: "Practical AI Implementation",
    desc: "Focused on measurable efficiency and real operational transformation.",
  },
  {
    title: "Enterprise & Governance Focus",
    desc: "Scalable solutions for institutions, enterprises, and public systems.",
  },
  {
    title: "Applied Research Approach",
    desc: "Research-oriented thinking combined with production-ready delivery.",
  },
];

const sectionPathMap = {
  home: "/home",
  capabilities: "/capabilities",
  insights: "/insights",
  "case-studies": "/case-studies",
  "book-demo": "/book-demo",
  contact: "/contact",
};

const pathSectionMap = Object.entries(sectionPathMap).reduce((acc, [sectionId, path]) => {
  acc[path] = sectionId;
  return acc;
}, {});

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [demoRequestType, setDemoRequestType] = useState("book-demo");
  const [isSubmitAttempted, setIsSubmitAttempted] = useState(false);
  const [demoForm, setDemoForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const isDemoFormValid =
    demoForm.name.trim() &&
    demoForm.email.trim() &&
    demoForm.phone.trim() &&
    demoForm.address.trim();

  const scrollToSection = (sectionId, smooth = true) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
    }
  };

  const handleSectionNav = (event, sectionId) => {
    event.preventDefault();
    const nextPath = sectionPathMap[sectionId] || "/";
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, "", nextPath);
    }
    setCurrentPath(nextPath);
    scrollToSection(sectionId, true);
  };

  const handleCareerNav = (event) => {
    event.preventDefault();
    const nextPath = "/career";
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, "", nextPath);
    }
    setCurrentPath(nextPath);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const handleBackToHome = () => {
    const nextPath = "/";
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, "", nextPath);
    }
    setCurrentPath(nextPath);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenDemoModal = (event, requestType = "book-demo") => {
    event.preventDefault();
    const nextPath = requestType === "talk-team" ? "/contact" : "/book-demo";
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, "", nextPath);
    }
    setCurrentPath(nextPath);
    setDemoRequestType(requestType);
    setIsDemoModalOpen(true);
  };

  const handleCloseDemoModal = () => {
    setIsDemoModalOpen(false);
    setIsSubmitAttempted(false);
  };

  const handleDemoInputChange = (event) => {
    const { name, value } = event.target;
    setDemoForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleDemoSubmit = (event) => {
    event.preventDefault();
    setIsSubmitAttempted(true);
    if (!isDemoFormValid) {
      return;
    }

    const successMessage =
      demoRequestType === "talk-team"
        ? "Talk to Our Team request submitted successfully."
        : "Book Demo request submitted successfully.";
    window.alert(successMessage);
    setDemoForm({
      name: "",
      email: "",
      phone: "",
      address: "",
    });
    setIsSubmitAttempted(false);
    setIsDemoModalOpen(false);
  };

  const handleLoginSuccess = () => {
    const nextPath = "/";
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, "", nextPath);
    }
    setCurrentPath(nextPath);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  useEffect(() => {
    const sectionId = pathSectionMap[currentPath];
    if (sectionId) {
      scrollToSection(sectionId, false);
    }
  }, [currentPath]);

  useEffect(() => {
    document.body.style.overflow = isDemoModalOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isDemoModalOpen]);

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLoginSuccess} />;
  }

  if (currentPath === "/career") {
    return <CareerPage onBackToHome={handleBackToHome} />;
  }

  return (
    <div className="app">
      {/* Navbar */}
      <header className="navbar">
        <div className="container nav-inner">
          <div className="brand">
            <div className="brand-icon">
              <svg viewBox="0 0 48 48" width="28" height="28">
                <circle cx="24" cy="24" r="18" fill="#2563EB" />
                <path d="M16 24L24 14L32 24L24 34Z" fill="#10B981" />
              </svg>
            </div>
            <span>Semantix Labs</span>
          </div>

          <nav className="nav-links">
            <a href="/" onClick={(event) => handleSectionNav(event, "home")}>Home</a>
            <a href="/" onClick={(event) => handleSectionNav(event, "capabilities")}>Use Case Lab</a>
            <a href="/" onClick={(event) => handleSectionNav(event, "insights")}>Insights</a>
            <a href="/" onClick={(event) => handleSectionNav(event, "case-studies")}>Case Studies</a>
            <a href="/career" onClick={handleCareerNav}>Career</a>
          </nav>

          <a
            href="/"
            onClick={(event) => handleOpenDemoModal(event, "book-demo")}
            className="btn btn-primary nav-btn"
          >
            Book Demo
          </a>

          <button type="button" onClick={handleLogout} className="btn btn-dark nav-btn logout-btn">
            Logout
          </button>
        </div>
      </header>

      {/* Hero */}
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
                onClick={(event) => handleOpenDemoModal(event, "book-demo")}
                className="btn btn-primary"
              >
                Book Demo
              </a>
              <a
                href="/"
                onClick={(event) => handleSectionNav(event, "capabilities")}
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

      {/* Trust Strip */}
      <section className="trust-strip">
        <div className="container">
          <p>
            Designed for institutions, enterprises, and public-sector systems
            adopting the future of intelligent automation.
          </p>
        </div>
      </section>

      {/* Future of AI / Intro */}
      <section className="section intro-section">
        <div className="container section-narrow">
          <p className="section-label">The Future of Multilingual AI</p>
          <h2>AI That Understands Language, Documents & Human Workflows</h2>
          <p className="section-text">
            Most AI systems are designed for limited workflows and English-first
            environments. Semantix Labs builds multilingual AI systems capable of
            understanding speech, documents, and operational workflows in
            real-world institutional environments.
          </p>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="section" id="capabilities">
        <div className="container">
          <div className="section-head">
            <p className="section-label">Our Core Capabilities</p>
            <h2>Core AI Capabilities</h2>
          </div>

          <div className="card-grid capability-grid">
            {capabilities.map((item) => (
              <div className={`info-card capability-card ${item.color}`} key={item.title}>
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

      {/* Industries */}
      <section className="section section-light">
        <div className="container">
          <div className="section-head">
            <p className="section-label">Industries We Focus On</p>
            <h2>Focused on High-Impact Operational Transformation</h2>
          </div>

          <div className="card-grid industries-grid">
            {industries.map((item) => (
              <div className={`info-card industry-card ${item.color}`} key={item.title}>
                <div className="industry-top">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Semantix Labs */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="section-label">Why Semantix Labs</p>
            <h2>Why Organizations Choose Semantix Labs</h2>
          </div>

          <div className="why-grid">
            {reasons.map((item) => (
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

      {/* About / Vision */}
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

      {/* Final CTA */}
      <section className="cta-section" id="book-demo">
        <div className="container cta-box">
          <p className="section-label cta-label">Final CTA</p>
          <h2>Let’s Build Intelligent AI Systems Together</h2>
          <p>
            Explore how Semantix Labs can help transform operations using OCR,
            Speech AI, Conversational AI, and intelligent automation systems.
          </p>
          <div className="hero-actions cta-actions">
            <a
              href="/"
              onClick={(event) => handleOpenDemoModal(event, "book-demo")}
              className="btn btn-primary"
            >
              Book Demo
            </a>
            <a
              href="/"
              onClick={(event) => handleOpenDemoModal(event, "talk-team")}
              className="btn btn-dark"
            >
              Talk to Our Team
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" id="case-studies">
        <div className="container footer-grid">
          <div>
            <div className="brand footer-brand">
              <div className="brand-icon">
                <svg viewBox="0 0 48 48" width="28" height="28">
                  <circle cx="24" cy="24" r="18" fill="#2563EB" />
                  <path d="M16 24L24 14L32 24L24 34Z" fill="#10B981" />
                </svg>
              </div>
              <span>Semantix Labs</span>
            </div>
            <p className="footer-tagline">
              Multilingual AI Systems for Intelligent Operations
            </p>
          </div>

          <div className="footer-links">
            <h4>Navigation</h4>
            <a href="/" onClick={(event) => handleSectionNav(event, "home")}>Home</a>
            <a href="/" onClick={(event) => handleSectionNav(event, "capabilities")}>Use Case Lab</a>
            <a href="/" onClick={(event) => handleSectionNav(event, "insights")}>Insights</a>
            <a href="/" onClick={(event) => handleSectionNav(event, "case-studies")}>Case Studies</a>
            <a href="/career" onClick={handleCareerNav}>Career</a>
          </div>

          <div className="footer-links" id="contact">
            <h4>Contact</h4>
            <a href="mailto:vikashc@samentixaiser.com">vikashc@samentixaiser.com</a>
            <a href="/">LinkedIn</a>
            <span>India</span>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container">
            <p>© 2026 Semantix Labs. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {isDemoModalOpen && (
        <div className="modal-overlay" onClick={handleCloseDemoModal}>
          <div
            className="demo-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="book-demo-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Close"
              onClick={handleCloseDemoModal}
            >
              x
            </button>

            <h3 id="book-demo-title">
              {demoRequestType === "talk-team" ? "Talk to Our Team" : "Book Demo"}
            </h3>
            <p className="demo-modal-subtitle">Please fill in your details to continue.</p>

            <form className="demo-form" onSubmit={handleDemoSubmit}>
              <label htmlFor="demo-name">Name</label>
              <input
                id="demo-name"
                name="name"
                type="text"
                value={demoForm.name}
                onChange={handleDemoInputChange}
                required
              />

              <label htmlFor="demo-email">Email</label>
              <input
                id="demo-email"
                name="email"
                type="email"
                value={demoForm.email}
                onChange={handleDemoInputChange}
                required
              />

              <label htmlFor="demo-phone">Phone Number</label>
              <input
                id="demo-phone"
                name="phone"
                type="tel"
                value={demoForm.phone}
                onChange={handleDemoInputChange}
                required
              />

              <label htmlFor="demo-purpose">Purpose</label>
              <textarea
                id="demo-purpose"
                name="purpose"
                rows="3"
                value={demoForm.purpose}
                onChange={handleDemoInputChange}
                required
              />

              {isSubmitAttempted && !isDemoFormValid && (
                <p className="form-error">Please fill all fields before submitting.</p>
              )}

              <button type="submit" className="btn btn-primary" disabled={!isDemoFormValid}>
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
