const ICON_PATHS = {
  code: 'M8 9l-4 3 4 3M16 9l4 3-4 3M13 6l-2 12',
  chart: 'M4 19h16M7 15v-4M12 15V7M17 15v-6',
  shield: 'M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3zM9 12l2 2 4-4',
  cpu: 'M9 9h6v6H9zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3',
};

export default function Skills({ skills = [] }) {
  return (
    <div className="s" style={{ paddingTop: 0 }}>
      <div
        style={{
          textAlign: 'center',
          marginBottom: '56px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          alignItems: 'center',
        }}
      >
        <div className="m">Cast &amp; crew · My Skills</div>
        <h2>
          What I <em>work with</em>
        </h2>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '24px',
        }}
      >
        {skills.map((col, idx) => {
          const iconKey = col.icon || Object.keys(ICON_PATHS)[idx % 4];
          const pathD = ICON_PATHS[iconKey] || ICON_PATHS.code;

          return (
            <div
              key={col.id || col.heading}
              className="card"
              style={{
                padding: '28px',
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
                borderRadius: '12px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '10px',
                    background: '#4A0E1C',
                    color: '#F4B6A6',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flex: 'none',
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d={pathD} />
                  </svg>
                </div>
                <div>
                  <h3 style={{ fontSize: '30px', color: '#1A0D10' }}>{col.heading}</h3>
                  {col.tagline && (
                    <p style={{ color: '#6A565A', fontSize: '13px', marginTop: '4px' }}>
                      {col.tagline}
                    </p>
                  )}
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  borderTop: '1px solid #E4DAC9',
                  paddingTop: '16px',
                }}
              >
                {col.items.map((item, itemIdx) => (
                  <div
                    key={item.id || itemIdx}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      background: '#EFE8DC',
                    }}
                  >
                    <span
                      style={{
                        fontWeight: 600,
                        fontSize: '15px',
                        color: item.learning ? '#6A565A' : '#1A0D10',
                        fontStyle: item.learning ? 'italic' : 'normal',
                      }}
                    >
                      {item.name}
                    </span>
                    <span
                      className="m"
                      style={{
                        color: item.learning ? '#2F5D8A' : '#7A1530',
                        fontSize: '11px',
                      }}
                    >
                      {item.learning ? 'Learning' : item.level}
                    </span>
                  </div>
                ))}
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px',
                  marginTop: 'auto',
                  paddingTop: '6px',
                }}
              >
                {col.items.map((item, itemIdx) => (
                  <span key={`chip-${item.id || itemIdx}`} className="chip" style={{ fontSize: '12px' }}>
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
