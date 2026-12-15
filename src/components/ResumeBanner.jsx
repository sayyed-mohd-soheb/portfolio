export default function ResumeBanner() {
  return (
    <div
      id="resume"
      className="hd rb"
      style={{
        background: '#1A0D10',
        color: '#F5EEE2',
        padding: '72px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '32px',
      }}
    >
      <div>
        <h2 style={{ fontSize: '64px' }}>
          The full picture, <em style={{ color: '#F4B6A6' }}>one page</em>
        </h2>
        <p style={{ color: '#E2C3BC', marginTop: '12px' }}>Last updated: [date]</p>
      </div>
      <div style={{ display: 'flex', gap: '14px' }}>
        <a href="#resume" className="btn b1">
          View Resume
        </a>
        <a href="#resume" className="btn b2">
          Download PDF
        </a>
      </div>
    </div>
  );
}
