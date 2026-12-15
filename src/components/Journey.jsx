const numberStyle = {
  fontFamily: "'Instrument Serif',serif",
  fontStyle: 'italic',
  fontSize: '72px',
  lineHeight: 1,
  color: '#7A1530',
  textShadow:
    '1px 1px 0 #BBAE97,2px 2px 0 #BBAE97,3px 3px 0 #BBAE97,4px 4px 0 #BBAE97,5px 5px 0 #BBAE97',
};

export default function Journey({ timeline = [] }) {
  const publishedChapters = timeline.filter((c) => c.published !== false);

  return (
    <div id="journey" className="s">
      <div className="sh">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="m">The story so far</div>
          <h2>
            Four chapters, <em>one signal</em>
          </h2>
        </div>
        <a href="#journey" className="c" style={{ fontWeight: 600 }}>
          See full journey →
        </a>
      </div>

      <div style={{ borderTop: '1px solid #1A0D10' }}>
        {publishedChapters.map((chapter) => (
          <div
            key={chapter.id}
            style={{
              display: 'grid',
              gridTemplateColumns: '120px 1fr 300px',
              alignItems: 'center',
              gap: '24px',
              padding: '30px 0',
              borderBottom: chapter.planned
                ? '1px dashed #BBAE97'
                : '1px solid #BBAE97',
              ...(chapter.planned ? { color: '#6A565A' } : {}),
            }}
          >
            <div style={numberStyle}>{chapter.number}</div>
            <div>
              <div
                style={{
                  fontFamily: "'Instrument Serif',serif",
                  fontSize: '46px',
                  lineHeight: 1.05,
                }}
              >
                {chapter.title}
              </div>
              <div className="m" style={{ marginTop: '8px' }}>
                {chapter.subtitle}
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                alignItems: 'flex-start',
              }}
            >
              <span className={`st ${chapter.statusClass}`}>
                <i />
                {chapter.statusLabel}
              </span>
              <span className="m">{chapter.dates}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
