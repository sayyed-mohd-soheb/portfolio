import { tickerItems } from '../data/portfolioData';

export default function Ticker() {
  const repeatedItems = [...tickerItems, ...tickerItems, ...tickerItems, ...tickerItems];

  return (
    <div
      className="hd"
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
          <span key={idx} className={`st ${item.statusClass}`}>
            <i />
            {item.text}
          </span>
        ))}
      </div>
    </div>
  );
}
