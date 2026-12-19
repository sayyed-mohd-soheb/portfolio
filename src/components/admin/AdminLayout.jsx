import { useState } from 'react';
import { Link } from 'react-router-dom';
import BotLogo from '../BotLogo';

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

export const STUDIO_TABS = [
  { id: 'youtube', label: 'YouTube', icon: 'M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33zM9.75 15.02V8.48l5.75 3.27-5.75 3.27z' },
  { id: 'instagram', label: 'Instagram', icon: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zM16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01' },
  { id: 'facebook', label: 'Facebook', icon: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z' },
  { id: 'analytics', label: 'Analytics', icon: 'M18 20V10M12 20V4M6 20v-6' },
];

export default function AdminLayout({
  activeTab,
  onSelectTab,
  sidebarMode = 'portfolio',
  onChangeSidebarMode,
  studioTab = 'youtube',
  onSelectStudioTab,
  storageMode,
  monogram = 'S. M.',
  unreadCount = 0,
  onLogout,
  children,
}) {
  const [moreOpen, setMoreOpen] = useState(false);
  const tabsToRender = sidebarMode === 'studio' ? STUDIO_TABS : ADMIN_TABS;
  const currentTabId = sidebarMode === 'studio' ? studioTab : activeTab;
  const handleTabClick = sidebarMode === 'studio' ? onSelectStudioTab : onSelectTab;

  const primaryMobileIds =
    sidebarMode === 'studio'
      ? ['youtube', 'instagram', 'facebook', 'analytics']
      : ['dashboard', 'experience', 'projects', 'contacted'];
  const primaryMobileTabs = tabsToRender.filter((t) => primaryMobileIds.includes(t.id));
  const overflowTabs = tabsToRender.filter((t) => !primaryMobileIds.includes(t.id));
  const isOverflowActive = overflowTabs.some((t) => t.id === currentTabId);
  return (
    <div className="ad">
      <nav className="sb" aria-label="Admin">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '4px 12px 20px',
          }}
        >
          <BotLogo inline />
          <span
            style={{
              font: "600 11px 'IBM Plex Mono',monospace",
              letterSpacing: '.14em',
              color: '#F4B6A6',
            }}
          >
            {sidebarMode === 'studio' ? 'STUDIO' : 'ADMIN'}
          </span>
        </div>

        {/* Mode Switcher: Portfolio Admin vs Content Studio */}
        <div
          role="group"
          aria-label="Workspace mode"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '4px',
            padding: '4px',
            marginBottom: '14px',
            borderRadius: '10px',
            background: 'rgba(245, 238, 226, 0.08)',
            border: '1px solid rgba(244, 182, 166, 0.18)',
          }}
        >
          <button
            type="button"
            onClick={() => onChangeSidebarMode?.('portfolio')}
            style={{
              padding: '7px 8px',
              borderRadius: '7px',
              fontSize: '12px',
              fontWeight: 600,
              justifyContent: 'center',
              textAlign: 'center',
              background: sidebarMode === 'portfolio' ? '#7A1530' : 'transparent',
              color: sidebarMode === 'portfolio' ? '#FFFFFF' : '#E2C3BC',
              boxShadow: 'none',
            }}
          >
            Portfolio
          </button>
          <button
            type="button"
            onClick={() => onChangeSidebarMode?.('studio')}
            style={{
              padding: '7px 8px',
              borderRadius: '7px',
              fontSize: '12px',
              fontWeight: 600,
              justifyContent: 'center',
              textAlign: 'center',
              background: sidebarMode === 'studio' ? '#7A1530' : 'transparent',
              color: sidebarMode === 'studio' ? '#FFFFFF' : '#E2C3BC',
              boxShadow: 'none',
            }}
          >
            Studio
          </button>
        </div>

        {tabsToRender.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={currentTabId === tab.id ? 'on' : ''}
            onClick={() => handleTabClick?.(tab.id)}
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
            {sidebarMode === 'portfolio' && tab.id === 'contacted' && unreadCount > 0 && (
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
          <div className="ad-mobile-brand">
            <BotLogo inline />
            <span
              style={{
                font: "600 10px 'IBM Plex Mono',monospace",
                letterSpacing: '.14em',
                color: '#7A1530',
              }}
            >
              {sidebarMode === 'studio' ? 'STUDIO' : 'ADMIN'}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span className="mo ad-storage-badge">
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

      {/* Mobile More Sheet */}
      {moreOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="More Admin Navigation"
          onClick={() => setMoreOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 79,
            background: 'rgba(26, 13, 16, 0.45)',
            WebkitBackdropFilter: 'blur(3px)',
            backdropFilter: 'blur(3px)',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            padding: '16px 12px 84px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '390px',
              background: 'linear-gradient(180deg, rgba(104, 22, 42, 0.86) 0%, rgba(58, 10, 22, 0.94) 100%)',
              WebkitBackdropFilter: 'blur(24px) saturate(185%)',
              backdropFilter: 'blur(24px) saturate(185%)',
              color: '#F5EEE2',
              border: '1px solid rgba(244, 182, 166, 0.42)',
              borderRadius: '22px',
              padding: '14px',
              boxShadow:
                'inset 0 1px 0 rgba(255, 255, 255, 0.3), 0 24px 48px rgba(40, 6, 14, 0.52)',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="mo" style={{ color: '#F4B6A6' }}>
                Workspace &amp; More
              </span>
              <button
                type="button"
                aria-label="Close More menu"
                onClick={() => setMoreOpen(false)}
                style={{
                  background: 'transparent',
                  border: 0,
                  color: '#E2C3BC',
                  fontSize: '18px',
                  cursor: 'pointer',
                }}
              >
                ×
              </button>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '6px',
                padding: '4px',
                borderRadius: '10px',
                background: 'rgba(245, 238, 226, 0.08)',
                border: '1px solid rgba(244, 182, 166, 0.18)',
              }}
            >
              <button
                type="button"
                onClick={() => {
                  onChangeSidebarMode?.('portfolio');
                  setMoreOpen(false);
                }}
                style={{
                  padding: '8px',
                  borderRadius: '7px',
                  border: 0,
                  fontSize: '12px',
                  fontWeight: 600,
                  background: sidebarMode === 'portfolio' ? '#7A1530' : 'transparent',
                  color: sidebarMode === 'portfolio' ? '#FFFFFF' : '#E2C3BC',
                  cursor: 'pointer',
                }}
              >
                Portfolio Admin
              </button>
              <button
                type="button"
                onClick={() => {
                  onChangeSidebarMode?.('studio');
                  setMoreOpen(false);
                }}
                style={{
                  padding: '8px',
                  borderRadius: '7px',
                  border: 0,
                  fontSize: '12px',
                  fontWeight: 600,
                  background: sidebarMode === 'studio' ? '#7A1530' : 'transparent',
                  color: sidebarMode === 'studio' ? '#FFFFFF' : '#E2C3BC',
                  cursor: 'pointer',
                }}
              >
                Content Studio
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '8px' }}>
              {(overflowTabs.length > 0 ? overflowTabs : tabsToRender).map((tab) => {
                const isActive = currentTabId === tab.id;
                const shortLabel =
                  tab.label === 'Certifications'
                    ? 'Certs'
                    : tab.label === 'Pages & SEO'
                      ? 'SEO'
                      : tab.label;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      handleTabClick?.(tab.id);
                      setMoreOpen(false);
                    }}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '5px',
                      padding: '8px 4px',
                      borderRadius: '14px',
                      border: isActive
                        ? '1px solid rgba(244, 182, 166, 0.56)'
                        : '1px solid rgba(244, 182, 166, 0.16)',
                      background: isActive
                        ? 'linear-gradient(180deg, rgba(244, 182, 166, 0.34) 0%, rgba(154, 30, 62, 0.72) 100%)'
                        : 'rgba(245, 238, 226, 0.08)',
                      color: isActive ? '#FFFFFF' : '#F5EEE2',
                      fontSize: '10.5px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      textAlign: 'center',
                      boxShadow: isActive ? 'inset 0 1px 0 rgba(255,255,255,0.34)' : 'none',
                    }}
                  >
                    <span
                      style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '10px',
                        background: isActive ? 'rgba(244, 182, 166, 0.24)' : 'rgba(245, 238, 226, 0.1)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d={tab.icon} />
                      </svg>
                    </span>
                    <span style={{ lineHeight: 1.1 }}>{shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Floating Glass Tab Bar */}
      <nav className="ad-mobile-dock" aria-label="Admin Mobile Navigation">
        {primaryMobileTabs.map((tab) => {
          const isActive = currentTabId === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              className={`ad-dock-btn ${isActive ? 'on' : ''}`}
              onClick={() => {
                handleTabClick?.(tab.id);
                setMoreOpen(false);
              }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={tab.icon} />
              </svg>
              <span>
                {tab.label === 'Dashboard'
                  ? 'Home'
                  : tab.label === 'Experience'
                    ? 'Exp'
                    : tab.label}
              </span>
              {sidebarMode === 'portfolio' && tab.id === 'contacted' && unreadCount > 0 && (
                <span
                  aria-label={`${unreadCount} unread messages`}
                  style={{
                    position: 'absolute',
                    top: '2px',
                    right: '8px',
                    minWidth: '15px',
                    height: '15px',
                    padding: '0 4px',
                    borderRadius: '999px',
                    background: '#F4B6A6',
                    color: '#1A0D10',
                    fontSize: '9px',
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
          );
        })}
        <button
          type="button"
          className={`ad-dock-btn ${moreOpen || isOverflowActive ? 'on' : ''}`}
          onClick={() => setMoreOpen((prev) => !prev)}
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="5" cy="12" r="1.5" />
            <circle cx="12" cy="12" r="1.5" />
            <circle cx="19" cy="12" r="1.5" />
          </svg>
          <span>More</span>
        </button>
      </nav>
    </div>
  );
}
