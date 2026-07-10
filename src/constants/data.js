/**
 * Content data for sections
 */

export const CAPABILITIES = [
  {
    title: 'OCR & Document AI',
    color: 'orange',
    points: ['Handwritten OCR', 'PDF Extraction', 'Form Digitization'],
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
    title: 'Speech AI',
    color: 'blue',
    points: ['Speech-to-Text', 'Voice Assistants', 'Language AI'],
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
    title: 'Conversational AI',
    color: 'green',
    points: ['Chatbots', 'WhatsApp AI', 'Customer Support'],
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
    title: 'AI Workflow Automation',
    color: 'teal',
    points: ['Process Automation', 'Intelligent Routing', 'Workflow Orchestration'],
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

export const INDUSTRIES = [
  {
    title: 'Governance',
    desc: 'Public systems, grievance workflows, and citizen interaction.',
    color: 'gold',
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
    title: 'Healthcare',
    desc: 'Medical document AI, patient interaction, and workflow support.',
    color: 'red',
    icon: (
      <svg viewBox="0 0 64 64" className="industry-svg">
        <rect x="20" y="12" width="24" height="40" rx="6" fill="#EF4444" />
        <rect x="28" y="20" width="8" height="24" fill="white" />
        <rect x="24" y="28" width="16" height="8" fill="white" />
      </svg>
    ),
  },
  {
    title: 'BFSI',
    desc: 'KYC, loan workflows, and conversational banking automation.',
    color: 'blue',
    icon: (
      <svg viewBox="0 0 64 64" className="industry-svg">
        <rect x="12" y="20" width="40" height="24" rx="4" fill="#2563EB" />
        <circle cx="32" cy="32" r="6" fill="#93C5FD" />
        <rect x="18" y="26" width="28" height="2" fill="#DBEAFE" />
      </svg>
    ),
  },
];

export const REASONS = [
  {
    title: 'Multilingual AI Expertise',
    desc: 'Built for Indian language environments and voice-first accessibility.',
  },
  {
    title: 'Practical AI Implementation',
    desc: 'Focused on measurable efficiency and real operational transformation.',
  },
  {
    title: 'Enterprise & Governance Focus',
    desc: 'Scalable solutions for institutions, enterprises, and public systems.',
  },
  {
    title: 'Applied Research Approach',
    desc: 'Research-oriented thinking combined with production-ready delivery.',
  },
];
