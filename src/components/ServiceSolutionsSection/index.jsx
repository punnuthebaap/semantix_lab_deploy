import serviceSolutionsImage from "../../assets/service-solutions-intelligence.svg";

const ICON_STROKE = {
  blue: "#1d4ed8",
  teal: "#0f766e",
  orange: "#b45309",
  green: "#047857",
};

function LanguageIcon({ stroke }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="32"
      height="32"
      fill="none"
      stroke={stroke}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 11.5a8.38 8.38 0 01-4.8 7.6 8.5 8.5 0 01-8.4-.3L3 21l1.9-4.8a8.38 8.38 0 01-.9-3.7 8.5 8.5 0 0117-1v.5z" />
    </svg>
  );
}

function VisionIcon({ stroke }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="32"
      height="32"
      fill="none"
      stroke={stroke}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function DocumentIcon({ stroke }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="32"
      height="32"
      fill="none"
      stroke={stroke}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="8" y1="13" x2="16" y2="13" />
      <line x1="8" y1="17" x2="13" y2="17" />
    </svg>
  );
}

function DataIcon({ stroke }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="32"
      height="32"
      fill="none"
      stroke={stroke}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  );
}

function WorkflowIcon({ stroke }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="32"
      height="32"
      fill="none"
      stroke={stroke}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <circle cx="18" cy="12" r="2.5" />
      <path d="M6 8.5v7" />
      <path d="M8.2 7l7.6 3.8" />
      <path d="M8.2 17l7.6-3.8" />
    </svg>
  );
}

function EkycIcon({ stroke }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="32"
      height="32"
      fill="none"
      stroke={stroke}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 21s7-3.5 7-9.5V5l-7-3-7 3v6.5C5 17.5 12 21 12 21z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

const SERVICE_PILLARS = [
  {
    color: "blue",
    icon: LanguageIcon,
    title: "Language Intelligence",
    subtitle: "Unlock the Power of Human Communication",
    description:
      "Communicate seamlessly across languages with advanced NLP, Large Language Models, Speech AI, and Conversational AI - understanding, translating, and responding with human-like accuracy.",
    items: [
      "Multilingual AI Translation",
      "Speech-to-Text & Text-to-Speech",
      "AI Chatbots & Virtual Assistants",
      "Voice Bots & Call Automation",
      "Natural Language Understanding (NLU)",
      "Sentiment & Intent Analysis",
      "Knowledge Search & AI Assistants",
    ],
  },
  {
    color: "teal",
    icon: VisionIcon,
    title: "Vision Intelligence",
    subtitle: "Transform Visual Data into Actionable Intelligence",
    description:
      "Using Computer Vision and Deep Learning, we help organizations automate visual inspection, improve security, and gain real-time operational insight from images, video, and live streams.",
    items: [
      "Computer Vision",
      "Facial Recognition & Authentication",
      "Object & Defect Detection",
      "OCR & Image Intelligence",
      "Video Analytics",
      "Smart Surveillance",
      "Quality Inspection Automation",
    ],
  },
  {
    color: "orange",
    icon: DocumentIcon,
    title: "Document Intelligence",
    subtitle: "Intelligent Document Processing at Enterprise Scale",
    description:
      "Automate the extraction, classification, and verification of information from structured and unstructured documents - reducing manual effort and accelerating workflows.",
    items: [
      "Intelligent OCR",
      "Invoice Processing",
      "Contract Intelligence",
      "Form Automation",
      "Document Classification",
      "Metadata Extraction",
      "Digital Records Management",
    ],
  },
  {
    color: "green",
    icon: DataIcon,
    title: "Data Intelligence",
    subtitle: "Transform Data into Strategic Decisions",
    description:
      "Convert raw information into meaningful insight through advanced analytics, predictive AI, and intelligent dashboards - for faster decisions and greater operational visibility.",
    items: [
      "AI Analytics",
      "Predictive Intelligence",
      "Business Intelligence Dashboards",
      "Data Visualization",
      "Customer & Market Insights",
      "Risk & Fraud Analytics",
      "Real-Time Decision Intelligence",
    ],
  },
  {
    color: "blue",
    icon: WorkflowIcon,
    title: "Workflow Intelligence",
    subtitle: "Reimagine Business Operations Through Intelligent Automation",
    description:
      "Combine AI with Business Process Automation to streamline operations, eliminate repetitive tasks, and connect people, systems, and data into one unified digital ecosystem.",
    items: [
      "AI Workflow Automation",
      "AI Agents",
      "Process Orchestration",
      "Case Management",
      "Approval Workflows",
      "Enterprise System Integration",
      "Digital Process Automation",
    ],
  },
  {
    color: "teal",
    icon: EkycIcon,
    title: "e-KYC Intelligence",
    subtitle: "Secure Digital Identity Verification for the Modern Enterprise",
    description:
      "Simplify customer onboarding while ensuring compliance, fraud prevention, and identity verification - built for financial institutions, telecom, healthcare, insurance, and government.",
    items: [
      "AI Identity Verification",
      "Aadhaar, PAN & Passport Verification",
      "Face Match & Liveness Detection",
      "OCR-Based Document Verification",
      "Digital Customer Onboarding",
      "AML & Compliance Support",
      "Fraud Detection & Risk Assessment",
    ],
  },
];

const WHY_CHOOSE_POINTS = [
  "Enterprise-Grade AI Platforms",
  "Secure by Design, Cloud-Native Architecture",
  "Seamless API & Enterprise Integration",
  "Industry-Specific AI Solutions",
  "Global Standards with Local Expertise",
];

export function ServiceSolutionsCaseStudiesSection() {
  return (
    <section className="section section-light" id="service-and-solutions">
      <div className="container">
        <div className="content-with-illustration">
          <div>
            <p className="section-label">Service &amp; Solutions</p>
            <h2>An AI Ecosystem Built for Enterprise Scale</h2>
            <p className="lede">
              At SemantixAI, we deliver next-generation Artificial Intelligence
              solutions that help governments, enterprises, financial
              institutions, and businesses accelerate digital transformation
              through intelligent automation, data-driven decision-making, and
              secure digital experiences.
            </p>
            <p className="lede">
              Our integrated AI ecosystem enables organizations to operate
              smarter, respond faster, and innovate with confidence.
            </p>
          </div>
          <div className="section-illustration-wrap">
            <img
              src={serviceSolutionsImage}
              alt="SemantixAI service and solutions illustration"
              className="section-illustration"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="card-grid service-grid">
          {SERVICE_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className={`info-card ${pillar.color}`}>
                <div className="icon-wrap">
                  <Icon stroke={ICON_STROKE[pillar.color]} />
                </div>
                <h3>{pillar.title}</h3>
                <p className="service-subtitle">{pillar.subtitle}</p>
                <p>{pillar.description}</p>
                <ul>
                  {pillar.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="section-head section-head-secondary">
          <p className="section-label">Why Choose SemantixAI</p>
          <h2>Enterprise-Ready by Design</h2>
        </div>

        <div className="why-grid">
          {WHY_CHOOSE_POINTS.map((point) => (
            <div key={point} className="why-card">
              <span className="check-icon">&#10003;</span>
              <p>{point}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
