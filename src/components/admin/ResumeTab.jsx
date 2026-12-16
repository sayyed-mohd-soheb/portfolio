import { useRef, useState } from 'react';

export default function ResumeTab({ resume, onSaveResume, onUploadFile }) {
  const [lastUpdated, setLastUpdated] = useState(resume.lastUpdated);
  const [newTitle, setNewTitle] = useState('');
  const [publishOnUpload, setPublishOnUpload] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handlePdfUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const uploaded = await onUploadFile(file);
      if (uploaded?.url) {
        const isPublished = publishOnUpload;
        const newVersion = {
          id: `r-${Date.now()}`,
          title: newTitle.trim() || uploaded.filename.replace(/\.pdf$/i, ''),
          filename: uploaded.filename,
          size: uploaded.size,
          uploadedAt: uploaded.uploadedAt,
          url: uploaded.url,
          active: isPublished,
          status: isPublished ? 'published' : 'draft',
        };
        const updatedVersions = [
          newVersion,
          ...resume.versions.map((v) =>
            isPublished ? { ...v, active: false, status: 'draft' } : v
          ),
        ];
        onSaveResume(
          {
            ...resume,
            lastUpdated: isPublished ? uploaded.uploadedAt : resume.lastUpdated,
            activeUrl: isPublished ? uploaded.url : resume.activeUrl,
            activeFilename: isPublished ? uploaded.filename : resume.activeFilename,
            versions: updatedVersions,
          },
          isPublished ? 'Published' : 'Saved draft',
          newVersion.title
        );
        if (isPublished) setLastUpdated(uploaded.uploadedAt);
        setNewTitle('');
      }
    } finally {
      setUploading(false);
    }
  };

  const handleToggleActive = (version) => {
    const nextActive = !(version.status === 'published' || version.active);
    const updatedVersions = resume.versions.map((v) => {
      const isMatch = v.id === version.id;
      const active = isMatch ? nextActive : false;
      return {
        ...v,
        active,
        status: active ? 'published' : 'draft',
      };
    });
    onSaveResume(
      {
        ...resume,
        activeUrl: nextActive ? version.url : '',
        activeFilename: nextActive ? version.filename : '',
        lastUpdated: nextActive ? version.uploadedAt || resume.lastUpdated : resume.lastUpdated,
        versions: updatedVersions,
      },
      nextActive ? 'Activated' : 'Deactivated',
      version.title || version.filename
    );
  };

  const handleDeleteVersion = (version) => {
    const label = version.title || version.filename;
    if (!window.confirm(`Delete resume "${label}"?`)) return;
    const wasActive = version.status === 'published' || version.active;
    const updatedVersions = resume.versions.filter((v) => v.id !== version.id);
    onSaveResume(
      {
        ...resume,
        activeUrl: wasActive ? '' : resume.activeUrl,
        activeFilename: wasActive ? '' : resume.activeFilename,
        versions: updatedVersions,
      },
      'Deleted',
      label
    );
  };

  const handleToggleSection = (key) => {
    onSaveResume(
      {
        ...resume,
        sections: {
          ...resume.sections,
          [key]: !resume.sections[key],
        },
      },
      'Updated',
      'Web resume sections'
    );
  };

  const handleSaveDate = () => {
    onSaveResume({ ...resume, lastUpdated }, 'Updated', 'Resume date');
  };

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '24px' }}>
        <div>
          <h1>Resume</h1>
          <p style={{ color: '#4A383C', marginTop: '8px' }}>
            Upload tailored PDF drafts and switch which published resume is served live.
          </p>
        </div>
        {resume.activeUrl && (
          <a href={resume.activeUrl} target="_blank" rel="noreferrer" className="bt">
            Preview PDF
          </a>
        )}
      </div>

      <div className="ad-grid-2">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="cd" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h2>Upload new PDF</h2>
            <div>
              <div className="lb">Version label (e.g. Data Science Resume)</div>
              <input
                className="in"
                placeholder="Optional label for this resume version"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
              />
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13px' }}>
              <input
                type="checkbox"
                checked={publishOnUpload}
                onChange={(e) => setPublishOnUpload(e.target.checked)}
              />
              Publish immediately (uncheck to save as Draft)
            </label>

            <div
              style={{
                border: '2px dashed #BBAE97',
                borderRadius: '12px',
                padding: '32px',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '10px',
                color: '#4A383C',
              }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M12 16V4m-5 5l5-5 5 5M5 20h14" />
              </svg>
              <b>Choose a PDF file to upload</b>
              <span style={{ fontSize: '13px' }}>PDF only · up to 10 MB</span>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/pdf,.pdf"
                style={{ display: 'none' }}
                onChange={handlePdfUpload}
              />
              <button
                type="button"
                className="bt bp"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
              >
                {uploading ? 'Uploading...' : 'Choose file'}
              </button>
            </div>

            <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-end' }}>
              <div style={{ flex: 1 }}>
                <div className="lb">Last updated shown on site</div>
                <input
                  className="in"
                  value={lastUpdated}
                  onChange={(e) => setLastUpdated(e.target.value)}
                />
              </div>
              <button type="button" className="bt" onClick={handleSaveDate}>
                Save date
              </button>
            </div>
          </div>

          <div className="cd">
            <div style={{ padding: '18px 16px 8px' }}>
              <h2>Resume versions ({resume.versions.length})</h2>
            </div>
            {resume.versions.map((v) => {
              const isPublished = v.status === 'published' || v.active;
              return (
                <div key={v.id} className="row">
                  <span style={{ color: '#7A1530' }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M7 3h7l5 5v13H7zM14 3v5h5" />
                    </svg>
                  </span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <b>{v.title || v.filename}</b>
                    <div style={{ color: '#4A383C', fontSize: '13px' }}>
                      {v.filename} · {v.size} · {v.uploadedAt}
                    </div>
                  </div>
                  <span className={`pl ${isPublished ? 'pb' : 'dr'}`}>
                    {isPublished ? 'Active' : 'Inactive'}
                  </span>
                  <button
                    type="button"
                    className={`tg ${isPublished ? '' : 'off'}`}
                    role="switch"
                    aria-checked={isPublished}
                    title={isPublished ? 'Deactivate resume' : 'Set as active resume'}
                    onClick={() => handleToggleActive(v)}
                  />
                  <button
                    type="button"
                    className="ib"
                    title="Delete resume"
                    aria-label={`Delete ${v.title || v.filename}`}
                    style={{ color: '#B3261E' }}
                    onClick={() => handleDeleteVersion(v)}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
                    </svg>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="cd">
            <div style={{ padding: '18px 16px 8px' }}>
              <h2>Web resume sections</h2>
              <p style={{ color: '#4A383C', marginTop: '6px', fontSize: '13px' }}>
                The web resume fills itself from your Timeline, Education, Skills and Projects.
              </p>
            </div>
            {[
              { key: 'summary', label: 'Summary', source: 'Written here' },
              { key: 'experience', label: 'Experience', source: 'From Timeline' },
              { key: 'education', label: 'Education', source: 'From Education' },
              { key: 'skills', label: 'Skills', source: 'From Skills' },
              { key: 'projects', label: 'Projects', source: 'From Projects' },
            ].map((sec) => (
              <div key={sec.key} className="row">
                <div style={{ flex: 1 }}>
                  <b>{sec.label}</b>
                </div>
                <span className="mo">{sec.source}</span>
                <button
                  type="button"
                  className={`tg ${resume.sections[sec.key] ? '' : 'off'}`}
                  role="switch"
                  aria-checked={resume.sections[sec.key]}
                  onClick={() => handleToggleSection(sec.key)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
