import { CircleHelp, HandHeart, House, Info, LineChart, LogOut, PackagePlus, Phone, Truck, User } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const pageLinks = [
  { label: 'Dashboard', to: '/app/home', icon: House },
  { label: 'Donate Food', to: '/app/donate', icon: PackagePlus },
  { label: 'Receive Food', to: '/app/receive', icon: HandHeart },
  { label: 'Volunteer', to: '/app/volunteer', icon: Truck },
  { label: 'Impact', to: '/app/impact', icon: LineChart },
  { label: 'About', to: '/app/about', icon: Info },
  { label: 'FAQ', to: '/app/faq', icon: CircleHelp },
  { label: 'Contact', to: '/app/contact', icon: Phone }
];

const Sidebar = ({ isCollapsed, onCloseMobile }) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const initials = (user?.name || 'User')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');

  const handleSignOut = () => {
    logout();
    onCloseMobile?.();
    navigate('/', { replace: true });
  };

  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div>
        <div className="sidebar-head">
          <div>{!isCollapsed ? <p className="tagline">Take action to reduce food waste</p> : null}</div>
        </div>

        <nav className="nav-links action-nav-links">
          {pageLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                to={link.to}
                key={link.label}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={onCloseMobile}
              >
                <Icon size={16} className="nav-link-icon" />
                {!isCollapsed ? <span>{link.label}</span> : null}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="sidebar-footer">
        <div className="sidebar-footer-divider" />
        <NavLink to="/app/profile" className={({ isActive }) => `sidebar-account-link ${isActive ? 'active' : ''}`} onClick={onCloseMobile}>
          <span className="sidebar-avatar" aria-hidden>
            {initials || 'U'}
          </span>
          {!isCollapsed ? <span>Profile</span> : null}
        </NavLink>
        <button type="button" className="sidebar-signout-btn" onClick={handleSignOut}>
          <LogOut size={16} />
          {!isCollapsed ? <span>Sign Out</span> : null}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
