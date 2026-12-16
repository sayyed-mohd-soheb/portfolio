import { useState } from 'react';
import { navLinks } from '../data/portfolioData';
import BotLogo from './BotLogo';

export default function Hero({ settings, seo, education, resume }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bioExpanded, setBioExpanded] = useState(false);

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

      <div
        className="tb"
        style={{
          position: 'relative',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          height: '96px',
          padding: '0 72px',
          borderBottom: '1px solid rgba(245,238,226,.28)',
        }}
      >
        <BotLogo monogram={settings.monogram} />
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
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              style={link.active ? { color: '#F5EEE2' } : undefined}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn b1"
            style={{ minHeight: '42px', padding: '0 22px' }}
          >
            Contact
          </a>
        </nav>
        <button
          type="button"
          className="mb"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          style={{
            display: 'none',
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            border: '1px solid rgba(245,238,226,.3)',
            background: 'transparent',
            color: '#F5EEE2',
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d={menuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 8h16M4 16h16'} />
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav className="mobile-drawer" aria-label="Mobile Primary">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{ color: link.active ? '#F5EEE2' : '#E2C3BC', fontSize: '16px' }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn b1"
            onClick={() => setMenuOpen(false)}
            style={{ minHeight: '44px', alignSelf: 'flex-start' }}
          >
            Contact
          </a>
        </nav>
      )}

      <div
        className="hc"
        style={{
          position: 'relative',
          padding: '72px 72px 0',
          display: 'flex',
          flexDirection: 'column',
          gap: '30px',
          width: '700px',
        }}
      >
        <p className="m rise" style={{ color: '#F4B6A6', animationDelay: '.1s' }}>
          {seo.heroEyebrow}
        </p>
        <h1
          className="rise"
          style={{ fontSize: 'clamp(42px, 5vw, 68px)', lineHeight: 1.02, animationDelay: '.25s' }}
        >
          {seo.heroTitlePrefix}{' '}
          <em className="x3" style={{ color: '#F4B6A6' }}>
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
          className="rise"
          style={{ display: 'flex', gap: '14px', animationDelay: '.6s' }}
        >
          <a href="#projects" className="btn b1">
            View Projects
          </a>
          <a
            href={resume.activeUrl || '#resume'}
            target={resume.activeUrl ? '_blank' : undefined}
            rel={resume.activeUrl ? 'noreferrer' : undefined}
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
              left: '150px',
              top: '40px',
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
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              'Your portrait'
            )}
          </div>
          <div
            className="g fb"
            style={{
              left: 0,
              top: '330px',
              width: '270px',
              padding: '22px',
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
              right: 0,
              top: '130px',
              width: '250px',
              padding: '22px',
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
              left: '90px',
              top: '540px',
              width: '300px',
              padding: '22px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              borderStyle: 'dashed',
            }}
          >
            <span className="st p">
              <i />
              Planned · a goal
            </span>
            <span style={{ color: '#E2C3BC' }}>{education.goalStageLabel}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
