import { Link } from 'react-router-dom';

export default function Certifications({ certifications = [] }) {
  const published = certifications.filter((c) => c.published !== false);
  if (published.length === 0) return null;

  const trackItems = [...published, ...published];

  return (
    <div id="certifications" className="s" style={{ paddingTop: 0, paddingBottom: '56px' }}>
      <div
        className="sh"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: '32px',
          gap: '16px',
        }}
      >
        <div>
          <div className="m" style={{ color: '#7A1530' }}>
            Verified Credentials
          </div>
          <h2 style={{ marginTop: '6px' }}>
            Certifications
          </h2>
        </div>
        <Link
          to="/certifications"
          style={{
            fontWeight: 600,
            color: '#7A1530',
            borderBottom: '1px solid #7A1530',
            paddingBottom: '2px',
          }}
        >
          View more →
        </Link>
      </div>

      <div className="cert-marquee">
        <div className="cert-track">
          {trackItems.map((cert, idx) => (
            <div
              key={`${cert.id}-${idx}`}
              className="card"
              style={{
                width: '280px',
                flex: 'none',
                borderRadius: '12px',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  height: '132px',
                  background: '#EFE8DC',
                  borderBottom: '1px solid #DCD1BE',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  padding: cert.logoUrl ? 0 : '16px',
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
                      width: '52px',
                      height: '52px',
                      borderRadius: '12px',
                      background: '#4A0E1C',
                      color: '#F4B6A6',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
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
              <div
                style={{
                  padding: '18px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <h3 style={{ fontSize: '24px', lineHeight: 1.15, color: '#1A0D10' }}>
                  {cert.name}
                </h3>
                {cert.details && (
                  <p style={{ color: '#6A565A', fontSize: '13px' }}>
                    {cert.details}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
