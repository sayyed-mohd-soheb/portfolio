import { Link } from 'react-router-dom';
import { trackContactClick } from '../utils/trackClick';

export default function Contact({ seo, settings }) {
  const phoneDigits = (settings.phone || '9892490365').replace(/\D/g, '');

  return (
    <div
      id="contact"
      className="hd ct"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: '#4A0E1C',
        color: '#F5EEE2',
        padding: '120px 72px',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(50% 80% at 75% 60%,rgba(244,182,166,.28),transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'grid',
          gridTemplateColumns: '1.25fr 1fr',
          gap: '48px',
          alignItems: 'center',
        }}
      >
        {/* Left column: left-aligned Final Scene copy & CTAs */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            textAlign: 'left',
            gap: '24px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <div className="m" style={{ color: '#F4B6A6' }}>
              Final scene
            </div>
            {settings.showAvailabilityBadge && settings.availabilityStatus && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  padding: '4px 12px',
                  borderRadius: '999px',
                  border: '1px solid rgba(244, 182, 166, 0.38)',
                  background: 'rgba(244, 182, 166, 0.12)',
                  color: '#F5EEE2',
                  fontSize: '12px',
                  fontWeight: 500,
                }}
              >
                <span
                  style={{
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                    background: '#6EE7B7',
                  }}
                />
                {settings.availabilityStatus}
              </span>
            )}
          </div>
          <h2
            style={{
              fontSize: 'clamp(46px, 6.2vw, 96px)',
              lineHeight: 0.96,
              maxWidth: '720px',
            }}
          >
            {seo.contactHeadingPrefix}{' '}
            <em className="x3" style={{ color: '#F4B6A6' }}>
              {seo.contactHeadingHighlight}
            </em>
          </h2>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a
              href={settings.email || 'mailto:sayyedsoheb145@gmail.com'}
              className="btn b1"
              style={{ gap: '10px' }}
              onClick={() => trackContactClick('email')}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 6h16v12H4zM4 7l8 6 8-6" />
              </svg>
              Email me
            </a>
            <a
              href={settings.linkedin || 'https://www.linkedin.com'}
              target="_blank"
              rel="noopener noreferrer"
              className="btn b2"
              style={{ gap: '10px' }}
              onClick={() => trackContactClick('linkedin')}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              LinkedIn
            </a>
            <a
              href={settings.github || 'https://github.com/sayyed-mohd-soheb'}
              target="_blank"
              rel="noopener noreferrer"
              className="btn b2"
              style={{ gap: '10px' }}
              onClick={() => trackContactClick('github')}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 00-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 00-.1 3.2A4.6 4.6 0 004 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
              </svg>
              GitHub
            </a>
            <a
              href={`https://wa.me/91${phoneDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn b2"
              style={{ gap: '10px' }}
              onClick={() => trackContactClick('whatsapp')}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.31.38-.44.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.41.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
              </svg>
              WhatsApp
            </a>
            <Link to="/contact" className="btn b2" style={{ gap: '10px' }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              Contact
            </Link>
            {settings.freelanceMode && settings.bookingUrl && (
              <a
                href={settings.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn b2"
                style={{ gap: '10px' }}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
                Book a Call
              </a>
            )}
          </div>
        </div>

        {/* Right column: rich frosted-glass 3D cluster with ambient light orbs */}
        <div
          className="ct-stage"
          aria-hidden="true"
          style={{
            position: 'relative',
            width: '100%',
            height: '430px',
            perspective: '1500px',
            pointerEvents: 'none',
          }}
        >
          {/* Ambient glowing orbs behind glass for visible frosted refraction */}
          <div
            style={{
              position: 'absolute',
              left: '14%',
              top: '18%',
              width: '210px',
              height: '210px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(244,182,166,0.55) 0%, rgba(122,21,48,0.2) 55%, transparent 75%)',
              filter: 'blur(26px)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              right: '6%',
              bottom: '10%',
              width: '230px',
              height: '230px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(229,184,75,0.28) 0%, rgba(244,182,166,0.2) 50%, transparent 75%)',
              filter: 'blur(30px)',
            }}
          />
          <svg
            viewBox="0 0 420 260"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              opacity: 0.35,
            }}
          >
            <path
              d="M0 170 C 90 70, 180 230, 270 130 S 360 60, 420 110"
              fill="none"
              stroke="#F4B6A6"
              strokeWidth="1.5"
            />
          </svg>

          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              transformStyle: 'preserve-3d',
              transform: 'rotateY(-18deg) rotateX(6deg) rotateZ(1deg)',
            }}
          >
            <div
              className="g fa"
              style={{
                left: '28px',
                top: '28px',
                width: '270px',
                padding: '26px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                textAlign: 'left',
                WebkitBackdropFilter: 'blur(18px) saturate(140%)',
                backdropFilter: 'blur(18px) saturate(140%)',
                background:
                  'linear-gradient(145deg, rgba(245, 238, 226, 0.18) 0%, rgba(244, 182, 166, 0.08) 60%, rgba(26, 13, 16, 0.16) 100%)',
              }}
            >
              <span className="st i" style={{ color: '#F4B6A6' }}>
                <i style={{ borderColor: '#F4B6A6' }} />
                Available
              </span>
              <div
                style={{
                  fontFamily: "'Instrument Serif',serif",
                  fontStyle: 'italic',
                  fontSize: '30px',
                  color: '#F5EEE2',
                  lineHeight: 1.08,
                }}
              >
                Open for Data Science, ML &amp; QA collaborations.
              </div>
            </div>

            <div
              className="g fc"
              style={{
                right: '12px',
                top: '150px',
                width: '245px',
                padding: '20px 22px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                textAlign: 'left',
                borderStyle: 'dashed',
                WebkitBackdropFilter: 'blur(18px) saturate(140%)',
                backdropFilter: 'blur(18px) saturate(140%)',
                background:
                  'linear-gradient(145deg, rgba(245, 238, 226, 0.16) 0%, rgba(244, 182, 166, 0.06) 100%)',
              }}
            >
              <span className="st p">
                <i />
                Response
              </span>
              <span style={{ fontSize: '14px', color: '#F5EEE2' }}>
                Typically replies within 24 hours.
              </span>
            </div>

            <div
              className="g fb"
              style={{
                left: '52px',
                top: '258px',
                width: '260px',
                padding: '20px 22px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                textAlign: 'left',
                WebkitBackdropFilter: 'blur(18px) saturate(140%)',
                backdropFilter: 'blur(18px) saturate(140%)',
                background:
                  'linear-gradient(145deg, rgba(245, 238, 226, 0.18) 0%, rgba(122, 21, 48, 0.18) 100%)',
              }}
            >
              <span className="st c">
                <i />
                Connect
              </span>
              <span style={{ fontSize: '14px', fontWeight: 600 }}>
                Email · LinkedIn · WhatsApp · GitHub
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
