import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const NavBar = () => {
  const location = useLocation();

  const links = [
    { to: '/', label: 'Welcome' },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/predictions', label: 'Predictions' },
    { to: '/profile', label: 'Health Profile' },
    { to: '/about', label: 'About' },
  ];

  return (
    <nav className="nav-bar" style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1rem', padding: '1rem', marginBottom: '2rem', background: 'var(--panel-bg)', backdropFilter: 'var(--glass-blur)', borderRadius: '20px', border: '1px solid var(--panel-border)', boxShadow: 'var(--card-shadow)' }}>
      {links.map((link) => (
        <Link
          key={link.to}
          to={link.to}
          style={{ 
            padding: '0.5rem 1.5rem', 
            borderRadius: '12px', 
            textDecoration: 'none', 
            color: location.pathname === link.to ? 'var(--bg-color)' : 'var(--text-main)', 
            background: location.pathname === link.to ? 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)' : 'transparent',
            fontWeight: location.pathname === link.to ? '700' : '500',
            transition: 'all 0.3s ease'
          }}
          className={`nav-link ${location.pathname === link.to ? 'active' : ''}`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
};

export default NavBar;
