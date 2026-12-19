const STUDIO_META = {
  youtube: {
    label: 'YouTube',
    subtitle: 'Plan video scripts, upload schedules, thumbnails, and channel growth.',
  },
  instagram: {
    label: 'Instagram',
    subtitle: 'Manage Reels, carousel drafts, captions, and posting calendar.',
  },
  facebook: {
    label: 'Facebook',
    subtitle: 'Coordinate community posts, page updates, and cross-posted clips.',
  },
  analytics: {
    label: 'Analytics',
    subtitle: 'Unified reach, engagement, and audience insights across your channels.',
  },
};

export default function StudioUpcomingTab({ tabId, onBackToPortfolio }) {
  const meta = STUDIO_META[tabId] || STUDIO_META.youtube;

  return (
    <>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '24px',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <span className="mo" style={{ color: '#7A1530' }}>
            Content Studio
          </span>
          <h1 style={{ marginTop: '4px' }}>{meta.label}</h1>
          <p style={{ color: '#4A383C', marginTop: '8px' }}>{meta.subtitle}</p>
        </div>
        {onBackToPortfolio && (
          <button type="button" className="bt" onClick={onBackToPortfolio}>
            ← Back to Portfolio Admin
          </button>
        )}
      </div>

      <div
        className="cd"
        style={{
          padding: '56px 28px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          gap: '14px',
          background: '#FBF8F2',
        }}
      >
        <div
          style={{
            background: '#1A0D10',
            color: '#F5EEE2',
            border: '1px solid rgba(244, 182, 166, 0.42)',
            borderRadius: '14px',
            padding: '28px 40px',
            maxWidth: '460px',
            boxShadow: '0 20px 40px rgba(26, 13, 16, 0.16)',
          }}
        >
          <span className="mo" style={{ color: '#F4B6A6' }}>
            Content Studio · {meta.label}
          </span>
          <div
            style={{
              fontFamily: "'Instrument Serif',serif",
              fontSize: '42px',
              lineHeight: 1.08,
              marginTop: '8px',
            }}
          >
            Upcoming
          </div>
          <p style={{ color: '#E2C3BC', fontSize: '14px', lineHeight: 1.6, marginTop: '8px', marginBottom: 0 }}>
            {meta.label} tools and workflows are planned for Content Studio and will be available here soon.
          </p>
        </div>
      </div>
    </>
  );
}
