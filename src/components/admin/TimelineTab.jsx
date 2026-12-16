import { useRef, useState } from 'react';

const CATEGORIES = ['All', 'Work', 'Education', 'Project', 'Goal'];
const STATUS_MAP = {
  Completed: 'c',
  'In progress': 'i',
  Planned: 'p',
};

const formatMonthValue = (val) => {
  if (!val || !/^\d{4}-\d{2}$/.test(val)) return val || '';
  const [year, month] = val.split('-');
  const d = new Date(Number(year), Number(month) - 1, 1);
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
};

export default function TimelineTab({ timeline, onSaveTimeline, onUploadFile }) {
  const [filter, setFilter] = useState('All');
  const [selectedId, setSelectedId] = useState(timeline[0]?.id || null);
  const [draft, setDraft] = useState(timeline[0] || null);
  const [dirty, setDirty] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const logoInputRef = useRef(null);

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
      logoUrl: '',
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
    const formattedStart = formatMonthValue(draft.startDate);
    const formattedEnd = draft.endDate === 'Present' ? 'Present' : formatMonthValue(draft.endDate);
    const updated = {
      ...draft,
      statusClass,
      planned: draft.statusLabel === 'Planned',
      dates:
        formattedStart || formattedEnd
          ? `${formattedStart}${formattedEnd ? ` – ${formattedEnd}` : ''}`
          : draft.dates,
    };
    const next = timeline.map((t) => (t.id === updated.id ? updated : t));
    onSaveTimeline(next, 'Edited', `${updated.title} milestone`);
    setDraft(updated);
    setDirty(false);
  };

  const handleDeleteById = (targetItem) => {
    if (!targetItem) return;
    if (!window.confirm(`Delete milestone "${targetItem.title}"?`)) return;
    const next = timeline
      .filter((t) => t.id !== targetItem.id)
      .map((item, i) => ({ ...item, number: String(i + 1).padStart(2, '0') }));
    onSaveTimeline(next, 'Deleted', targetItem.title);
    if (selectedId === targetItem.id) {
      const fallback = next[0] || null;
      setSelectedId(fallback?.id || null);
      setDraft(fallback);
      setDirty(false);
    }
  };

  const handleDelete = () => {
    handleDeleteById(draft);
  };

  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !draft || !onUploadFile) return;
    setUploadingLogo(true);
    try {
      const uploaded = await onUploadFile(file);
      if (uploaded?.url) {
        setDraft({ ...draft, logoUrl: uploaded.url });
        setDirty(true);
      }
    } finally {
      setUploadingLogo(false);
    }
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
                  <button
                    type="button"
                    className="ib"
                    title="Delete milestone"
                    aria-label={`Delete ${item.title}`}
                    style={{ color: '#B3261E' }}
                    onClick={() => handleDeleteById(item)}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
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
                  type="month"
                  className="in"
                  value={/^\d{4}-\d{2}$/.test(draft.startDate || '') ? draft.startDate : ''}
                  onChange={(e) => {
                    setDraft({ ...draft, startDate: e.target.value });
                    setDirty(true);
                  }}
                />
              </div>
              <div style={{ width: '50%' }}>
                <div className="lb" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>End</span>
                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontWeight: 400, fontSize: '12px', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={draft.endDate === 'Present'}
                      onChange={(e) => {
                        setDraft({ ...draft, endDate: e.target.checked ? 'Present' : '' });
                        setDirty(true);
                      }}
                    />
                    Present
                  </label>
                </div>
                <input
                  type="month"
                  className="in"
                  disabled={draft.endDate === 'Present'}
                  value={/^\d{4}-\d{2}$/.test(draft.endDate || '') ? draft.endDate : ''}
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

            <div>
              <div className="lb">Organization Logo (upload or URL)</div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                {draft.logoUrl ? (
                  <img
                    src={draft.logoUrl}
                    alt={`${draft.title} logo`}
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '10px',
                      objectFit: 'cover',
                      border: '1px solid #DCD1BE',
                      flex: 'none',
                    }}
                  />
                ) : (
                  <span
                    className="sw"
                    style={{ width: '48px', height: '48px', borderRadius: '10px' }}
                  />
                )}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input
                      ref={logoInputRef}
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={handleLogoUpload}
                    />
                    <button
                      type="button"
                      className="bt"
                      style={{ height: '34px' }}
                      onClick={() => logoInputRef.current?.click()}
                      disabled={uploadingLogo}
                    >
                      {uploadingLogo ? 'Uploading...' : 'Add Logo'}
                    </button>
                    {draft.logoUrl && (
                      <button
                        type="button"
                        className="bt bd"
                        style={{ height: '34px' }}
                        onClick={() => {
                          setDraft({ ...draft, logoUrl: '' });
                          setDirty(true);
                        }}
                      >
                        Clear
                      </button>
                    )}
                  </div>
                  <input
                    className="in"
                    style={{ height: '34px' }}
                    placeholder="Or paste logo image URL (https://...)"
                    value={draft.logoUrl || ''}
                    onChange={(e) => {
                      setDraft({ ...draft, logoUrl: e.target.value });
                      setDirty(true);
                    }}
                  />
                </div>
              </div>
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
