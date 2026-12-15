export default function Footer() {
  return (
    <footer
      className="ft"
      style={{
        padding: '56px 72px',
        display: 'grid',
        gridTemplateColumns: 'repeat(3,1fr)',
        gap: '28px',
        color: '#4A383C',
        fontSize: '15px',
      }}
    >
      <div>
        <div
          style={{
            fontFamily: "'Instrument Serif',serif",
            fontStyle: 'italic',
            fontSize: '30px',
            color: '#1A0D10',
          }}
        >
          S. M.
        </div>
        <p>Electronics Engineer transitioning into Data Science.</p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <a href="#journey">About</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
        <a href="#resume">Resume</a>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <a href="#contact">Email</a>
        <a href="#contact">LinkedIn</a>
        <a href="#contact">GitHub</a>
        <p style={{ marginTop: '12px', fontSize: '13px' }}>© [Year] [Your name]</p>
      </div>
    </footer>
  );
}
