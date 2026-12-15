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

  return (
    <div id="projects" className="s" style={{ paddingTop: 0 }}>
      <div className="sh">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="m">Selected work</div>
          <h2>Projects</h2>
        </div>
        <a href="#projects" className="c" style={{ fontWeight: 600 }}>
          All projects →
        </a>
      </div>

      {featured && (
        <div
          className="pj"
          style={{
            display: 'grid',
            gridTemplateColumns: '7fr 5fr',
            gap: '28px',
            alignItems: 'start',
          }}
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
      )}
    </div>
  );
}
