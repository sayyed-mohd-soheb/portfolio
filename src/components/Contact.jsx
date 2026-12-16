export default function Contact({ seo, settings }) {
  return (
    <div
      id="contact"
      className="hd ct"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: '#4A0E1C',
        color: '#F5EEE2',
        padding: '150px 72px',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(50% 80% at 50% 120%,rgba(244,182,166,.32),transparent 70%)',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: '20px',
          bottom: '-20px',
          width: '280px',
          height: '280px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(244,182,166,0.28) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div className="ct-glass" aria-hidden="true">
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            padding: '20px',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            textAlign: 'left',
          }}
        >
          <span className="st i" style={{ color: '#F4B6A6' }}>
            <i style={{ borderColor: '#F4B6A6' }} />
            Open to connect
          </span>
          <div
            style={{
              fontFamily: "'Instrument Serif',serif",
              fontStyle: 'italic',
              fontSize: '26px',
              color: '#F5EEE2',
              lineHeight: 1.1,
            }}
          >
            Data Science &amp; ML
          </div>
        </div>
      </div>

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '28px',
        }}
      >
        <div className="m" style={{ color: '#F4B6A6' }}>
          Final scene
        </div>
        <h2 style={{ fontSize: '132px', lineHeight: 0.92, maxWidth: '1000px' }}>
          {seo.contactHeadingPrefix}{' '}
          <em className="x3" style={{ color: '#F4B6A6' }}>
            {seo.contactHeadingHighlight}
          </em>
        </h2>
        <p style={{ color: '#E2C3BC', maxWidth: '520px' }}>{seo.contactSubtext}</p>
        <div style={{ display: 'flex', gap: '14px' }}>
          <a href={settings.email || '#contact'} className="btn b1">
            Email me
          </a>
          <a
            href={settings.linkedin || '#contact'}
            target={settings.linkedin?.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            className="btn b2"
          >
            LinkedIn
          </a>
          <a
            href={settings.github || '#contact'}
            target={settings.github?.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            className="btn b2"
          >
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
