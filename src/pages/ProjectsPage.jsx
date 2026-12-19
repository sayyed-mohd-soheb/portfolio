import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { defaultPortfolio } from '../../server/defaultPortfolio';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const DEFAULT_CATEGORIES = ['Data Science', 'Engineering', 'QA', 'Web'];

export default function ProjectsPage() {
  const [portfolio, setPortfolio] = useState(defaultPortfolio);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
    fetch('/api/portfolio')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setPortfolio(data);
      })
      .catch(() => {});
  }, []);

  const published = (portfolio.projects || []).filter((p) => p.published !== false);
  const categories = [
    'All',
    ...Array.from(
      new Set([
        ...DEFAULT_CATEGORIES,
        ...published.map((p) => p.category).filter(Boolean),
      ])
    ),
  ];
  const filtered = published.filter(
    (p) => filter === 'All' || p.category === filter
  );
  const isPlaceholderState =
    published.length === 0 ||
    published.every((p) => p.title.trim() === '[Project title]');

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
        <div style={{ position: 'relative', maxWidth: '820px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <span className="m" style={{ color: '#F4B6A6' }}>
            Selected Work
          </span>
          <h1 style={{ fontSize: 'clamp(44px, 5vw, 76px)', lineHeight: 1.02 }}>
            Projects &amp;{' '}
            <em className="x3" style={{ color: '#F4B6A6' }}>
              Case Studies
            </em>
          </h1>
          <p style={{ color: '#E2C3BC', fontSize: '18px', maxWidth: '600px' }}>
            Applied work across Data Science, Machine Learning, Electronics Engineering, and Software Quality Assurance.
          </p>
          <div style={{ marginTop: '8px' }}>
            <Link to="/" className="btn b2">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>

      <main id="main" className="s" style={{ paddingTop: '56px', paddingBottom: '88px' }}>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '36px' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className="chip"
              style={{
                cursor: 'pointer',
                fontFamily: 'inherit',
                ...(filter === cat
                  ? { background: '#7A1530', color: '#F5EEE2', borderColor: '#7A1530' }
                  : { background: '#F9F4EA' }),
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ position: 'relative' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '24px',
              ...(isPlaceholderState
                ? {
                    filter: 'grayscale(0.75) opacity(0.65)',
                    pointerEvents: 'none',
                    userSelect: 'none',
                  }
                : {}),
            }}
            aria-hidden={isPlaceholderState ? 'true' : undefined}
          >
            {filtered.map((project) => (
              <div key={project.id} className="card">
                <div className="pl" style={{ height: '200px', overflow: 'hidden' }}>
                  {project.thumbnailUrl ? (
                    <img
                      src={project.thumbnailUrl}
                      alt={project.thumbnailAlt || project.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    'Project thumbnail'
                  )}
                </div>
                <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="m">{project.category}</span>
                    <span className={`st ${project.statusClass}`}>
                      <i />
                      {project.statusLabel}
                    </span>
                  </div>
                  <h3>{project.title}</h3>
                  <p style={{ color: '#4A383C', fontSize: '15px' }}>{project.description}</p>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {(project.tools || []).map((tool, idx) => (
                      <span key={idx} className="chip">
                        {tool}
                      </span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', fontWeight: 600, marginTop: '4px' }}>
                    <span className="c">Details →</span>
                    <span className="m">{project.year}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {isPlaceholderState && (
            <div
              role="status"
              aria-label="Projects upcoming"
              style={{
                position: 'absolute',
                inset: '-12px',
                borderRadius: '12px',
                background: 'rgba(115, 110, 106, 0.36)',
                WebkitBackdropFilter: 'blur(4px)',
                backdropFilter: 'blur(4px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '24px',
              }}
            >
              <div
                style={{
                  background: '#1A0D10',
                  color: '#F5EEE2',
                  border: '1px solid rgba(244, 182, 166, 0.45)',
                  borderRadius: '14px',
                  padding: '28px 44px',
                  textAlign: 'center',
                  boxShadow: '0 24px 48px rgba(26, 13, 16, 0.35)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <span className="m" style={{ color: '#F4B6A6', letterSpacing: '0.16em' }}>
                  Projects Template
                </span>
                <div style={{ fontFamily: "'Instrument Serif',serif", fontSize: '44px', lineHeight: 1 }}>
                  Upcoming
                </div>
                <p style={{ color: '#E2C3BC', fontSize: '14px', maxWidth: '340px' }}>
                  Full case studies and project breakdowns are being prepared and can be published anytime from the Admin Panel.
                </p>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer settings={portfolio.settings} />
    </div>
  );
}
