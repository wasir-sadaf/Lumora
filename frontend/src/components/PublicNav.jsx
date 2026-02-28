import { Link } from 'react-router-dom';

const PublicNav = ({ homeTo = '/' }) => {
  const pageLinks = [
    { label: 'Home', to: homeTo },
    { label: 'Donate Food', to: '/app/donate' },
    { label: 'Receive Food', to: '/app/receive' },
    { label: 'Volunteer', to: '/app/volunteer' },
    { label: 'Impact', to: '/app/impact' },
    { label: 'About', to: '/app/about' },
    { label: 'FAQ', to: '/app/faq' },
    { label: 'Contact', to: '/app/contact' }
  ];

  return (
    <header className="public-nav">
      <Link to={homeTo} className="public-nav-title">
        <span className="public-nav-brand">
          <span className="brand-logo-mark" aria-hidden>
            <span className="brand-logo-leaf" />
          </span>
          <span>Lumora</span>
        </span>
      </Link>
      <nav className="public-nav-links">
        {pageLinks.map((link) => (
          <Link key={link.label} to={link.to}>
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
};

export default PublicNav;
