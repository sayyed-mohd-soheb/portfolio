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

  return (
    <div className="r">
      <Navbar monogram={portfolio.settings?.monogram} />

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
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(50% 60% at 80% 30%, rgba(244,182,166,.24), transparent 70%)',
            pointerEvents: 'none',
          }}
        />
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
          <div style={{ display: 'flex', gap: '14px', marginTop: '16px', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn b1">
              Get in touch
            </Link>
            <Link to="/" className="btn b2">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>

      <main id="main">
        <Journey timeline={portfolio.timeline} />
        <Skills skills={portfolio.skills} />
      </main>

      <Footer settings={portfolio.settings} />
    </div>
  );
}
