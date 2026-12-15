export default function Education({ education }) {
  return (
    <div id="education" className="s" style={{ paddingTop: 0 }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '28px',
        }}
      >
        <div
          className="card"
          style={{
            padding: '40px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          <div className="m" style={{ color: '#7A1530' }}>
            Education
          </div>
          {education.entries.map((entry, idx) => (
            <div key={entry.id} style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: idx > 0 ? '12px' : 0 }}>
              <span className={`st ${entry.statusClass}`}>
                <i />
                {entry.statusLabel}
              </span>
              <h3 style={{ fontSize: '44px' }}>{entry.degree}</h3>
              <p style={{ color: '#4A383C' }}>
                {entry.institution} · {entry.dates}
              </p>
            </div>
          ))}
        </div>

        <div
          style={{
            border: '1px dashed #6A565A',
            borderRadius: '4px',
            padding: '40px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          <div className="m">Where I&apos;m headed</div>
          <span className="st p">
            <i />
            Planned
          </span>
          <h3 style={{ fontSize: '44px' }}>{education.goalTitle}</h3>
          <p style={{ color: '#4A383C' }}>{education.goalDescription}</p>
        </div>
      </div>
    </div>
  );
}
