import { skillColumns } from '../data/portfolioData';

export default function Skills() {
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
        <div className="m">Cast &amp; crew</div>
        <h2>
          What I <em>work with</em>
        </h2>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4,1fr)',
          borderTop: '1px solid #1A0D10',
          borderBottom: '1px solid #BBAE97',
        }}
      >
        {skillColumns.map((col, idx) => (
          <div
            key={col.heading}
            style={{
              padding: '32px 24px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              ...(idx > 0 ? { borderLeft: '1px solid #BBAE97' } : {}),
            }}
          >
            <div className="m" style={{ color: '#7A1530' }}>
              {col.heading}
            </div>
            {col.items.map((item, itemIdx) => (
              <div
                key={itemIdx}
                style={{
                  fontFamily: "'Instrument Serif',serif",
                  fontSize: '30px',
                  ...(item.learning
                    ? { fontStyle: 'italic', color: '#6A565A' }
                    : {}),
                }}
              >
                {item.name}
                <div className="m">{item.level}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
