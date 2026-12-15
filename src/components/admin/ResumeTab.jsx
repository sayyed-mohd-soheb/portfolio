import { useRef, useState } from 'react';

export default function ResumeTab({ resume, onSaveResume, onUploadFile }) {
  const [lastUpdated, setLastUpdated] = useState(resume.lastUpdated);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handlePdfUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const uploaded = await onUploadFile(file);
      if (uploaded?.url) {
        const newVersion = {
          id: `r-${Date.now()}`,
          filename: uploaded.filename,
          size: uploaded.size,
          uploadedAt: uploaded.uploadedAt,
          url: uploaded.url,
          active: true,
        };
        const updatedVersions = [
          newVersion,
          ...resume.versions.map((v) => ({ ...v, active: false })),
        ];
        onSaveResume(
          {
            ...resume,
            lastUpdated: uploaded.uploadedAt,
            activeUrl: uploaded.url,
            activeFilename: uploaded.filename,
            versions: updatedVersions,
          },
          'Uploaded',
          'Resume PDF'
        );
        setLastUpdated(uploaded.uploadedAt);
      }
    } finally {
      setUploading(false);
    }
  };

  const handleMakeActive = (version) => {
    const updatedVersions = resume.versions.map((v) => ({
      ...v,
      active: v.id === version.id,
    }));
    onSaveResume(
      {
        ...resume,
        activeUrl: version.url,
        activeFilename: version.filename,
        versions: updatedVersions,
      },
      'Activated',
      version.filename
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
            Upload the PDF and control the web version.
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
            <div
              style={{
                border: '2px dashed #BBAE97',
                borderRadius: '12px',
                padding: '36px',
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
              <h2>Version history</h2>
            </div>
            {resume.versions.map((v) => (
              <div key={v.id} className="row">
                <span style={{ color: '#7A1530' }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M7 3h7l5 5v13H7zM14 3v5h5" />
                  </svg>
                </span>
                <div style={{ flex: 1 }}>
                  <b>{v.filename}</b>
                  <div style={{ color: '#4A383C', fontSize: '13px' }}>
                    {v.size} · uploaded {v.uploadedAt}
                  </div>
                </div>
                {v.active ? (
                  <span className="pl pb">Active</span>
                ) : (
                  <button
                    type="button"
                    className="bt"
                    style={{ height: '34px' }}
                    onClick={() => handleMakeActive(v)}
                  >
                    Make active
                  </button>
                )}
              </div>
            ))}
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
