export default function Experience({ experience, educationEntries }) {
  const organization = experience.organization || experience.company || 'Za Charity Feed Foundation';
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

  const educationTimeline =
    educationEntries && educationEntries.length > 2
      ? educationEntries.map((e) => ({
          id: e.id,
          stage: e.degree,
          institution: e.institution,
          dates: e.dates,
          statusClass: e.statusClass || 'c',
          statusLabel: e.statusLabel || 'Completed',
          summary: '',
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
    <div id="experience" className="s" style={{ paddingTop: 0 }}>
      <div
        style={{
          borderTop: '1px solid #1A0D10',
          paddingTop: '48px',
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
                {organization
                  .split(' ')
                  .slice(0, 2)
                  .map((w) => w[0])
                  .join('')}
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
            style={{
              position: 'relative',
              marginLeft: '24px',
              paddingLeft: '28px',
              borderLeft: '2px solid #DCD1BE',
              display: 'flex',
              flexDirection: 'column',
              gap: '28px',
            }}
          >
            {roles.map((role) => (
              <div key={role.id} style={{ position: 'relative' }}>
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '-35px',
                    top: '8px',
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: '#7A1530',
                    border: '2px solid #F9F4EA',
                    boxShadow: '0 0 0 2px #7A1530',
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
                      {role.type} · {role.dates}
                      {role.location ? ` · ${role.location}` : ''}
                    </div>
                  </div>
                  <span className={`st ${role.statusClass || 'c'}`}>
                    <i />
                    {role.statusLabel || 'Completed'}
                  </span>
                </div>

                {role.summary && (
                  <p style={{ color: '#4A383C', fontSize: '15px', marginTop: '10px' }}>
                    {role.summary}
                  </p>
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
            ))}
          </div>
        </div>

        {/* Chronological Education Vertical Timeline */}
        <div
          id="education"
          className="card"
          style={{
            padding: '32px',
            borderRadius: '12px',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div className="m" style={{ color: '#7A1530' }}>
                Education Timeline
              </div>
              <h3 style={{ fontSize: '32px', marginTop: '6px' }}>
                Academic Progression
              </h3>
            </div>
            <span className="m">Chronological · 4 Stages</span>
          </div>

          <div
            style={{
              position: 'relative',
              marginLeft: '14px',
              paddingLeft: '28px',
              borderLeft: '2px solid #DCD1BE',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
            }}
          >
            {educationTimeline.map((edu, idx) => (
              <div key={edu.id} style={{ position: 'relative' }}>
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '-35px',
                    top: '7px',
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: edu.statusClass === 'i' ? '#2F5D8A' : '#7A1530',
                    border: '2px solid #F9F4EA',
                    boxShadow: `0 0 0 2px ${
                      edu.statusClass === 'i' ? '#2F5D8A' : '#7A1530'
                    }`,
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
                    <div className="m" style={{ color: '#7A1530' }}>
                      0{idx + 1} · {edu.stage}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Instrument Serif',serif",
                        fontSize: '26px',
                        lineHeight: 1.15,
                        color: '#1A0D10',
                        marginTop: '4px',
                      }}
                    >
                      {edu.institution}
                    </div>
                    <div className="m" style={{ marginTop: '4px' }}>
                      {edu.dates}
                    </div>
                  </div>
                  <span className={`st ${edu.statusClass || 'c'}`}>
                    <i />
                    {edu.statusLabel || 'Completed'}
                  </span>
                </div>
                {edu.summary && (
                  <p style={{ color: '#4A383C', fontSize: '14px', marginTop: '8px' }}>
                    {edu.summary}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
