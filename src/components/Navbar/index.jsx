import { NAVIGATION_ITEMS } from '../../constants/navigation.js';
import semantix_logo from '../../assets/semantix_logo.png';

export function Navbar({ onSectionNav, onCareerNav, onOpenDemoModal, onLogout }) {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <div className="brand">
          <div className="brand-icon navbar-brand-icon">
            <img
              src={semantix_logo}
              alt="Semantix Logo"
              className="navbar-brand-image"
            />
          </div>

        </div>

        <nav className="nav-links">
          {NAVIGATION_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => onSectionNav(e, item.id)}
            >
              <span className="nav-link-content">
                <img
                  src={item.icon}
                  alt={`${item.label} icon`}
                  className="nav-link-icon"
                />
                <span>{item.label}</span>
              </span>
            </a>
          ))}
          {/* <a href={ROUTES.CAREER} onClick={onCareerNav}>
            Career
          </a> */}
        </nav>

        <a
          href="/"
          onClick={(event) => onOpenDemoModal(event, 'book-demo')}
          className="btn btn-primary nav-btn"
        >
          Book Demo
        </a>

        {/* <button
          type="button"
          onClick={onLogout}
          className="btn btn-dark nav-btn logout-btn"
        >
          Logout
        </button> */}
      </div>
    </header>
  );
}
