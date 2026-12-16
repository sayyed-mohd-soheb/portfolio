import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navLinks } from '../data/portfolioData';
import BotLogo from './BotLogo';

export default function Navbar({ monogram = 'S. M.' }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const renderLink = (link, onClick) => {
    const isRoute = link.href.startsWith('/') && !link.href.startsWith('/#');
    const isActive =
      (link.href === '/' && pathname === '/') ||
      (isRoute && pathname === link.href);

    if (isRoute) {
      return (
        <Link
          key={link.label}
          to={link.href}
          onClick={onClick}
          style={isActive ? { color: '#F5EEE2', fontWeight: 600 } : undefined}
        >
          {link.label}
        </Link>
      );
    }

    return (
      <a key={link.label} href={link.href} onClick={onClick}>
        {link.label}
      </a>
    );
  };

  return (
    <>
      <div
        className="tb"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          height: '96px',
          padding: '0 72px',
          background: 'rgba(74, 14, 28, 0.9)',
          WebkitBackdropFilter: 'blur(12px)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(245,238,226,.28)',
          color: '#F5EEE2',
        }}
      >
        <BotLogo monogram={monogram} />
        <nav
          className="nv"
          aria-label="Primary"
          style={{
            display: 'flex',
            gap: '34px',
            alignItems: 'center',
            fontSize: '15px',
            color: '#E2C3BC',
          }}
        >
          {navLinks.map((link) => renderLink(link))}
          <Link
            to="/contact"
            className="btn b1"
            style={{ minHeight: '42px', padding: '0 22px' }}
          >
            Contact
          </Link>
        </nav>
        <button
          type="button"
          className="mb"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          style={{
            display: 'none',
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            border: '1px solid rgba(245,238,226,.3)',
            background: 'transparent',
            color: '#F5EEE2',
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d={menuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 8h16M4 16h16'} />
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav className="mobile-drawer" aria-label="Mobile Primary">
          {navLinks.map((link) => renderLink(link, () => setMenuOpen(false)))}
          <Link
            to="/contact"
            className="btn b1"
            onClick={() => setMenuOpen(false)}
            style={{ minHeight: '44px', alignSelf: 'flex-start' }}
          >
            Contact
          </Link>
        </nav>
      )}
    </>
  );
}
