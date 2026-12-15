export default function Contact() {
  return (
    <div
      id="contact"
      className="hd ct"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: '#4A0E1C',
        color: '#F5EEE2',
        padding: '150px 72px',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(50% 80% at 50% 120%,rgba(244,182,166,.32),transparent 70%)',
        }}
      />
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '28px',
        }}
      >
        <div className="m" style={{ color: '#F4B6A6' }}>
          Final scene
        </div>
        <h2 style={{ fontSize: '132px', lineHeight: 0.92, maxWidth: '1000px' }}>
          The next scene starts with a{' '}
          <em className="x3" style={{ color: '#F4B6A6' }}>
            conversation.
          </em>
        </h2>
        <p style={{ color: '#E2C3BC', maxWidth: '520px' }}>
          Email, LinkedIn and GitHub. I&apos;ll reply as soon as I can.
        </p>
        <div style={{ display: 'flex', gap: '14px' }}>
          <a href="#contact" className="btn b1">
            Email me
          </a>
          <a href="#contact" className="btn b2">
            LinkedIn
          </a>
          <a href="#contact" className="btn b2">
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
