import { useRef, useState } from 'react';
import ThemedSelect from './ThemedSelect';

const STATUS_MAP = {
  Completed: 'c',
  'In progress': 'i',
  Planned: 'p',
};

export default function EducationTab({ education, onSaveEducation, onUploadFile }) {
  const [form, setForm] = useState({ ...education });
  const [uploadingIdx, setUploadingIdx] = useState(null);
  const fileInputRefs = useRef({});

  const handleEntryChange = (idx, field, value) => {
    const next = form.entries.map((entry, i) => {
      if (i !== idx) return entry;
      const updated = { ...entry, [field]: value };
      if (field === 'statusLabel') {
        updated.statusClass = STATUS_MAP[value] || 'c';
      }
      return updated;
    });
    setForm({ ...form, entries: next });
  };

  const handleLogoUpload = async (idx, e) => {
    const file = e.target.files?.[0];
    if (!file || !onUploadFile) return;
    setUploadingIdx(idx);
    try {
      const uploaded = await onUploadFile(file);
      if (uploaded?.url) {
        handleEntryChange(idx, 'logoUrl', uploaded.url);
      }
    } finally {
      setUploadingIdx(null);
    }
  };

  const handleAddEntry = () => {
    const newEntry = {
      id: `edu-${Date.now()}`,
      degree: 'New Education Stage',
      institution: '[School / College / University]',
      dates: '[Year]',
      statusClass: 'c',
      statusLabel: 'Completed',
      summary: '',
      logoUrl: '',
    };
    setForm({ ...form, entries: [newEntry, ...form.entries] });
  };

  const handleMoveEntry = (idx, direction) => {
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= form.entries.length) return;
    const next = [...form.entries];
    [next[idx], next[targetIdx]] = [next[targetIdx], next[idx]];
    setForm({ ...form, entries: next });
  };

  const handleDeleteEntry = (idx, title) => {
    if (!window.confirm(`Delete education entry "${title}"?`)) return;
    setForm({
      ...form,
      entries: form.entries.filter((_, i) => i !== idx),
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveEducation(form, 'Updated', 'Education & Career goal');
  };

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '24px' }}>
        <div>
          <h1>Education</h1>
          <p style={{ color: '#4A383C', marginTop: '8px' }}>
            Dynamically add, reorder, and edit your education stages and career goal.
          </p>
        </div>
        <button type="button" className="bt bp" onClick={handleAddEntry}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 5v14M5 12h14" />
          </svg>
          Add education
        </button>
      </div>

      <form onSubmit={handleSubmit} className="ad-grid-2">
        <div className="cd" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2>Education Entries ({form.entries.length})</h2>
            <span className="mo">Order reflects timeline</span>
          </div>

          {form.entries.map((entry, idx) => (
            <div
              key={entry.id}
              style={{
                paddingBottom: '16px',
                borderBottom: idx < form.entries.length - 1 ? '1px solid #E4DAC9' : 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="mo" style={{ color: '#7A1530' }}>
                  Stage {String(form.entries.length - idx).padStart(2, '0')}
                </span>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    type="button"
                    className="ib"
                    title="Move up"
                    disabled={idx === 0}
                    onClick={() => handleMoveEntry(idx, -1)}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M6 14l6-6 6 6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="ib"
                    title="Move down"
                    disabled={idx === form.entries.length - 1}
                    onClick={() => handleMoveEntry(idx, 1)}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M6 10l6 6 6-6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="ib"
                    title="Delete education entry"
                    style={{ color: '#B3261E' }}
                    onClick={() => handleDeleteEntry(idx, entry.degree)}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
                    </svg>
                  </button>
                </div>
              </div>

              <div>
                <div className="lb">Degree / Stage</div>
                <input
                  className="in"
                  value={entry.degree}
                  onChange={(e) => handleEntryChange(idx, 'degree', e.target.value)}
                />
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <div style={{ flex: 1 }}>
                  <div className="lb">Institution</div>
                  <input
                    className="in"
                    value={entry.institution}
                    onChange={(e) => handleEntryChange(idx, 'institution', e.target.value)}
                  />
                </div>
                <div style={{ width: '140px' }}>
                  <div className="lb">Year / Dates</div>
                  <input
                    className="in"
                    value={entry.dates}
                    onChange={(e) => handleEntryChange(idx, 'dates', e.target.value)}
                  />
                </div>
              </div>
              <div>
                <div className="lb">Description</div>
                <textarea
                  className="in"
                  placeholder="Short description of coursework, specialization, or achievements..."
                  value={entry.summary || ''}
                  onChange={(e) => handleEntryChange(idx, 'summary', e.target.value)}
                />
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-end' }}>
                <div style={{ width: '48%' }}>
                  <div className="lb">Status</div>
                  <ThemedSelect
                    ariaLabel="Education status"
                    value={entry.statusLabel}
                    options={['In progress', 'Completed', 'Planned']}
                    onChange={(val) => handleEntryChange(idx, 'statusLabel', val)}
                  />
                </div>
                <div style={{ width: '52%' }}>
                  <div className="lb">Institution Logo</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {entry.logoUrl ? (
                      <img
                        src={entry.logoUrl}
                        alt={`${entry.institution} logo`}
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '8px',
                          objectFit: 'cover',
                          border: '1px solid #DCD1BE',
                          flex: 'none',
                        }}
                      />
                    ) : (
                      <span
                        className="sw"
                        style={{ width: '40px', height: '40px', borderRadius: '8px' }}
                      />
                    )}
                    <input
                      ref={(el) => {
                        fileInputRefs.current[entry.id] = el;
                      }}
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={(e) => handleLogoUpload(idx, e)}
                    />
                    <button
                      type="button"
                      className="bt"
                      style={{ height: '38px', padding: '0 12px' }}
                      onClick={() => fileInputRefs.current[entry.id]?.click()}
                      disabled={uploadingIdx === idx}
                    >
                      {uploadingIdx === idx ? 'Uploading...' : 'Upload Logo'}
                    </button>
                    {entry.logoUrl && (
                      <button
                        type="button"
                        className="bt bd"
                        style={{ height: '38px', padding: '0 8px' }}
                        onClick={() => handleEntryChange(idx, 'logoUrl', '')}
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="cd" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <h2>Where I&apos;m headed</h2>
          <div>
            <div className="lb">Career goal title</div>
            <input
              className="in"
              value={form.goalTitle}
              onChange={(e) => setForm({ ...form, goalTitle: e.target.value })}
            />
          </div>
          <div>
            <div className="lb">Goal description</div>
            <textarea
              className="in"
              value={form.goalDescription}
              onChange={(e) => setForm({ ...form, goalDescription: e.target.value })}
            />
          </div>
          <div>
            <div className="lb">Hero 3D card label</div>
            <input
              className="in"
              value={form.goalStageLabel}
              onChange={(e) => setForm({ ...form, goalStageLabel: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
            <button type="submit" className="bt bp">
              Save education
            </button>
          </div>
        </div>
      </form>
    </>
  );
}
