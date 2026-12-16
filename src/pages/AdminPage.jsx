import { useEffect, useState } from 'react';
import '../styles/admin.css';
import AdminLayout from '../components/admin/AdminLayout';
import DashboardTab from '../components/admin/DashboardTab';
import TimelineTab from '../components/admin/TimelineTab';
import ProjectsTab from '../components/admin/ProjectsTab';
import ResumeTab from '../components/admin/ResumeTab';
import ExperienceTab from '../components/admin/ExperienceTab';
import EducationTab from '../components/admin/EducationTab';
import SkillsTab from '../components/admin/SkillsTab';
import MediaTab from '../components/admin/MediaTab';
import PagesSeoTab from '../components/admin/PagesSeoTab';
import SettingsTab from '../components/admin/SettingsTab';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [portfolio, setPortfolio] = useState(null);
  const [storageMode, setStorageMode] = useState('json');
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  useEffect(() => {
    Promise.all([
      fetch('/api/portfolio').then((r) => r.json()),
      fetch('/api/health').then((r) => r.json()).catch(() => ({ storage: 'json' })),
    ])
      .then(([data, health]) => {
        setPortfolio(data);
        setStorageMode(health.storage || 'json');
      })
      .catch(() => {
        showToast('Could not connect to backend server on port 5000');
      });
  }, []);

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
        body: JSON.stringify(withActivity),
      });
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
      body: formData,
    });
    if (!res.ok) {
      showToast('Upload failed');
      return null;
    }
    return res.json();
  };

  const handleResetAll = async () => {
    const res = await fetch('/api/portfolio/reset', { method: 'POST' });
    if (res.ok) {
      const data = await res.json();
      setPortfolio(data);
      showToast('Reset to sample data');
    }
  };

  if (!portfolio) {
    return (
      <div className="ad" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <p className="mo">Loading admin workspace...</p>
      </div>
    );
  }

  return (
    <>
      <AdminLayout
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        storageMode={storageMode}
        monogram={portfolio.settings?.monogram || 'S. M.'}
      >
        {activeTab === 'dashboard' && (
          <DashboardTab portfolio={portfolio} onNavigate={setActiveTab} />
        )}
        {activeTab === 'timeline' && (
          <TimelineTab
            timeline={portfolio.timeline}
            onSaveTimeline={(timeline, action, target) =>
              persistPortfolio({ ...portfolio, timeline }, action, target)
            }
            onUploadFile={handleUploadFile}
          />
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
        {activeTab === 'settings' && (
          <SettingsTab
            settings={portfolio.settings}
            onSaveSettings={(settings, action, target) =>
              persistPortfolio({ ...portfolio, settings }, action, target)
            }
            onResetAll={handleResetAll}
          />
        )}
      </AdminLayout>

      {toast && <div className="ad-toast">{toast}</div>}
    </>
  );
}
