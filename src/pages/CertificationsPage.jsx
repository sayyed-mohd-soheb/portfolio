import { useEffect, useState } from 'react';
import { defaultPortfolio } from '../../server/defaultPortfolio';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function CertificationsPage() {
  const [portfolio, setPortfolio] = useState(defaultPortfolio);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetch('/api/portfolio')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setPortfolio(data);
      })
      .catch(() => {});
  }, []);

  const published = (portfolio.certifications || []).filter(
    (c) => c.published !== false
  );

  return (
    <div className="r">
      <Navbar monogram={portfolio.settings?.monogram} />

      <div
        className="hd"
        style={{
          background: '#4A0E1C',
          color: '#F5EEE2',
          padding: '156px 72px 80px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(50% 60% at 80% 30%, rgba(244,182,166,.24), transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'relative',
            maxWidth: '780px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <span className="m" style={{ color: '#F4B6A6' }}>
            Verified Credentials
          </span>
          <h1 style={{ fontSize: 'clamp(44px, 5vw, 76px)', lineHeight: 1.02 }}>
            Certifications &amp;{' '}
            <em className="x3" style={{ color: '#F4B6A6' }}>
              Credentials.
            </em>
          </h1>
          <p style={{ color: '#E2C3BC', fontSize: '18px' }}>
            Industry certifications, specialized coursework, and verified technical credentials.
          </p>
        </div>
      </div>

      <main id="main" className="s" style={{ paddingTop: '56px', paddingBottom: '88px' }}>
        {published.length === 0 ? (
          <div className="card" style={{ padding: '40px', textAlign: 'center', borderRadius: '12px' }}>
            <p style={{ color: '#4A383C', margin: 0 }}>
              No certifications published yet. Add them from the Admin Panel.
            </p>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '24px',
            }}
          >
            {published.map((cert) => (
              <div
                key={cert.id}
                className="card"
                style={{
                  borderRadius: '12px',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '168px',
                    background: '#EFE8DC',
                    borderBottom: '1px solid #DCD1BE',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    padding: cert.logoUrl ? 0 : '20px',
                  }}
                >
                  {cert.logoUrl ? (
                    <img
                      src={cert.logoUrl}
                      alt={cert.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <div
                      style={{
                        width: '60px',
                        height: '60px',
                        borderRadius: '14px',
                        background: '#4A0E1C',
                        color: '#F4B6A6',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="8" r="6" />
                        <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
                      </svg>
                    </div>
                  )}
                </div>
                <div style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span className="m" style={{ color: '#7A1530' }}>
                    {cert.details || 'Verified Credential'}
                  </span>
                  <h2 style={{ fontSize: '26px', lineHeight: 1.15, color: '#1A0D10' }}>
                    {cert.name}
                  </h2>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer settings={portfolio.settings} />
    </div>
  );
}
