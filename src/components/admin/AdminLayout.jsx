import { Link } from 'react-router-dom';

export const ADMIN_TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z' },
  { id: 'experience', label: 'Experience', icon: 'M4 8h16v11H4zM9 8V5h6v3' },
  { id: 'projects', label: 'Projects', icon: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z' },
  { id: 'education', label: 'Education', icon: 'M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5' },
  { id: 'skills', label: 'Skills', icon: 'M12 3v6M12 15v6M3 12h6M15 12h6' },
  { id: 'certifications', label: 'Certifications', icon: 'M12 14a6 6 0 100-12 6 6 0 000 12zM15.48 12.89L17 22l-5-3-5 3 1.52-9.11' },
  { id: 'resume', label: 'Resume', icon: 'M7 3h7l5 5v13H7zM14 3v5h5' },
  { id: 'media', label: 'Media', icon: 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6' },
  { id: 'seo', label: 'Pages & SEO', icon: 'M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18M12 3a9 9 0 100 18 9 9 0 000-18z' },
  { id: 'contacted', label: 'Contacted', icon: 'M4 6h16v12H4zM4 7l8 6 8-6' },
  { id: 'settings', label: 'Settings', icon: 'M12 9a3 3 0 100 6 3 3 0 000-6zM12 2v3M12 19v3M2 12h3M19 12h3' },
];

export default function AdminLayout({
  activeTab,
  onSelectTab,
  storageMode,
  monogram = 'S. M.',
  unreadCount = 0,
  onLogout,
  children,
}) {
  return (
    <div className="ad">
      <nav className="sb" aria-label="Admin">
        <div
          style={{
            fontFamily: "'Instrument Serif',serif",
            fontStyle: 'italic',
            fontSize: '28px',
            color: '#F5EEE2',
            padding: '4px 12px 20px',
          }}
        >
          {monogram}{' '}
          <span
            style={{
              font: "500 11px 'IBM Plex Mono',monospace",
              letterSpacing: '.1em',
              color: '#F4B6A6',
            }}
          >
            ADMIN
          </span>
        </div>

        {ADMIN_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={activeTab === tab.id ? 'on' : ''}
            onClick={() => onSelectTab(tab.id)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d={tab.icon} />
            </svg>
            <span style={{ flex: 1 }}>{tab.label}</span>
            {tab.id === 'contacted' && unreadCount > 0 && (
              <span
                aria-label={`${unreadCount} unread messages`}
                style={{
                  marginLeft: 'auto',
                  minWidth: '20px',
                  height: '20px',
                  padding: '0 6px',
                  borderRadius: '999px',
                  background: '#F4B6A6',
                  color: '#1A0D10',
                  fontSize: '11px',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  lineHeight: 1,
                }}
              >
                {unreadCount}
              </span>
            )}
          </button>
        ))}
      </nav>

      <div className="mn">
        <div className="top" style={{ justifyContent: 'flex-end' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <span className="mo">
              {storageMode === 'mongodb' ? 'MongoDB connected' : 'Local JSON DB'}
            </span>
            <Link to="/" className="bt">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z" />
              </svg>
              View site
            </Link>
            {onLogout && (
              <button type="button" className="bt bd" onClick={onLogout}>
                Logout
              </button>
            )}
            <span
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: '#7A1530',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
              }}
            >
              {monogram.charAt(0).toUpperCase()}
            </span>
          </div>
        </div>

        <div className="pg">{children}</div>
      </div>
    </div>
  );
}
