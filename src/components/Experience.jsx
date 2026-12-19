import { useEffect, useRef, useState } from 'react';

export default function Experience({ experience, educationEntries }) {
  const trackRef = useRef(null);
  const eduTrackRef = useRef(null);
  const [lineProgress, setLineProgress] = useState(0);
  const [eduLineProgress, setEduLineProgress] = useState(0);
  const [visibleRoles, setVisibleRoles] = useState({});
  const [visibleEdu, setVisibleEdu] = useState({});
  const [expandedRoles, setExpandedRoles] = useState({});

  const organization = experience.organization || experience.company || 'Za Charity Feed Foundation';
  const orgBadge =
    experience.badge ||
    (organization.toLowerCase().startsWith('za')
      ? 'ZA'
      : organization
          .split(' ')
          .slice(0, 2)
          .map((w) => w[0])
          .join('')
          .toUpperCase());
  const totalDuration = experience.totalDuration || experience.dates || '6 mos';
  const location = experience.location || 'Remote';
  const roles = experience.roles || [
    {
      id: 'role-fallback',
      title: experience.role || 'QA Intern',
      type: 'Internship',
      dates: experience.dates || '',
      location,
      statusClass: experience.statusClass || 'c',
      statusLabel: experience.statusLabel || 'Completed',
      summary: (experience.highlights || []).join(' '),
      skills: [],
    },
  ];

  useEffect(() => {
    const calcProgress = (el) => {
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.85;
      const end = vh * 0.25;
      const raw = (start - rect.top) / (rect.height + start - end);
      return Math.max(0, Math.min(1, raw));
    };

    const updateProgress = () => {
      setLineProgress(calcProgress(trackRef.current));
      setEduLineProgress(calcProgress(eduTrackRef.current));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const roleId = entry.target.getAttribute('data-role-id');
            if (roleId) setVisibleRoles((prev) => ({ ...prev, [roleId]: true }));
            const eduId = entry.target.getAttribute('data-edu-id');
            if (eduId) setVisibleEdu((prev) => ({ ...prev, [eduId]: true }));
          }
        });
      },
      { threshold: 0.2 }
    );

    const roleNodes = trackRef.current?.querySelectorAll('[data-role-id]') || [];
    roleNodes.forEach((n) => observer.observe(n));
    const eduNodes = eduTrackRef.current?.querySelectorAll('[data-edu-id]') || [];
    eduNodes.forEach((n) => observer.observe(n));

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
      observer.disconnect();
    };
  }, [roles.length]);

  const educationTimeline =
    educationEntries && educationEntries.length > 2
      ? educationEntries.map((e) => ({
          id: e.id,
          stage: e.degree,
          institution: e.institution,
          dates: e.dates,
          statusClass: e.statusClass || 'c',
          statusLabel: e.statusLabel || 'Completed',
          summary: e.summary || '',
          logoUrl: e.logoUrl || '',
        }))
      : experience.educationTimeline || [
    {
      id: 'edu-t1',
      stage: 'School',
      institution: '[School Name]',
      dates: '[Dates]',
      statusClass: 'c',
      statusLabel: 'Completed',
      summary: 'Secondary school foundation.',
    },
    {
      id: 'edu-t2',
      stage: 'College (Junior College / 12th)',
      institution: '[Junior College Name]',
      dates: '[Dates]',
      statusClass: 'c',
      statusLabel: 'Completed',
      summary: 'Higher secondary education (12th Science).',
    },
    {
      id: 'edu-t3',
      stage: "Bachelor's Degree",
      institution: 'B.E. Electronics & Telecommunication · [University]',
      dates: '[Dates]',
      statusClass: 'c',
      statusLabel: 'Completed',
      summary: 'Undergraduate degree in Electronics & Telecommunication Engineering.',
    },
    {
      id: 'edu-t4',
      stage: "Master's Degree",
      institution: "Master's in Data Science · Symbiosis",
      dates: '[Dates]',
      statusClass: 'i',
      statusLabel: 'In progress',
      summary: 'Postgraduate studies in Data Science, Machine Learning, and AI.',
    },
  ];

  return (
    <div id="experience" className="s" style={{ paddingTop: '72px', paddingBottom: '56px', scrollMarginTop: '104px' }}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '32px',
        }}
      >
        <div className="sh" style={{ marginBottom: 0 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div className="m" style={{ color: '#7A1530' }}>
              Experience
            </div>
            <h2 style={{ fontSize: '60px' }}>
              Career <em>Timeline</em>
            </h2>
          </div>
        </div>

        {/* LinkedIn-style Vertical Experience Timeline */}
        <div
          className="card"
          style={{
            padding: '32px',
            borderRadius: '12px',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {experience.logoUrl ? (
              <img
                src={experience.logoUrl}
                alt={`${organization} logo`}
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '10px',
                  objectFit: 'cover',
                  border: '1px solid #DCD1BE',
                  flex: 'none',
                }}
              />
            ) : (
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '10px',
                  background: '#4A0E1C',
                  color: '#F4B6A6',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: "'Instrument Serif',serif",
                  fontStyle: 'italic',
                  fontSize: '24px',
                  flex: 'none',
                }}
              >
                {orgBadge}
              </div>
            )}
            <div>
              <h3 style={{ fontSize: '30px', color: '#1A0D10' }}>{organization}</h3>
              <div className="m" style={{ marginTop: '4px' }}>
                {totalDuration} · {location}
              </div>
            </div>
          </div>

          <div
            ref={trackRef}
            style={{
              position: 'relative',
              marginLeft: '24px',
              paddingLeft: '28px',
              borderLeft: '2px solid rgba(229, 184, 75, 0.3)',
              display: 'flex',
              flexDirection: 'column',
              gap: '28px',
            }}
          >
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '-2px',
                top: 0,
                width: '2px',
                height: `${Math.round(lineProgress * 100)}%`,
                background: 'linear-gradient(180deg, #E5B84B 0%, #D4A017 100%)',
                boxShadow: '0 0 8px rgba(229, 184, 75, 0.45)',
                transition: 'height 120ms linear',
              }}
            />
            {roles.map((role, idx) => {
              const isVisible = visibleRoles[role.id] ?? true;
              const dateParts = (role.dates || '').split('·').map((s) => s.trim()).filter(Boolean);
              const dateRange = dateParts[0] || '';
              const durationPart = dateParts[1] || '';
              const rightStatus =
                role.statusLabel === 'In progress' || role.statusClass === 'i'
                  ? 'Present'
                  : role.statusLabel || 'Completed';
              const isCurrentRole =
                role.statusClass === 'i' ||
                (role.dates || '').toLowerCase().includes('present') ||
                (role.statusLabel || '').toLowerCase().includes('present');
              return (
              <div
                key={role.id}
                data-role-id={role.id}
                className="tl-role"
                style={{
                  position: 'relative',
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'none' : 'translateY(14px)',
                  transitionDelay: `${idx * 90}ms`,
                }}
              >
                <span
                  aria-hidden="true"
                  className={`tl-dot ${isCurrentRole ? 'tl-dot-active' : ''}`}
                  style={{
                    position: 'absolute',
                    left: '-35px',
                    top: '8px',
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: '#E5B84B',
                    border: '2px solid #F9F4EA',
                    ...(isCurrentRole ? {} : { boxShadow: '0 0 0 2px #D4A017' }),
                  }}
                />
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '12px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: "'Instrument Serif',serif",
                        fontSize: '28px',
                        lineHeight: 1.1,
                        color: '#1A0D10',
                      }}
                    >
                      {role.title}
                    </div>
                    <div className="m" style={{ marginTop: '4px' }}>
                      {[role.type, durationPart, role.location].filter(Boolean).join(' · ')}
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                    <span className={`st ${role.statusClass || 'c'}`}>
                      <i />
                      {dateRange || rightStatus}
                    </span>
                  </div>
                </div>

                {role.summary && (
                  <div style={{ marginTop: '10px' }}>
                    <p
                      style={{
                        color: '#4A383C',
                        fontSize: '15px',
                        whiteSpace: 'pre-line',
                        ...(expandedRoles[role.id]
                          ? {}
                          : {
                              display: '-webkit-box',
                              WebkitLineClamp: 1,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden',
                            }),
                      }}
                    >
                      {role.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedRoles((prev) => ({
                          ...prev,
                          [role.id]: !prev[role.id],
                        }))
                      }
                      aria-expanded={Boolean(expandedRoles[role.id])}
                      style={{
                        marginTop: '6px',
                        background: 'none',
                        border: 0,
                        padding: 0,
                        color: '#7A1530',
                        fontFamily: "'IBM Plex Mono',monospace",
                        fontSize: '11px',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      {expandedRoles[role.id] ? 'Less ↑' : 'More ↓'}
                    </button>
                  </div>
                )}

                {role.skills?.length > 0 && (
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '8px',
                      marginTop: '12px',
                    }}
                  >
                    {role.skills.map((skill, idx) => (
                      <span key={idx} className="chip" style={{ fontSize: '13px' }}>
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              );
            })}
          </div>
        </div>

        {/* Reverse-Chronological Education Vertical Timeline */}
        <div
          id="education"
          className="card edu-card"
          style={{
            padding: '32px',
            borderRadius: '12px',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            scrollMarginTop: '104px',
          }}
        >
          <div className="edu-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <div>
              <div className="m" style={{ color: '#7A1530' }}>
                Education Timeline
              </div>
              <h2 style={{ fontSize: '48px', marginTop: '6px' }}>
                Academic <em>Progression</em>
              </h2>
            </div>
            <span className="m">Reverse Chronological · {educationTimeline.length} Stages</span>
          </div>

          <div
            ref={eduTrackRef}
            className="edu-track"
            style={{
              position: 'relative',
              marginLeft: '14px',
              paddingLeft: '28px',
              borderLeft: '2px solid rgba(229, 184, 75, 0.3)',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
            }}
          >
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '-2px',
                top: 0,
                width: '2px',
                height: `${Math.round(eduLineProgress * 100)}%`,
                background: 'linear-gradient(180deg, #E5B84B 0%, #D4A017 100%)',
                boxShadow: '0 0 8px rgba(229, 184, 75, 0.45)',
                transition: 'height 120ms linear',
              }}
            />
            {educationTimeline.map((edu, idx) => {
              const isEduVisible = visibleEdu[edu.id] ?? true;
              const isActiveEdu =
                edu.statusClass === 'i' ||
                (edu.statusLabel || '').toLowerCase().includes('progress');
              return (
              <div
                key={edu.id}
                data-edu-id={edu.id}
                className="tl-role"
                style={{
                  position: 'relative',
                  opacity: isEduVisible ? 1 : 0,
                  transform: isEduVisible ? 'none' : 'translateY(14px)',
                  transitionDelay: `${idx * 90}ms`,
                }}
              >
                <span
                  aria-hidden="true"
                  className={`tl-dot ${isActiveEdu ? 'tl-dot-active' : ''}`}
                  style={{
                    position: 'absolute',
                    left: '-35px',
                    top: '7px',
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: '#E5B84B',
                    border: '2px solid #F9F4EA',
                    ...(isActiveEdu ? {} : { boxShadow: '0 0 0 2px #D4A017' }),
                  }}
                />
                <div
                  className="edu-entry-row"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '12px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', flex: 1, minWidth: 0 }}>
                    {edu.logoUrl && (
                      <img
                        className="edu-logo"
                        src={edu.logoUrl}
                        alt={`${edu.institution} logo`}
                        style={{
                          width: '44px',
                          height: '44px',
                          borderRadius: '10px',
                          objectFit: 'cover',
                          border: '1px solid #DCD1BE',
                          flex: 'none',
                          marginTop: '4px',
                        }}
                      />
                    )}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="m" style={{ color: '#7A1530' }}>
                        {String(educationTimeline.length - idx).padStart(2, '0')} · {edu.stage}
                      </div>
                      <div
                        className="edu-title"
                        style={{
                          fontFamily: "'Instrument Serif',serif",
                          fontSize: '28px',
                          lineHeight: 1.12,
                          color: '#1A0D10',
                          marginTop: '4px',
                        }}
                      >
                        {edu.institution}
                      </div>
                      {edu.summary && (
                        <p className="edu-summary" style={{ color: '#4A383C', fontSize: '15px', marginTop: '8px' }}>
                          {edu.summary}
                        </p>
                      )}
                      <div className="edu-status-inline">
                        <span className={`st ${edu.statusClass || 'c'}`}>
                          <i />
                          {edu.statusLabel || 'Completed'}
                        </span>
                        <span className="m">{edu.dates}</span>
                      </div>
                    </div>
                  </div>
                  <div className="edu-status-col edu-status-col-desktop" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                    <span className={`st ${edu.statusClass || 'c'}`}>
                      <i />
                      {edu.statusLabel || 'Completed'}
                    </span>
                    <span className="m">{edu.dates}</span>
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
