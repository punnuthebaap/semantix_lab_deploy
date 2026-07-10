import { FOOTER_NAVIGATION, BRAND_NAME, BRAND_TAGLINE } from '../../constants/navigation.js';

export function Footer({ onSectionNav, onCareerNav }) {
  return (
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
            <span>{BRAND_NAME}</span>
          </div>
          <p className="footer-tagline">{BRAND_TAGLINE}</p>
        </div>

        <div className="footer-links">
          <h4>Navigation</h4>
          {FOOTER_NAVIGATION.slice(0, 4).map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => onSectionNav(e, item.id)}
            >
              {item.label}
            </a>
          ))}
          <a href="/career" onClick={onCareerNav}>
            Career
          </a>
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
  );
}
