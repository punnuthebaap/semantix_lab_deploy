import {
  FOOTER_NAVIGATION,
  BRAND_NAME,
  BRAND_TAGLINE,
} from "../../constants/navigation.js";
import semantix_logo from "../../assets/semantix_logo.png";

export function Footer({ onSectionNav, onCareerNav }) {
  return (
    <footer className="footer" id="case-studies">
      <div className="container footer-grid">
        <div className="brand footer-brand">
          <div className="brand-icon navbar-brand-icon">
            <img
              src={semantix_logo}
              alt={`${BRAND_NAME} logo`}
              className="navbar-brand-image"
            />
          </div>
          <div>
            <span className="footer-brand-name">{BRAND_NAME}</span>
            <p className="footer-tagline">{BRAND_TAGLINE}</p>
          </div>
        </div>

        <nav className="footer-links">
          {FOOTER_NAVIGATION.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => (item.id === 'careers' ? onCareerNav(e) : onSectionNav(e, item.id))}
              className="footer-link-item"
            >
              <img
                src={item.icon}
                alt={`${item.label} icon`}
                className="footer-link-icon"
              />
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>© 2026 Semantix Labs. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
