export default function DashboardTab({ portfolio, onNavigate }) {
  const experienceCount = (portfolio.experience || []).length;
  const experiencePublished = (portfolio.experience || []).filter((e) => e.published !== false).length;
  const experienceDraft = experienceCount - experiencePublished;

  const projectCount = portfolio.projects.length;
  const projectPublished = portfolio.projects.filter((p) => p.published).length;
  const projectDraft = projectCount - projectPublished;

  const skillCount = portfolio.skills.reduce((acc, g) => acc + g.items.length, 0);
  const resumeVersions = portfolio.resume?.versions || [];
  const resumeCount = resumeVersions.length;
  const resumePublished = resumeVersions.filter(
    (v) => v.status === 'published' || v.active
  ).length;
  const resumeDraft = resumeCount - resumePublished;
  const missingAltCount = portfolio.projects.filter((p) => !p.thumbnailAlt).length;
  const missingEndCount = portfolio.timeline.filter((t) => !t.endDate && !t.planned).length;

  return (
    <>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '24px',
        }}
      >
        <div>
          <h1>Dashboard</h1>
          <p style={{ color: '#4A383C', marginTop: '8px' }}>
            What needs attention on your site.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            type="button"
            className="bt bp"
            onClick={() => onNavigate('experience')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M12 5v14M5 12h14" />
            </svg>
            Add experience
          </button>
        </div>
      </div>

      <div className="ad-grid-4">
        <div className="cd" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <span className="mo">Experience</span>
          <span style={{ font: "400 44px/1 'Instrument Serif',serif" }}>{experienceCount}</span>
          <span style={{ color: '#4A383C', fontSize: '13px' }}>
            {experiencePublished} published · {experienceDraft} draft
          </span>
        </div>
        <div className="cd" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <span className="mo">Projects</span>
          <span style={{ font: "400 44px/1 'Instrument Serif',serif" }}>{projectCount}</span>
          <span style={{ color: '#4A383C', fontSize: '13px' }}>
            {projectPublished} published · {projectDraft} draft
          </span>
        </div>
        <div className="cd" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <span className="mo">Skills</span>
          <span style={{ font: "400 44px/1 'Instrument Serif',serif" }}>{skillCount}</span>
          <span style={{ color: '#4A383C', fontSize: '13px' }}>
            {portfolio.skills.length} groups
          </span>
        </div>
        <div className="cd" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <span className="mo">Resume PDF</span>
          <span style={{ font: "400 44px/1 'Instrument Serif',serif" }}>
            {resumeCount}
          </span>
          <span style={{ color: '#4A383C', fontSize: '13px' }}>
            {resumePublished} published · {resumeDraft} draft
          </span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '24px' }}>
        <div className="cd" style={{ position: 'relative', overflow: 'hidden' }}>
          <div style={{ filter: 'grayscale(0.75) opacity(0.55)', pointerEvents: 'none', userSelect: 'none' }} aria-hidden="true">
          <div style={{ padding: '18px 16px 8px' }}>
            <h2>Content health</h2>
          </div>
          <div className="row">
            <span className="st c">
              <i />
              OK
            </span>
            <span style={{ flex: 1 }}>
              {portfolio.resume.activeUrl ? 'Resume PDF is active' : 'Resume section configured'}
            </span>
            <button
              type="button"
              onClick={() => onNavigate('resume')}
              style={{ fontWeight: 600, color: '#7A1530', background: 'none', border: 0, cursor: 'pointer' }}
            >
              Open
            </button>
          </div>
          <div className="row">
            <span className={`st ${missingAltCount > 0 ? 'i' : 'c'}`}>
              <i />
              {missingAltCount > 0 ? 'Fix' : 'OK'}
            </span>
            <span style={{ flex: 1 }}>
              {missingAltCount > 0
                ? `${missingAltCount} project(s) have no thumbnail alt text`
                : 'All projects have alt text'}
            </span>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              style={{ fontWeight: 600, color: '#7A1530', background: 'none', border: 0, cursor: 'pointer' }}
            >
              Open
            </button>
          </div>
          <div className="row">
            <span className={`st ${missingEndCount > 0 ? 'i' : 'c'}`}>
              <i />
              {missingEndCount > 0 ? 'Fix' : 'OK'}
            </span>
            <span style={{ flex: 1 }}>
              {missingEndCount > 0
                ? `${missingEndCount} timeline entry has no end date`
                : 'All active timeline entries have dates'}
            </span>
            <button
              type="button"
              onClick={() => onNavigate('experience')}
              style={{ fontWeight: 600, color: '#7A1530', background: 'none', border: 0, cursor: 'pointer' }}
            >
              Open
            </button>
          </div>
          <div className="row">
            <span className={`st ${portfolio.settings.portraitUrl ? 'c' : 'p'}`}>
              <i />
              {portfolio.settings.portraitUrl ? 'OK' : 'Todo'}
            </span>
            <span style={{ flex: 1 }}>
              {portfolio.settings.portraitUrl
                ? 'Hero portrait image is uploaded'
                : 'Upload your portrait photo in Media'}
            </span>
            <button
              type="button"
              onClick={() => onNavigate('media')}
              style={{ fontWeight: 600, color: '#7A1530', background: 'none', border: 0, cursor: 'pointer' }}
            >
              Open
            </button>
          </div>
          </div>

          <div
            role="status"
            aria-label="Content health upcoming"
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(115, 110, 106, 0.3)',
              WebkitBackdropFilter: 'blur(3px)',
              backdropFilter: 'blur(3px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
            }}
          >
            <div
              style={{
                background: '#1A0D10',
                color: '#F5EEE2',
                border: '1px solid rgba(244, 182, 166, 0.4)',
                borderRadius: '12px',
                padding: '16px 28px',
                textAlign: 'center',
                boxShadow: '0 16px 32px rgba(26, 13, 16, 0.25)',
              }}
            >
              <span className="mo" style={{ color: '#F4B6A6' }}>
                Live Entries
              </span>
              <div style={{ fontFamily: "'Instrument Serif',serif", fontSize: '30px', lineHeight: 1.1, marginTop: '4px' }}>
                Upcoming
              </div>
              <p style={{ color: '#E2C3BC', fontSize: '12px', marginTop: '4px' }}>
                Live entries monitor will be added here soon.
              </p>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h2>Quick actions</h2>
          <button
            type="button"
            className="bt bp"
            style={{ justifyContent: 'flex-start', height: '48px' }}
            onClick={() => onNavigate('experience')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M12 5v14M5 12h14" />
            </svg>
            Add experience
          </button>
          <button
            type="button"
            className="bt"
            style={{ justifyContent: 'flex-start', height: '48px' }}
            onClick={() => onNavigate('projects')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M12 5v14M5 12h14" />
            </svg>
            Add project
          </button>
          <button
            type="button"
            className="bt"
            style={{ justifyContent: 'flex-start', height: '48px' }}
            onClick={() => onNavigate('resume')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M12 16V4m-5 5l5-5 5 5M5 20h14" />
            </svg>
            Upload resume PDF
          </button>
          <button
            type="button"
            className="bt"
            style={{ justifyContent: 'flex-start', height: '48px' }}
            onClick={() => onNavigate('media')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6" />
            </svg>
            Upload portrait / images
          </button>
        </div>
      </div>

      <div className="cd">
        <div style={{ padding: '18px 16px 8px' }}>
          <h2>Recent activity</h2>
        </div>
        {portfolio.activity.slice(0, 6).map((act) => (
          <div key={act.id} className="row">
            <span style={{ flex: 1 }}>
              <b>{act.action}</b> {act.target}
            </span>
            <span className="mo">{act.time}</span>
          </div>
        ))}
      </div>
    </>
  );
}
