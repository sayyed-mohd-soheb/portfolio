import { Link } from 'react-router-dom';

function ProjectCard({ project, thumbnailHeight }) {
  return (
    <div className="card">
      <div className="pl" style={{ height: `${thumbnailHeight}px`, overflow: 'hidden' }}>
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
      <div
        style={{
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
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
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '14px',
            fontWeight: 600,
            marginTop: '4px',
          }}
        >
          <span className="c">Details →</span>
          <span className="m">{project.year}</span>
        </div>
      </div>
    </div>
  );
}

export default function Projects({ projects = [] }) {
  const published = projects.filter((p) => p.published !== false);
  const featured = published.find((p) => p.featured) || published[0];
  const secondary = published.filter((p) => p.id !== featured?.id).slice(0, 2);

  const isPlaceholderState =
    published.length === 0 ||
    published.every((p) => p.title.trim() === '[Project title]');

  return (
    <div id="projects" className="s" style={{ paddingTop: 0 }}>
      <div className="sh">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="m">Selected work</div>
          <h2>Projects</h2>
        </div>
        <Link to="/projects" className="c" style={{ fontWeight: 600 }}>
          All projects →
        </Link>
      </div>

      {featured && (
        <div style={{ position: 'relative' }}>
          <div
            className="pj"
            style={{
              display: 'grid',
              gridTemplateColumns: '7fr 5fr',
              gap: '28px',
              alignItems: 'start',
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
            <ProjectCard project={featured} thumbnailHeight={430} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
              {secondary.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  thumbnailHeight={110}
                />
              ))}
            </div>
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
                zIndex: 2,
              }}
            >
              <div
                style={{
                  background: '#1A0D10',
                  color: '#F5EEE2',
                  border: '1px solid rgba(244, 182, 166, 0.45)',
                  borderRadius: '14px',
                  padding: '24px 40px',
                  textAlign: 'center',
                  boxShadow: '0 24px 48px rgba(26, 13, 16, 0.35)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <span
                  className="m"
                  style={{
                    color: '#F4B6A6',
                    letterSpacing: '0.16em',
                    fontSize: '12px',
                  }}
                >
                  Selected Work
                </span>
                <div
                  style={{
                    fontFamily: "'Instrument Serif',serif",
                    fontSize: '42px',
                    lineHeight: 1,
                  }}
                >
                  Upcoming
                </div>
                <p style={{ color: '#E2C3BC', fontSize: '14px', maxWidth: '320px' }}>
                  Data Science, Engineering, and QA case studies are being curated and will be published soon.
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
