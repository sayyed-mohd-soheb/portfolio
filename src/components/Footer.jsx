import { Link, useLocation, useNavigate } from 'react-router-dom';
import BrandMark from './BrandMark';
import { trackContactClick } from '../utils/trackClick';

export default function Footer({ settings }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const handleHashScroll = (e, id) => {
    e.preventDefault();
    if (pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate('/', { state: { scrollTo: id } });
    }
  };
  const currentYear = new Date().getFullYear();
  const displayName =
    settings.ownerName && settings.ownerName !== '[Your name]'
      ? settings.ownerName
      : 'Sayyed Mohd Soheb';
  const displayYear =
    settings.copyrightYear && settings.copyrightYear !== '[Year]'
      ? settings.copyrightYear
      : currentYear;

  return (
    <footer
      className="ft"
      style={{
        padding: '64px 72px 40px',
        background: '#EFE8DC',
        borderTop: '1px solid #DCD1BE',
        color: '#4A383C',
        fontSize: '15px',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr',
          gap: '40px',
          paddingBottom: '40px',
          borderBottom: '1px solid #DCD1BE',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Link to="/" aria-label="Home" style={{ width: 'fit-content' }}>
            <BrandMark variant="dark" />
          </Link>
          <p style={{ maxWidth: '380px', color: '#4A383C', lineHeight: 1.6 }}>
            {settings.tagline}
          </p>
          {settings.location && (
            <div className="m" style={{ color: '#6A565A', fontSize: '11px' }}>
              {settings.location}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div className="m" style={{ color: '#7A1530', marginBottom: '4px' }}>
            Navigation
          </div>
          <Link to="/about" className="ft-link">About Me</Link>
          <a href="/#experience" className="ft-link" onClick={(e) => handleHashScroll(e, 'experience')}>Experience</a>
          <Link to="/projects" className="ft-link">Projects</Link>
          <a href="/#education" className="ft-link" onClick={(e) => handleHashScroll(e, 'education')}>Education</a>
          <Link to="/contact" className="ft-link">Contact Us</Link>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div className="m" style={{ color: '#7A1530', marginBottom: '4px' }}>
            Connect
          </div>
          <a href={settings.email || '#contact'} className="ft-link" onClick={() => trackContactClick('email')}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M4 6h16v12H4zM4 7l8 6 8-6" />
            </svg>
            Email
          </a>
          <a
            href={settings.linkedin || '#contact'}
            target={settings.linkedin?.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            className="ft-link"
            onClick={() => trackContactClick('linkedin')}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
              <circle cx="4" cy="4" r="2" />
            </svg>
            LinkedIn
          </a>
          <a
            href={settings.github || '#contact'}
            target={settings.github?.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            className="ft-link"
            onClick={() => trackContactClick('github')}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 00-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 00-.1 3.2A4.6 4.6 0 004 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
            </svg>
            GitHub
          </a>
          <a
            href={settings.instagram || 'https://www.instagram.com/sayyedshoaib0786'}
            target="_blank"
            rel="noopener noreferrer"
            className="ft-link"
            onClick={() => trackContactClick('instagram')}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
            </svg>
            {settings.instagramHandle || '@sayyedshoaib0786'}
          </a>
          <a
            href={`tel:+91${(settings.phone || '9892490365').replace(/\D/g, '')}`}
            className="ft-link"
            onClick={() => trackContactClick('phone')}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
            </svg>
            {settings.phone || '9892490365'}
          </a>
          <Link to="/admin" className="ft-link" style={{ color: '#7A1530', fontWeight: 600 }}>
            Admin Panel →
          </Link>
        </div>
      </div>

      <div
        style={{
          paddingTop: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          fontSize: '13px',
          color: '#6A565A',
        }}
      >
        <span>
          © {displayYear} {displayName}. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
