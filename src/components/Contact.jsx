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

      {/* Layered 3D floating glassmorphic composition matching Hero stage */}
      <div
        className="ct-stage"
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: '28px',
          bottom: '24px',
          width: '320px',
          height: '320px',
          perspective: '1500px',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            transformStyle: 'preserve-3d',
            transform: 'rotateY(-24deg) rotateX(8deg) rotateZ(2deg)',
          }}
        >
          <div
            className="g fa"
            style={{
              left: '80px',
              top: '20px',
              width: '210px',
              height: '240px',
              padding: '22px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              textAlign: 'left',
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
                fontSize: '28px',
                color: '#F5EEE2',
                lineHeight: 1.05,
              }}
            >
              Let&apos;s build something meaningful.
            </div>
          </div>

          <div
            className="g fb"
            style={{
              left: '0',
              top: '165px',
              width: '200px',
              padding: '16px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              textAlign: 'left',
            }}
          >
            <span className="st c">
              <i />
              Focus
            </span>
            <span style={{ fontSize: '14px' }}>Data Science · ML · AI</span>
          </div>

          <div
            className="g fc"
            style={{
              right: '0',
              top: '70px',
              width: '175px',
              padding: '14px 16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              textAlign: 'left',
              borderStyle: 'dashed',
            }}
          >
            <span className="st p">
              <i />
              Response
            </span>
            <span style={{ fontSize: '13px', color: '#E2C3BC' }}>Open to roles</span>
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
        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <a
            href={settings.email || 'mailto:sayyedsoheb145@gmail.com'}
            className="btn b1"
            style={{ gap: '10px' }}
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
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 00-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 00-.1 3.2A4.6 4.6 0 004 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
            </svg>
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
