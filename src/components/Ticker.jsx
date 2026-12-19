export default function Ticker({ items = [] }) {
  const repeatedItems = [...items, ...items, ...items, ...items];

  return (
    <div
      className="ticker-bar"
      style={{
        background: '#1A0D10',
        color: '#F5EEE2',
        padding: '22px 0',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
      }}
    >
      <div
        className="mq"
        style={{ display: 'inline-flex', gap: '56px', paddingLeft: '56px' }}
      >
        {repeatedItems.map((item, idx) => (
          <span
            key={`${item.id}-${idx}`}
            className={`st ${item.statusClass}`}
            style={{
              fontFamily: 'Manrope, sans-serif',
              fontSize: '14px',
              fontWeight: 500,
              letterSpacing: '0.02em',
              textTransform: 'none',
              color: '#F7F1E5',
              ...(item.statusClass === 'i'
                ? {
                    color: '#E5B84B',
                    textShadow: '0 0 12px rgba(229, 184, 75, 0.35)',
                    fontWeight: 600,
                  }
                : {}),
            }}
          >
            <i
              style={
                item.statusClass === 'i'
                  ? { borderColor: '#E5B84B' }
                  : undefined
              }
            />
            {item.text}
          </span>
        ))}
      </div>
    </div>
  );
}
