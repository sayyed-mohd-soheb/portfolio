import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/admin.css';
import AdminLayout from '../components/admin/AdminLayout';
import { ConfirmProvider } from '../components/admin/ConfirmContext';
import DashboardTab from '../components/admin/DashboardTab';
import ProjectsTab from '../components/admin/ProjectsTab';
import ResumeTab from '../components/admin/ResumeTab';
import ExperienceTab from '../components/admin/ExperienceTab';
import EducationTab from '../components/admin/EducationTab';
import SkillsTab from '../components/admin/SkillsTab';
import CertificationsTab from '../components/admin/CertificationsTab';
import MediaTab from '../components/admin/MediaTab';
import PagesSeoTab from '../components/admin/PagesSeoTab';
import ContactedTab from '../components/admin/ContactedTab';
import SettingsTab from '../components/admin/SettingsTab';
import StudioUpcomingTab from '../components/admin/StudioUpcomingTab';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarMode, setSidebarMode] = useState('portfolio');
  const [studioTab, setStudioTab] = useState('youtube');
  const [portfolio, setPortfolio] = useState(null);
  const [storageMode, setStorageMode] = useState('json');
  const [unreadCount, setUnreadCount] = useState(0);
  const [toast, setToast] = useState('');

  const [authStatus, setAuthStatus] = useState('checking'); // 'checking' | 'unauthenticated' | 'authenticated'
  const [secretCode, setSecretCode] = useState('');
  const [authError, setAuthError] = useState('');
  const [submittingAuth, setSubmittingAuth] = useState(false);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const refreshUnreadCount = () => {
    fetch('/api/admin/contacted', { credentials: 'include' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.messages)) {
          setUnreadCount(data.messages.filter((m) => !m.read).length);
        }
      })
      .catch(() => {});
  };

  const loadAdminData = () => {
    Promise.all([
      fetch('/api/portfolio', { credentials: 'include' }).then((r) => r.json()),
      fetch('/api/health').then((r) => r.json()).catch(() => ({ storage: 'json' })),
    ])
      .then(([data, health]) => {
        setPortfolio(data);
        setStorageMode(health.storage || 'json');
      })
      .catch(() => {
        showToast('Could not connect to backend server on port 5000');
      });
    refreshUnreadCount();
  };

  useEffect(() => {
    if (authStatus !== 'authenticated') return undefined;
    const timer = setInterval(refreshUnreadCount, 30000);
    return () => clearInterval(timer);
  }, [authStatus]);

  useEffect(() => {
    fetch('/api/admin/session', { credentials: 'include' })
      .then((res) => {
        if (res.ok) {
          setAuthStatus('authenticated');
          loadAdminData();
        } else {
          setAuthStatus('unauthenticated');
        }
      })
      .catch(() => {
        setAuthStatus('unauthenticated');
      });
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setSubmittingAuth(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ code: secretCode }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setAuthError(data.error || 'Authentication failed');
        return;
      }
      setSecretCode('');
      setAuthStatus('authenticated');
      loadAdminData();
    } catch {
      setAuthError('Unable to reach server. Make sure backend is running.');
    } finally {
      setSubmittingAuth(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', {
      method: 'POST',
      credentials: 'include',
    }).catch(() => {});
    setPortfolio(null);
    setAuthStatus('unauthenticated');
  };

  const persistPortfolio = async (nextData, action, target) => {
    const withActivity = action
      ? {
          ...nextData,
          activity: [
            {
              id: `act-${Date.now()}`,
              action,
              target,
              time: new Date().toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              }),
            },
            ...(nextData.activity || []),
          ].slice(0, 12),
        }
      : nextData;

    setPortfolio(withActivity);
    try {
      const res = await fetch('/api/portfolio', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(withActivity),
      });
      if (res.status === 401) {
        setAuthStatus('unauthenticated');
        showToast('Session expired. Please sign in again.');
        return;
      }
      if (!res.ok) throw new Error('Save failed');
      const saved = await res.json();
      setPortfolio(saved);
      showToast(`Saved: ${target || 'Portfolio updated'}`);
    } catch {
      showToast('Error saving to backend');
    }
  };

  const handleUploadFile = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch('/api/upload', {
      method: 'POST',
      credentials: 'include',
      body: formData,
    });
    if (res.status === 401) {
      setAuthStatus('unauthenticated');
      showToast('Session expired. Please sign in again.');
      return null;
    }
    if (!res.ok) {
      showToast('Upload failed');
      return null;
    }
    return res.json();
  };

  const handleResetAll = async () => {
    const res = await fetch('/api/portfolio/reset', {
      method: 'POST',
      credentials: 'include',
    });
    if (res.status === 401) {
      setAuthStatus('unauthenticated');
      return;
    }
    if (res.ok) {
      const data = await res.json();
      setPortfolio(data);
      showToast('Reset to sample data');
    }
  };

  if (authStatus === 'checking') {
    return (
      <div className="ad" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <p className="mo">Verifying admin session...</p>
      </div>
    );
  }

  if (authStatus === 'unauthenticated') {
    return (
      <div
        className="ad"
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          background: '#4A0E1C',
          padding: '24px',
        }}
      >
        <form
          onSubmit={handleLogin}
          className="cd"
          style={{
            width: '100%',
            maxWidth: '400px',
            padding: '32px',
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
            boxShadow: '0 30px 60px rgba(0, 0, 0, 0.45)',
          }}
        >
          <div>
            <div className="mo" style={{ color: '#7A1530' }}>
              Protected Workspace
            </div>
            <h1 style={{ fontSize: '36px', marginTop: '6px' }}>Admin Access</h1>
          </div>

          {authError && (
            <div
              role="alert"
              style={{
                padding: '10px 12px',
                borderRadius: '8px',
                background: '#FDECEC',
                color: '#B3261E',
                fontSize: '13px',
                fontWeight: 600,
              }}
            >
              {authError}
            </div>
          )}

          <div>
            <label htmlFor="admin-secret-code" className="lb" style={{ display: 'block' }}>
              Put secret code
            </label>
            <input
              id="admin-secret-code"
              type="password"
              autoComplete="off"
              required
              placeholder="••••"
              className="in"
              value={secretCode}
              onChange={(e) => setSecretCode(e.target.value)}
            />
          </div>

          <button type="submit" className="bt bp" disabled={submittingAuth}>
            {submittingAuth ? 'Verifying...' : 'Unlock Admin Panel'}
          </button>

          <Link
            to="/"
            style={{
              textAlign: 'center',
              fontSize: '13px',
              color: '#6A565A',
              fontWeight: 600,
            }}
          >
            ← Back to Portfolio
          </Link>
        </form>
      </div>
    );
  }

  if (!portfolio) {
    return (
      <div className="ad" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <p className="mo">Loading admin workspace...</p>
      </div>
    );
  }

  return (
    <ConfirmProvider>
      <AdminLayout
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        sidebarMode={sidebarMode}
        onChangeSidebarMode={setSidebarMode}
        studioTab={studioTab}
        onSelectStudioTab={setStudioTab}
        storageMode={storageMode}
        monogram={portfolio.settings?.monogram || 'S. M.'}
        unreadCount={unreadCount}
        onLogout={handleLogout}
      >
        {sidebarMode === 'studio' ? (
          <StudioUpcomingTab
            tabId={studioTab}
            onBackToPortfolio={() => setSidebarMode('portfolio')}
          />
        ) : (
          <>
        {activeTab === 'dashboard' && (
          <DashboardTab portfolio={portfolio} onNavigate={setActiveTab} />
        )}
        {activeTab === 'experience' && (
          <ExperienceTab
            experience={portfolio.experience}
            onSaveExperience={(experience, action, target) =>
              persistPortfolio({ ...portfolio, experience }, action, target)
            }
          />
        )}
        {activeTab === 'projects' && (
          <ProjectsTab
            projects={portfolio.projects}
            onSaveProjects={(projects, action, target) =>
              persistPortfolio({ ...portfolio, projects }, action, target)
            }
            onUploadFile={handleUploadFile}
          />
        )}
        {activeTab === 'education' && (
          <EducationTab
            education={portfolio.education}
            onSaveEducation={(education, action, target) =>
              persistPortfolio({ ...portfolio, education }, action, target)
            }
            onUploadFile={handleUploadFile}
          />
        )}
        {activeTab === 'skills' && (
          <SkillsTab
            skills={portfolio.skills}
            onSaveSkills={(skills, action, target) =>
              persistPortfolio({ ...portfolio, skills }, action, target)
            }
          />
        )}
        {activeTab === 'certifications' && (
          <CertificationsTab
            certifications={portfolio.certifications || []}
            onSaveCertifications={(certifications, action, target) =>
              persistPortfolio({ ...portfolio, certifications }, action, target)
            }
            onUploadFile={handleUploadFile}
          />
        )}
        {activeTab === 'resume' && (
          <ResumeTab
            resume={portfolio.resume}
            onSaveResume={(resume, action, target) =>
              persistPortfolio({ ...portfolio, resume }, action, target)
            }
            onUploadFile={handleUploadFile}
          />
        )}
        {activeTab === 'media' && (
          <MediaTab
            media={portfolio.media || []}
            settings={portfolio.settings}
            onSaveMediaAndSettings={(media, settings, action, target) =>
              persistPortfolio({ ...portfolio, media, settings }, action, target)
            }
            onUploadFile={handleUploadFile}
          />
        )}
        {activeTab === 'seo' && (
          <PagesSeoTab
            seo={portfolio.seo}
            onSaveSeo={(seo, action, target) =>
              persistPortfolio({ ...portfolio, seo }, action, target)
            }
          />
        )}
        {activeTab === 'contacted' && (
          <ContactedTab
            onUnauthorized={() => setAuthStatus('unauthenticated')}
            onUnreadCountChange={setUnreadCount}
          />
        )}
        {activeTab === 'settings' && (
          <SettingsTab
            settings={portfolio.settings}
            portfolio={portfolio}
            storageMode={storageMode}
            onSaveSettings={(settings, action, target) =>
              persistPortfolio({ ...portfolio, settings }, action, target)
            }
            onRestorePortfolio={(restored) =>
              persistPortfolio(restored, 'Restored', 'Full JSON backup')
            }
            onResetAll={handleResetAll}
          />
        )}
          </>
        )}
      </AdminLayout>

      {toast && <div className="ad-toast">{toast}</div>}
    </ConfirmProvider>
  );
}
