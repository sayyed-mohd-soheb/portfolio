import { useState } from 'react';

const STATUS_MAP = {
  Completed: 'c',
  'In progress': 'i',
  Planned: 'p',
};

export default function EducationTab({ education, onSaveEducation }) {
  const [form, setForm] = useState({ ...education });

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

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveEducation(form, 'Updated', 'Education & Career goal');
  };

  return (
    <>
      <div>
        <h1>Education</h1>
        <p style={{ color: '#4A383C', marginTop: '8px' }}>
          Manage your degrees and &ldquo;Where I&apos;m headed&rdquo; career goal card.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="ad-grid-2">
        <div className="cd" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h2>Degrees</h2>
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
              <div>
                <div className="lb">Degree</div>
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
                  <div className="lb">Dates</div>
                  <input
                    className="in"
                    value={entry.dates}
                    onChange={(e) => handleEntryChange(idx, 'dates', e.target.value)}
                  />
                </div>
              </div>
              <div>
                <div className="lb">Status</div>
                <select
                  className="in"
                  value={entry.statusLabel}
                  onChange={(e) => handleEntryChange(idx, 'statusLabel', e.target.value)}
                >
                  <option>In progress</option>
                  <option>Completed</option>
                  <option>Planned</option>
                </select>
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
