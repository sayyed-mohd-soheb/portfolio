import { useState } from 'react';

export default function PagesSeoTab({ seo, onSaveSeo }) {
  const parsedLines = (seo.heroTitlePrefix || '')
    .split(/\s*\|\s*|\r?\n|\s{2,}/)
    .filter(Boolean);

  const [form, setForm] = useState({
    ...seo,
    heroLines: parsedLines.length > 0 ? parsedLines : [''],
  });

  const handleLineChange = (idx, value) => {
    const next = form.heroLines.map((line, i) => (i === idx ? value : line));
    setForm({ ...form, heroLines: next });
  };

  const handleAddLine = () => {
    setForm({ ...form, heroLines: [...form.heroLines, ''] });
  };

  const handleRemoveLine = (idx) => {
    if (form.heroLines.length <= 1) return;
    setForm({
      ...form,
      heroLines: form.heroLines.filter((_, i) => i !== idx),
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { heroLines, ...rest } = form;
    const heroTitlePrefix = heroLines
      .map((s) => s.trim())
      .filter(Boolean)
      .join('\n');
    onSaveSeo({ ...rest, heroTitlePrefix }, 'Updated', 'Pages & SEO');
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

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="lb" style={{ marginBottom: 0 }}>Hero Heading Lines</div>
            <button
              type="button"
              className="bt"
              style={{ height: '32px', padding: '0 12px', fontSize: '13px' }}
              onClick={handleAddLine}
            >
              + Add line
            </button>
          </div>

          {form.heroLines.map((line, idx) => (
            <div key={idx} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <span className="mo" style={{ width: '56px', flex: 'none' }}>
                Line {idx + 1}
              </span>
              <input
                className="in"
                placeholder={`Hero Line ${idx + 1}`}
                value={line}
                onChange={(e) => handleLineChange(idx, e.target.value)}
              />
              {form.heroLines.length > 1 && (
                <button
                  type="button"
                  className="ib"
                  title={`Remove Line ${idx + 1}`}
                  aria-label={`Remove Line ${idx + 1}`}
                  style={{ color: '#B3261E' }}
                  onClick={() => handleRemoveLine(idx)}
                >
                  ×
                </button>
              )}
            </div>
          ))}
        </div>

        <div>
          <div className="lb">Hero Highlight (Final Line · 3D Italic)</div>
          <input
            className="in"
            value={form.heroTitleHighlight}
            onChange={(e) => setForm({ ...form, heroTitleHighlight: e.target.value })}
          />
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
