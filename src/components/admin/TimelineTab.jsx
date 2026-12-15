import { useState } from 'react';

const CATEGORIES = ['All', 'Work', 'Education', 'Project', 'Goal'];
const STATUS_MAP = {
  Completed: 'c',
  'In progress': 'i',
  Planned: 'p',
};

export default function TimelineTab({ timeline, onSaveTimeline }) {
  const [filter, setFilter] = useState('All');
  const [selectedId, setSelectedId] = useState(timeline[0]?.id || null);
  const [draft, setDraft] = useState(timeline[0] || null);
  const [dirty, setDirty] = useState(false);

  const visible = timeline.filter(
    (item) => filter === 'All' || item.category === filter
  );

  const selectItem = (item) => {
    setSelectedId(item.id);
    setDraft({ ...item });
    setDirty(false);
  };

  const handleAdd = () => {
    const num = String(timeline.length + 1).padStart(2, '0');
    const newItem = {
      id: `m-${Date.now()}`,
      number: num,
      title: 'New Milestone',
      subtitle: 'Role or Degree · [Organisation]',
      organisation: '',
      category: 'Work',
      statusClass: 'i',
      statusLabel: 'In progress',
      startDate: '',
      endDate: '',
      dates: '[dates]',
      summary: '',
      published: false,
      planned: false,
    };
    const next = [...timeline, newItem];
    onSaveTimeline(next, 'Added', newItem.title);
    selectItem(newItem);
  };

  const handleMove = (index, direction) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= timeline.length) return;
    const next = [...timeline];
    [next[index], next[targetIdx]] = [next[targetIdx], next[index]];
    const renumbered = next.map((item, i) => ({
      ...item,
      number: String(i + 1).padStart(2, '0'),
    }));
    onSaveTimeline(renumbered, 'Reordered', 'Timeline');
  };

  const handleTogglePublish = (item) => {
    const next = timeline.map((t) =>
      t.id === item.id ? { ...t, published: !t.published } : t
    );
    onSaveTimeline(next, item.published ? 'Unpublished' : 'Published', item.title);
    if (draft?.id === item.id) {
      setDraft({ ...draft, published: !item.published });
    }
  };

  const handleSaveDraft = (e) => {
    e.preventDefault();
    if (!draft) return;
    const statusClass = STATUS_MAP[draft.statusLabel] || 'c';
    const updated = {
      ...draft,
      statusClass,
      planned: draft.statusLabel === 'Planned',
      dates:
        draft.startDate || draft.endDate
          ? `${draft.startDate}${draft.endDate ? ` – ${draft.endDate}` : ''}`
          : draft.dates,
    };
    const next = timeline.map((t) => (t.id === updated.id ? updated : t));
    onSaveTimeline(next, 'Edited', `${updated.title} milestone`);
    setDraft(updated);
    setDirty(false);
  };

  const handleDelete = () => {
    if (!draft) return;
    const next = timeline
      .filter((t) => t.id !== draft.id)
      .map((item, i) => ({ ...item, number: String(i + 1).padStart(2, '0') }));
    onSaveTimeline(next, 'Deleted', draft.title);
    const fallback = next[0] || null;
    setSelectedId(fallback?.id || null);
    setDraft(fallback);
    setDirty(false);
  };

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '24px' }}>
        <div>
          <h1>Timeline</h1>
          <p style={{ color: '#4A383C', marginTop: '8px' }}>
            Reorder, edit and publish your career milestones.
          </p>
        </div>
        <button type="button" className="bt bp" onClick={handleAdd}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 5v14M5 12h14" />
          </svg>
          Add milestone
        </button>
      </div>

      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`chip ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
        <span className="mo" style={{ marginLeft: 'auto' }}>
          Use the up and down buttons to reorder
        </span>
      </div>

      <div className="ad-split">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="cd">
            {visible.map((item) => {
              const fullIdx = timeline.findIndex((t) => t.id === item.id);
              return (
                <div
                  key={item.id}
                  className={`row ${selectedId === item.id ? 'row-selected' : ''}`}
                >
                  <div style={{ flex: 1, minWidth: 0, cursor: 'pointer' }} onClick={() => selectItem(item)}>
                    <div style={{ font: "400 22px/1.15 'Instrument Serif',serif" }}>
                      {item.number} · {item.title}
                    </div>
                    <div className="mo" style={{ marginTop: '4px' }}>
                      {item.category} · {item.subtitle}
                    </div>
                  </div>
                  <span className={`st ${item.statusClass}`}>
                    <i />
                    {item.statusLabel}
                  </span>
                  <span className={`pl ${item.published ? 'pb' : 'dr'}`}>
                    {item.published ? 'Published' : 'Draft'}
                  </span>
                  <button
                    type="button"
                    className={`tg ${item.published ? '' : 'off'}`}
                    role="switch"
                    aria-checked={item.published}
                    onClick={() => handleTogglePublish(item)}
                    title="Toggle published"
                  />
                  <button
                    type="button"
                    className="ib"
                    title="Move up"
                    disabled={fullIdx === 0}
                    onClick={() => handleMove(fullIdx, -1)}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M6 14l6-6 6 6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="ib"
                    title="Move down"
                    disabled={fullIdx === timeline.length - 1}
                    onClick={() => handleMove(fullIdx, 1)}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M6 10l6 6 6-6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="ib"
                    title="Edit"
                    onClick={() => selectItem(item)}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M4 20h4L19 9l-4-4L4 16z" />
                    </svg>
                  </button>
                </div>
              );
            })}
          </div>

          {draft && (
            <div className="cd" style={{ padding: '20px', borderStyle: 'dashed' }}>
              <div className="mo" style={{ marginBottom: '10px' }}>
                Live preview · how it looks on the site
              </div>
              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <span
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: '#7A1530',
                    marginTop: '8px',
                    flex: 'none',
                  }}
                />
                <div>
                  <div style={{ font: "400 28px/1.1 'Instrument Serif',serif" }}>
                    {draft.title} · {draft.subtitle}
                  </div>
                  <div className="mo" style={{ marginTop: '6px' }}>
                    <span className={`st ${STATUS_MAP[draft.statusLabel] || 'c'}`}>
                      <i />
                      {draft.statusLabel}
                    </span>{' '}
                    &nbsp; {draft.dates}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {draft && (
          <form
            onSubmit={handleSaveDraft}
            className="cd"
            style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2>Edit milestone</h2>
              {dirty && <span className="mo">Unsaved changes</span>}
            </div>

            <div>
              <div className="lb">
                Chapter Title<span style={{ color: '#7A1530' }}> *</span>
              </div>
              <input
                className="in"
                required
                value={draft.title}
                onChange={(e) => {
                  setDraft({ ...draft, title: e.target.value });
                  setDirty(true);
                }}
              />
            </div>

            <div>
              <div className="lb">Subtitle (shown under chapter title)</div>
              <input
                className="in"
                value={draft.subtitle}
                onChange={(e) => {
                  setDraft({ ...draft, subtitle: e.target.value });
                  setDirty(true);
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <div style={{ width: '50%' }}>
                <div className="lb">Category</div>
                <select
                  className="in"
                  value={draft.category}
                  onChange={(e) => {
                    setDraft({ ...draft, category: e.target.value });
                    setDirty(true);
                  }}
                >
                  <option>Work</option>
                  <option>Education</option>
                  <option>Project</option>
                  <option>Goal</option>
                </select>
              </div>
              <div style={{ width: '50%' }}>
                <div className="lb">Status</div>
                <select
                  className="in"
                  value={draft.statusLabel}
                  onChange={(e) => {
                    setDraft({ ...draft, statusLabel: e.target.value });
                    setDirty(true);
                  }}
                >
                  <option>Completed</option>
                  <option>In progress</option>
                  <option>Planned</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <div style={{ width: '50%' }}>
                <div className="lb">Start</div>
                <input
                  className="in"
                  placeholder="MM / YYYY"
                  value={draft.startDate}
                  onChange={(e) => {
                    setDraft({ ...draft, startDate: e.target.value });
                    setDirty(true);
                  }}
                />
              </div>
              <div style={{ width: '50%' }}>
                <div className="lb">End</div>
                <input
                  className="in"
                  placeholder="MM / YYYY"
                  value={draft.endDate}
                  onChange={(e) => {
                    setDraft({ ...draft, endDate: e.target.value });
                    setDirty(true);
                  }}
                />
              </div>
            </div>

            <div>
              <div className="lb">Summary</div>
              <textarea
                className="in"
                value={draft.summary}
                onChange={(e) => {
                  setDraft({ ...draft, summary: e.target.value });
                  setDirty(true);
                }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
              <button type="button" className="bt bd" onClick={handleDelete}>
                Delete
              </button>
              <button type="submit" className="bt bp">
                Save milestone
              </button>
            </div>
          </form>
        )}
      </div>
    </>
  );
}
