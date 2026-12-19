import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';

export default function Hero({ settings, seo, education, resume }) {
  const [bioExpanded, setBioExpanded] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    if (!resumeOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setResumeOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [resumeOpen]);

  return (
    <div
      id="top"
      className="hd hero"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: '#4A0E1C',
        color: '#F5EEE2',
        minHeight: '940px',
        paddingTop: '96px',
        paddingBottom: '72px',
      }}
    >
      <div
        className="drift"
        style={{
          position: 'absolute',
          inset: '-10%',
          background:
            'radial-gradient(45% 50% at 75% 40%,rgba(244,182,166,.32),transparent 70%)',
        }}
      />
      <div
        className="floor"
        style={{
          position: 'absolute',
          left: '-50%',
          bottom: '-60px',
          width: '200%',
          height: '460px',
          transform: 'perspective(560px) rotateX(64deg)',
          transformOrigin: '50% 100%',
          backgroundImage:
            'linear-gradient(rgba(245,238,226,.28) 1px,transparent 1px),linear-gradient(90deg,rgba(245,238,226,.28) 1px,transparent 1px)',
          backgroundSize: '80px 80px',
          WebkitMaskImage: 'linear-gradient(transparent,#000 70%)',
          maskImage: 'linear-gradient(transparent,#000 70%)',
          opacity: 0.55,
        }}
      />
      <svg
        viewBox="0 0 1280 300"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          left: 0,
          top: '330px',
          width: '100%',
          height: '240px',
          opacity: 0.5,
        }}
        aria-hidden="true"
      >
        <path
          className="wave"
          d="M0 150 C 80 40, 140 260, 220 150 S 360 60, 440 150 S 560 220, 640 150 S 760 120, 840 150 S 1000 150, 1280 150"
          fill="none"
          stroke="#F4B6A6"
          strokeWidth="1.5"
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(110% 90% at 50% 45%,transparent 55%,rgba(0,0,0,.45))',
        }}
      />

      <Navbar monogram={settings.monogram} />

      <div
        className="hc"
        style={{
          position: 'relative',
          padding: '72px 72px 0',
          display: 'flex',
          flexDirection: 'column',
          gap: '30px',
          width: 'min(780px, 60%)',
        }}
      >
        <p className="m rise" style={{ color: '#F4B6A6', animationDelay: '.1s' }}>
          {seo.heroEyebrow}
        </p>
        <h1
          className="rise"
          style={{ fontSize: 'clamp(30px, 3.4vw, 48px)', lineHeight: 1.08, animationDelay: '.25s' }}
        >
          {(seo.heroTitlePrefix || '')
            .split(/\s*\|\s*|\r?\n|\s{2,}/)
            .filter(Boolean)
            .map((line, idx) => (
              <span key={idx} style={{ display: 'block' }}>
                {line}
              </span>
            ))}
          <em className="x3" style={{ color: '#F4B6A6', display: 'block' }}>
            {seo.heroTitleHighlight}
          </em>
        </h1>
        <div className="rise" style={{ maxWidth: '540px', animationDelay: '.45s' }}>
          <p
            style={{
              fontSize: '18px',
              color: '#E2C3BC',
              whiteSpace: 'pre-line',
              ...(bioExpanded
                ? {}
                : {
                    display: '-webkit-box',
                    WebkitLineClamp: 4,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }),
            }}
          >
            {seo.heroSubtitle}
          </p>
          <button
            type="button"
            onClick={() => setBioExpanded((prev) => !prev)}
            aria-expanded={bioExpanded}
            style={{
              marginTop: '8px',
              background: 'none',
              border: 0,
              padding: 0,
              color: '#F4B6A6',
              fontFamily: "'IBM Plex Mono',monospace",
              fontSize: '12px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            {bioExpanded ? 'Less ↑' : 'More ↓'}
          </button>
        </div>
        <div
          className="rise hero-cta-row"
          style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', animationDelay: '.6s' }}
        >
          <Link to="/projects" className="btn b1">
            View Projects
          </Link>
          <button
            type="button"
            className="btn b2"
            style={{ background: 'transparent', cursor: 'pointer', fontFamily: 'inherit' }}
            onClick={() => setResumeOpen(true)}
          >
            Preview Resume
          </button>
          <a
            href={resume.activeUrl || '#resume'}
            download={resume.activeUrl ? resume.activeFilename || 'Resume.pdf' : undefined}
            target={resume.activeUrl ? '_blank' : undefined}
            rel={resume.activeUrl ? 'noopener noreferrer' : undefined}
            className="btn b2"
          >
            Download Resume
          </a>
        </div>
      </div>

      <div
        className="stage"
        aria-label="Journey status panels"
        style={{
          position: 'absolute',
          right: '40px',
          top: '150px',
          width: '560px',
          height: '700px',
          perspective: '1500px',
        }}
      >
        <div
          className="s3d"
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
              left: '90px',
              top: '30px',
              width: '310px',
              height: '430px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#E2C3BC',
              fontSize: '14px',
              overflow: 'hidden',
            }}
          >
            {settings.portraitUrl ? (
              <img
                src={settings.portraitUrl}
                alt={settings.portraitAlt || settings.ownerName}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center top',
                }}
              />
            ) : (
              'Your portrait'
            )}
          </div>
          <div
            className="g fb"
            style={{
              left: '-12px',
              top: '360px',
              width: '260px',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <span className="st c">
              <i />
              Completed
            </span>
            <span>B.E. Electronics &amp; Telecom · 6-Month QA Internship</span>
          </div>
          <div
            className="g fc"
            style={{
              right: '-16px',
              top: '300px',
              width: '235px',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <span className="st i">
              <i />
              In progress
            </span>
            <span>Master&apos;s in Data Science, Symbiosis</span>
          </div>
          <div
            className="g fd"
            style={{
              left: '110px',
              top: '540px',
              width: '300px',
              padding: '22px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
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

      {resumeOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Resume Preview"
          onClick={() => setResumeOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            background: 'rgba(26, 13, 16, 0.8)',
            WebkitBackdropFilter: 'blur(8px)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '880px',
              height: '85vh',
              background: '#F9F4EA',
              color: '#1A0D10',
              borderRadius: '16px',
              border: '1px solid #DCD1BE',
              boxShadow: '0 30px 60px rgba(0, 0, 0, 0.5)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                padding: '16px 24px',
                borderBottom: '1px solid #DCD1BE',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: '#F3EDE2',
              }}
            >
              <div>
                <span className="m" style={{ color: '#7A1530' }}>Resume Preview</span>
                <div style={{ fontWeight: 600, fontSize: '15px' }}>
                  {resume.activeFilename || 'Resume.pdf'}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                {resume.activeUrl && (
                  <a
                    href={resume.activeUrl}
                    download={resume.activeFilename || 'Resume.pdf'}
                    className="btn b1"
                    style={{ minHeight: '38px', padding: '0 18px', fontSize: '14px' }}
                  >
                    Download PDF
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  className="btn b3"
                  style={{ minHeight: '38px', padding: '0 18px', fontSize: '14px', background: 'transparent', cursor: 'pointer', fontFamily: 'inherit' }}
                >
                  Close
                </button>
              </div>
            </div>
            {resume.activeUrl ? (
              <iframe
                src={resume.activeUrl}
                title="Resume PDF Preview"
                style={{ width: '100%', flex: 1, border: 0 }}
              />
            ) : (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '32px', textAlign: 'center', gap: '10px' }}>
                <div style={{ fontFamily: "'Instrument Serif',serif", fontSize: '34px' }}>
                  No Active Resume PDF Uploaded
                </div>
                <p style={{ color: '#6A565A', maxWidth: '400px' }}>
                  Upload and activate a resume PDF in the Admin Panel (`/admin` → Resume) to preview it here.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
