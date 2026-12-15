import { useState } from 'react';

const STATUS_MAP = {
  Completed: 'c',
  'In progress': 'i',
  Planned: 'p',
};

export default function ExperienceTab({ experience, onSaveExperience }) {
  const [form, setForm] = useState({ ...experience });

  const handleHighlightChange = (idx, value) => {
    const next = [...form.highlights];
    next[idx] = value;
    setForm({ ...form, highlights: next });
  };

  const handleAddHighlight = () => {
    setForm({ ...form, highlights: [...form.highlights, ''] });
  };

  const handleRemoveHighlight = (idx) => {
    setForm({
      ...form,
      highlights: form.highlights.filter((_, i) => i !== idx),
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveExperience(
      {
        ...form,
        statusClass: STATUS_MAP[form.statusLabel] || 'c',
      },
      'Updated',
      `${form.role} experience`
    );
  };

  return (
    <>
      <div>
        <h1>Experience</h1>
        <p style={{ color: '#4A383C', marginTop: '8px' }}>
          Edit the featured experience section shown on your homepage.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="cd"
        style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '720px' }}
      >
        <div className="ad-grid-2">
          <div>
            <div className="lb">Role</div>
            <input
              className="in"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            />
          </div>
          <div>
            <div className="lb">Company</div>
            <input
              className="in"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
            />
          </div>
        </div>

        <div className="ad-grid-2">
          <div>
            <div className="lb">Dates</div>
            <input
              className="in"
              value={form.dates}
              onChange={(e) => setForm({ ...form, dates: e.target.value })}
            />
          </div>
          <div>
            <div className="lb">Status</div>
            <select
              className="in"
              value={form.statusLabel}
              onChange={(e) => setForm({ ...form, statusLabel: e.target.value })}
            >
              <option>Completed</option>
              <option>In progress</option>
              <option>Planned</option>
            </select>
          </div>
        </div>

        <div>
          <div className="lb">Highlights</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {form.highlights.map((item, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '8px' }}>
                <input
                  className="in"
                  value={item}
                  onChange={(e) => handleHighlightChange(idx, e.target.value)}
                />
                <button
                  type="button"
                  className="bt bd"
                  onClick={() => handleRemoveHighlight(idx)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <button
            type="button"
            className="bt"
            style={{ marginTop: '10px', height: '34px' }}
            onClick={handleAddHighlight}
          >
            + Add bullet
          </button>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="submit" className="bt bp">
            Save experience
          </button>
        </div>
      </form>
    </>
  );
}
