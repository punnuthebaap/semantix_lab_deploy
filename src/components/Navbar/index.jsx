import { NAVIGATION_ITEMS, BRAND_NAME } from '../../constants/navigation.js';
import { ROUTES } from '../../constants/routes.js';

export function Navbar({ onSectionNav, onCareerNav, onOpenDemoModal, onLogout }) {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <div className="brand">
          <div className="brand-icon">
            <svg viewBox="0 0 48 48" width="28" height="28">
              <circle cx="24" cy="24" r="18" fill="#2563EB" />
              <path d="M16 24L24 14L32 24L24 34Z" fill="#10B981" />
            </svg>
          </div>
          <span>{BRAND_NAME}</span>
        </div>

        <nav className="nav-links">
          {NAVIGATION_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => onSectionNav(e, item.id)}
            >
              {item.label}
            </a>
          ))}
          <a href={ROUTES.CAREER} onClick={onCareerNav}>
            Career
          </a>
        </nav>

        <a
          href="/"
          onClick={(event) => onOpenDemoModal(event, 'book-demo')}
          className="btn btn-primary nav-btn"
        >
          Book Demo
        </a>

        <button
          type="button"
          onClick={onLogout}
          className="btn btn-dark nav-btn logout-btn"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
