import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { navLinks } from '../data/portfolioData';
import BrandMark from './BrandMark';
import BotLogo from './BotLogo';

const DOCK_ICONS = {
  Home: 'M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  'About Me': 'M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm-7 9a7 7 0 0 1 14 0',
  Experience: 'M4 8h16v11H4zM9 8V5h6v3',
  Projects: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  Education: 'M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5',
  Certifications: 'M12 14a6 6 0 100-12 6 6 0 000 12zM15.48 12.89L17 22l-5-3-5 3 1.52-9.11',
  Contact: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
};

export default function Navbar({ monogram = 'S. M.' }) {
  const { pathname, state } = useLocation();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('home');
  const scrollLockUntilRef = useRef(0);

  useEffect(() => {
    if (pathname !== '/') {
      setActiveSection('home');
      return undefined;
    }

    if (state?.scrollTo === 'experience' || state?.scrollTo === 'education') {
      setActiveSection(state.scrollTo);
      scrollLockUntilRef.current = Date.now() + 700;
    }

    let rafId = null;
    const updateFromScroll = () => {
      if (Date.now() < scrollLockUntilRef.current) return;
      const eduEl = document.getElementById('education');
      const expEl = document.getElementById('experience');
      const eduTop = eduEl ? eduEl.getBoundingClientRect().top : Infinity;
      const expTop = expEl ? expEl.getBoundingClientRect().top : Infinity;

      if (eduTop <= 240) {
        setActiveSection('education');
      } else if (expTop <= 240) {
        setActiveSection('experience');
      } else {
        setActiveSection('home');
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        updateFromScroll();
      });
    };

    updateFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [pathname, state]);

  const handleHashNav = (e, href) => {
    e.preventDefault();
    const id = href.replace('/#', '');
    if (id === 'experience' || id === 'education') {
      setActiveSection(id);
      scrollLockUntilRef.current = Date.now() + 700;
    }
    if (pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate('/', { state: { scrollTo: id } });
    }
  };

  const renderLink = (link) => {
    const isHash = link.href.startsWith('/#');
    const isActive =
      (link.href === '/' && pathname === '/') ||
      (!isHash && link.href !== '/' && pathname === link.href);

    if (isHash) {
      return (
        <a
          key={link.label}
          href={link.href}
          onClick={(e) => handleHashNav(e, link.href)}
        >
          {link.label}
        </a>
      );
    }

    return (
      <Link
        key={link.label}
        to={link.href}
        style={isActive ? { color: '#F5EEE2', fontWeight: 600 } : undefined}
      >
        {link.label}
      </Link>
    );
  };

  const mobileDockLinks = [
    { label: 'Home', href: '/' },
    { label: 'Experience', href: '/#experience' },
    { label: 'Education', href: '/#education' },
    { label: 'About Me', href: '/about' },
    { label: 'Projects', href: '/projects' },
    { label: 'Certifications', href: '/certifications' },
    { label: 'Contact', href: '/contact' },
  ];

  const getDockActive = (link) => {
    if (link.href === '/') return pathname === '/' && activeSection === 'home';
    if (link.href === '/#experience') return pathname === '/' && activeSection === 'experience';
    if (link.href === '/#education') return pathname === '/' && activeSection === 'education';
    return pathname === link.href;
  };

  const activeDockIndex = Math.max(
    0,
    mobileDockLinks.findIndex((link) => getDockActive(link))
  );

  const dockItemRefs = useRef([]);
  useEffect(() => {
    const activeEl = dockItemRefs.current[activeDockIndex];
    if (activeEl && typeof activeEl.scrollIntoView === 'function') {
      activeEl.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: 'smooth' });
    }
  }, [activeDockIndex]);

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
        <Link to="/" aria-label={`${monogram} Home`}>
          <BrandMark variant="light" />
        </Link>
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
        <div className="mobile-bot-slot">
          <BotLogo headerMobile />
        </div>
      </div>

      <nav className="mobile-dock" aria-label="Mobile Primary">
        <div className="mobile-dock-track">
          <span
            aria-hidden="true"
            className="mobile-dock-slider"
            style={{
              transform: `translateX(${activeDockIndex * 100}%)`,
            }}
          />
          {mobileDockLinks.map((link, idx) => {
            const isHash = link.href.startsWith('/#');
            const isActive = getDockActive(link);
            const iconPath = DOCK_ICONS[link.label] || DOCK_ICONS.Home;
            const shortLabel =
              link.label === 'About Me'
                ? 'About'
                : link.label === 'Experience'
                  ? 'Exp'
                  : link.label === 'Education'
                    ? 'Edu'
                    : link.label === 'Certifications'
                      ? 'Certs'
                      : link.label;
            const inner = (
              <>
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={iconPath} />
                </svg>
                <span>{shortLabel}</span>
              </>
            );

            if (isHash) {
              return (
                <a
                  key={link.label}
                  ref={(el) => { dockItemRefs.current[idx] = el; }}
                  href={link.href}
                  className={`mobile-dock-item ${isActive ? 'active' : ''}`}
                  onClick={(e) => handleHashNav(e, link.href)}
                >
                  {inner}
                </a>
              );
            }

            return (
              <Link
                key={link.label}
                ref={(el) => { dockItemRefs.current[idx] = el; }}
                to={link.href}
                className={`mobile-dock-item ${isActive ? 'active' : ''}`}
                onClick={() => {
                  if (link.href === '/') {
                    setActiveSection('home');
                    scrollLockUntilRef.current = Date.now() + 700;
                  }
                }}
              >
                {inner}
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="desktop-bot-slot">
        <BotLogo />
      </div>
    </>
  );
}
