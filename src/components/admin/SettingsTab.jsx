import { useState } from 'react';

export default function SettingsTab({ settings, onSaveSettings, onResetAll }) {
  const [form, setForm] = useState({ ...settings });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveSettings(form, 'Updated', 'Site settings');
  };

  return (
    <>
      <div>
        <h1>Settings</h1>
        <p style={{ color: '#4A383C', marginTop: '8px' }}>
          Manage your identity, social links, and footer details.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="cd"
        style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '720px' }}
      >
        <div className="ad-grid-2">
          <div>
            <div className="lb">Monogram (Top bar &amp; Footer)</div>
            <input
              className="in"
              value={form.monogram}
              onChange={(e) => setForm({ ...form, monogram: e.target.value })}
            />
          </div>
          <div>
            <div className="lb">Your Name</div>
            <input
              className="in"
              value={form.ownerName}
              onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
            />
          </div>
        </div>

        <div>
          <div className="lb">Footer Tagline</div>
          <input
            className="in"
            value={form.tagline}
            onChange={(e) => setForm({ ...form, tagline: e.target.value })}
          />
        </div>

        <div className="ad-grid-2">
          <div>
            <div className="lb">Email URL (e.g. mailto:you@email.com)</div>
            <input
              className="in"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div>
            <div className="lb">Copyright Year</div>
            <input
              className="in"
              value={form.copyrightYear}
              onChange={(e) => setForm({ ...form, copyrightYear: e.target.value })}
            />
          </div>
        </div>

        <div className="ad-grid-2">
          <div>
            <div className="lb">LinkedIn URL</div>
            <input
              className="in"
              value={form.linkedin}
              onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
            />
          </div>
          <div>
            <div className="lb">GitHub URL</div>
            <input
              className="in"
              value={form.github}
              onChange={(e) => setForm({ ...form, github: e.target.value })}
            />
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
          <button type="button" className="bt bd" onClick={onResetAll}>
            Reset to sample data
          </button>
          <button type="submit" className="bt bp">
            Save settings
          </button>
        </div>
      </form>
    </>
  );
}
