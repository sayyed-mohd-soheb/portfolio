import { Link } from 'react-router-dom';

export default function Footer({ settings }) {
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
          <div
            style={{
              fontFamily: "'Instrument Serif',serif",
              fontStyle: 'italic',
              fontSize: '34px',
              color: '#1A0D10',
              lineHeight: 1,
            }}
          >
            {settings.monogram}
          </div>
          <p style={{ maxWidth: '380px', color: '#4A383C', lineHeight: 1.6 }}>
            {settings.tagline}
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div className="m" style={{ color: '#7A1530', marginBottom: '4px' }}>
            Navigation
          </div>
          <a href="#journey" className="ft-link">About</a>
          <a href="#experience" className="ft-link">Experience</a>
          <a href="#projects" className="ft-link">Projects</a>
          <a href="#education" className="ft-link">Education</a>
          <a href="#resume" className="ft-link">Resume</a>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div className="m" style={{ color: '#7A1530', marginBottom: '4px' }}>
            Connect
          </div>
          <a href={settings.email || '#contact'} className="ft-link">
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
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 00-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 00-.1 3.2A4.6 4.6 0 004 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
            </svg>
            GitHub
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
        <span className="m">Built with MERN</span>
      </div>
    </footer>
  );
}
