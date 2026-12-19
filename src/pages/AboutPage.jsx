import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { defaultPortfolio } from '../../server/defaultPortfolio';
import Navbar from '../components/Navbar';
import Journey from '../components/Journey';
import Skills from '../components/Skills';
import Footer from '../components/Footer';

export default function AboutPage() {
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

  const paragraphs = (portfolio.seo?.heroSubtitle || '').split('\n\n').filter(Boolean);
  const showUpcoming = portfolio.settings?.modules?.aboutUpcoming !== false;

  return (
    <div className="r">
      <Navbar monogram={portfolio.settings?.monogram} />

      <div style={{ position: 'relative' }}>
        <div
          aria-hidden={showUpcoming ? 'true' : undefined}
          style={
            showUpcoming
              ? {
                  filter: 'grayscale(0.75) opacity(0.55)',
                  pointerEvents: 'none',
                  userSelect: 'none',
                }
              : undefined
          }
        >
          <div
            className="hd"
            style={{
              background: '#4A0E1C',
              color: '#F5EEE2',
              padding: '156px 72px 88px',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'relative', maxWidth: '840px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <span className="m" style={{ color: '#F4B6A6' }}>
                About Me
              </span>
              <h1 style={{ fontSize: 'clamp(44px, 5vw, 74px)', lineHeight: 1.02 }}>
                From Electronics &amp; QA Leadership to{' '}
                <em className="x3" style={{ color: '#F4B6A6' }}>
                  Data Science &amp; AI
                </em>
              </h1>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '12px' }}>
                {paragraphs.map((p, idx) => (
                  <p key={idx} style={{ color: '#E2C3BC', fontSize: '18px', lineHeight: 1.7 }}>
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <main id="main">
            <Journey timeline={portfolio.timeline} />
            <Skills skills={portfolio.skills} />
          </main>
        </div>

        {showUpcoming && (
        <div
          role="status"
          aria-label="About Me page upcoming"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(115, 110, 106, 0.36)',
            WebkitBackdropFilter: 'blur(5px)',
            backdropFilter: 'blur(5px)',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            padding: '200px 24px 64px',
            zIndex: 10,
          }}
        >
          <div
            style={{
              background: '#1A0D10',
              color: '#F5EEE2',
              border: '1px solid rgba(244, 182, 166, 0.45)',
              borderRadius: '16px',
              padding: '36px 48px',
              textAlign: 'center',
              boxShadow: '0 24px 48px rgba(26, 13, 16, 0.4)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px',
              maxWidth: '460px',
            }}
          >
            <span className="m" style={{ color: '#F4B6A6', letterSpacing: '0.16em' }}>
              About Me
            </span>
            <div style={{ fontFamily: "'Instrument Serif',serif", fontSize: '52px', lineHeight: 1 }}>
              Upcoming
            </div>
            <p style={{ color: '#E2C3BC', fontSize: '15px', lineHeight: 1.6 }}>
              The dedicated About Me story page is currently being crafted and will be available soon.
            </p>
            <Link to="/" className="btn b1" style={{ marginTop: '8px' }}>
              ← Back to Home
            </Link>
          </div>
        </div>
        )}
      </div>

      <Footer settings={portfolio.settings} />
    </div>
  );
}
