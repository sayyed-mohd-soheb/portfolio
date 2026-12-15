export default function Experience({ experience }) {
  return (
    <div id="experience" className="s" style={{ paddingTop: 0 }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '48px',
          borderTop: '1px solid #1A0D10',
          paddingTop: '40px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <div className="m" style={{ color: '#7A1530' }}>
              Experience
            </div>
            <span className={`st ${experience.statusClass}`}>
              <i />
              {experience.statusLabel}
            </span>
          </div>
          <h2 style={{ fontSize: '60px' }}>
            {experience.role}, <em>{experience.company}</em>
          </h2>
          <div className="m">{experience.dates}</div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            color: '#4A383C',
            fontSize: '17px',
            paddingTop: '34px',
          }}
        >
          {experience.highlights.map((item, idx) => (
            <p key={idx}>— {item}</p>
          ))}
          <a href="#experience" className="c" style={{ fontWeight: 600, marginTop: '8px' }}>
            View full experience →
          </a>
        </div>
      </div>
    </div>
  );
}
