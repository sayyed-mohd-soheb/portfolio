export default function ResumeBanner({ resume }) {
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
        <p style={{ color: '#E2C3BC', marginTop: '12px' }}>
          Last updated: {resume.lastUpdated}
        </p>
      </div>
      <div style={{ display: 'flex', gap: '14px' }}>
        <a
          href={resume.activeUrl || '#resume'}
          target={resume.activeUrl ? '_blank' : undefined}
          rel={resume.activeUrl ? 'noreferrer' : undefined}
          className="btn b1"
        >
          View Resume
        </a>
        <a
          href={resume.activeUrl || '#resume'}
          download={resume.activeUrl ? resume.activeFilename : undefined}
          className="btn b2"
        >
          Download PDF
        </a>
      </div>
    </div>
  );
}
