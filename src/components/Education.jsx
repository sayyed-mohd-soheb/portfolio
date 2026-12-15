export default function Education() {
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
          <span className="st i">
            <i />
            In progress
          </span>
          <h3 style={{ fontSize: '44px' }}>Master&apos;s in Data Science</h3>
          <p style={{ color: '#4A383C' }}>Symbiosis · [dates]</p>
          <span className="st c" style={{ marginTop: '12px' }}>
            <i />
            Completed
          </span>
          <h3 style={{ fontSize: '44px' }}>B.E. Electronics &amp; Telecommunication</h3>
          <p style={{ color: '#4A383C' }}>[University] · [dates]</p>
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
          <h3 style={{ fontSize: '44px' }}>[Career goal]</h3>
          <p style={{ color: '#4A383C' }}>
            Goals, not achievements. The directions I&apos;m working toward.
          </p>
        </div>
      </div>
    </div>
  );
}
