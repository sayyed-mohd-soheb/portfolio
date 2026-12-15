import { Link } from 'react-router-dom';

export const ADMIN_TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z' },
  { id: 'timeline', label: 'Timeline', icon: 'M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z' },
  { id: 'experience', label: 'Experience', icon: 'M4 8h16v11H4zM9 8V5h6v3' },
  { id: 'projects', label: 'Projects', icon: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z' },
  { id: 'education', label: 'Education', icon: 'M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5' },
  { id: 'skills', label: 'Skills', icon: 'M12 3v6M12 15v6M3 12h6M15 12h6' },
  { id: 'resume', label: 'Resume', icon: 'M7 3h7l5 5v13H7zM14 3v5h5' },
  { id: 'media', label: 'Media', icon: 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6' },
  { id: 'seo', label: 'Pages & SEO', icon: 'M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18M12 3a9 9 0 100 18 9 9 0 000-18z' },
  { id: 'settings', label: 'Settings', icon: 'M12 9a3 3 0 100 6 3 3 0 000-6zM12 2v3M12 19v3M2 12h3M19 12h3' },
];

export default function AdminLayout({
  activeTab,
  onSelectTab,
  searchQuery,
  onSearchChange,
  storageMode,
  monogram = 'S. M.',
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
            {tab.label}
          </button>
        ))}
      </nav>

      <div className="mn">
        <div className="top">
          <div className="in" style={{ width: '340px', color: '#6A565A' }}>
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
              <path d="M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4" />
            </svg>
            <input
              type="search"
              placeholder="Search content"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>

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
