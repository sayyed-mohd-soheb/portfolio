import { Link } from 'react-router-dom';

export default function Footer({ settings }) {
  return (
    <footer
      className="ft"
      style={{
        padding: '56px 72px',
        display: 'grid',
        gridTemplateColumns: 'repeat(3,1fr)',
        gap: '28px',
        color: '#4A383C',
        fontSize: '15px',
      }}
    >
      <div>
        <div
          style={{
            fontFamily: "'Instrument Serif',serif",
            fontStyle: 'italic',
            fontSize: '30px',
            color: '#1A0D10',
          }}
        >
          {settings.monogram}
        </div>
        <p>{settings.tagline}</p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <a href="#journey">About</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
        <a href="#resume">Resume</a>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <a href={settings.email || '#contact'}>Email</a>
        <a
          href={settings.linkedin || '#contact'}
          target={settings.linkedin?.startsWith('http') ? '_blank' : undefined}
          rel="noreferrer"
        >
          LinkedIn
        </a>
        <a
          href={settings.github || '#contact'}
          target={settings.github?.startsWith('http') ? '_blank' : undefined}
          rel="noreferrer"
        >
          GitHub
        </a>
        <Link to="/admin" style={{ color: '#7A1530', fontWeight: 600 }}>
          Admin Panel →
        </Link>
        <p style={{ marginTop: '12px', fontSize: '13px' }}>
          © {settings.copyrightYear} {settings.ownerName}
        </p>
      </div>
    </footer>
  );
}
