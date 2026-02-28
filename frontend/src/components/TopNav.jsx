import { Link } from 'react-router-dom';

const pageLinks = [
  { label: 'Home', to: '/app/home' },
  { label: 'Donate Food', to: '/app/donate' },
  { label: 'Receive Food', to: '/app/receive' },
  { label: 'Volunteer', to: '/app/volunteer' },
  { label: 'Impact', to: '/app/impact' },
  { label: 'About', to: '/app/about' },
  { label: 'FAQ', to: '/app/faq' },
  { label: 'Contact', to: '/app/contact' }
];

const TopNav = ({ onMenuToggle }) => {
  return (
    <header className="top-nav">
      <div className="top-nav-left">
        <div className="top-nav-brand">
          <span className="brand-logo-mark" aria-hidden>
            <span className="brand-logo-leaf" />
          </span>
          <div className="top-nav-title-wrap">
            <h2>Lumora</h2>
          </div>
        </div>
      </div>

      <nav className="top-nav-links">
        {pageLinks.map((link) => (
          <Link key={link.label} to={link.to}>
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="top-nav-right">
        <button type="button" className="nav-menu-btn" onClick={onMenuToggle} aria-label="Toggle sidebar">
          ☰
        </button>
      </div>
    </header>
  );
};

export default TopNav;
