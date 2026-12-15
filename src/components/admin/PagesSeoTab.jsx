import { useState } from 'react';

export default function PagesSeoTab({ seo, onSaveSeo }) {
  const [form, setForm] = useState({ ...seo });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveSeo(form, 'Updated', 'Pages & SEO');
  };

  return (
    <>
      <div>
        <h1>Pages &amp; SEO</h1>
        <p style={{ color: '#4A383C', marginTop: '8px' }}>
          Update homepage hero copy, contact heading, and browser SEO metadata.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="cd"
        style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '760px' }}
      >
        <div>
          <div className="lb">Browser Tab Title</div>
          <input
            className="in"
            value={form.siteTitle}
            onChange={(e) => setForm({ ...form, siteTitle: e.target.value })}
          />
        </div>

        <div>
          <div className="lb">Meta Description</div>
          <textarea
            className="in"
            value={form.metaDescription}
            onChange={(e) => setForm({ ...form, metaDescription: e.target.value })}
          />
        </div>

        <div>
          <div className="lb">Hero Eyebrow</div>
          <input
            className="in"
            value={form.heroEyebrow}
            onChange={(e) => setForm({ ...form, heroEyebrow: e.target.value })}
          />
        </div>

        <div className="ad-grid-2">
          <div>
            <div className="lb">Hero Heading Prefix</div>
            <input
              className="in"
              value={form.heroTitlePrefix}
              onChange={(e) => setForm({ ...form, heroTitlePrefix: e.target.value })}
            />
          </div>
          <div>
            <div className="lb">Hero Highlight (3D Italic)</div>
            <input
              className="in"
              value={form.heroTitleHighlight}
              onChange={(e) => setForm({ ...form, heroTitleHighlight: e.target.value })}
            />
          </div>
        </div>

        <div>
          <div className="lb">Hero Subtitle</div>
          <textarea
            className="in"
            value={form.heroSubtitle}
            onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })}
          />
        </div>

        <div>
          <div className="lb">Contact Subtext</div>
          <input
            className="in"
            value={form.contactSubtext}
            onChange={(e) => setForm({ ...form, contactSubtext: e.target.value })}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="submit" className="bt bp">
            Save Pages &amp; SEO
          </button>
        </div>
      </form>
    </>
  );
}
