import { useMemo, useRef, useState } from 'react';
import { useConfirm } from './ConfirmContext';
import ThemedSelect from './ThemedSelect';

const DEFAULT_CATEGORIES = ['Data Science', 'Engineering', 'QA', 'Web'];
const ADD_CATEGORY_OPTION = '+ Add category';
const STATUS_MAP = {
  Completed: 'c',
  'In progress': 'i',
  Planned: 'p',
};

export default function ProjectsTab({ projects, onSaveProjects, onUploadFile }) {
  const confirm = useConfirm();
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(projects[0]?.id || null);
  const [draft, setDraft] = useState(projects[0] || null);
  const [customCategories, setCustomCategories] = useState([]);
  const [addingCategory, setAddingCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const categoryOptions = useMemo(() => {
    const fromProjects = (projects || []).map((p) => p.category).filter(Boolean);
    return Array.from(new Set([...DEFAULT_CATEGORIES, ...fromProjects, ...customCategories]));
  }, [projects, customCategories]);

  const filterCategories = useMemo(() => ['All', ...categoryOptions], [categoryOptions]);

  const visible = projects.filter((p) => {
    const matchCat = filter === 'All' || p.category === filter;
    const matchQuery =
      !query ||
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  const selectProject = (proj) => {
    setSelectedId(proj.id);
    setDraft({ ...proj });
  };

  const handleNewProject = () => {
    const newProj = {
      id: `p-${Date.now()}`,
      title: 'New Project',
      slug: '/projects/new-project',
      category: 'Data Science',
      statusClass: 'i',
      statusLabel: 'In progress',
      description: 'Short one-line description.',
      tools: ['Python'],
      year: String(new Date().getFullYear()),
      thumbnailUrl: '',
      thumbnailAlt: '',
      featured: false,
      published: false,
      updatedAt: 'Today',
      link: '#',
    };
    const next = [...projects, newProj];
    onSaveProjects(next, 'Created', newProj.title);
    selectProject(newProj);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !draft) return;
    setUploading(true);
    try {
      const uploaded = await onUploadFile(file);
      if (uploaded?.url) {
        setDraft({ ...draft, thumbnailUrl: uploaded.url });
      }
    } finally {
      setUploading(false);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!draft) return;
    const statusClass = STATUS_MAP[draft.statusLabel] || 'c';
    const updated = {
      ...draft,
      statusClass,
      updatedAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };
    const next = projects.map((p) => {
      if (p.id === updated.id) return updated;
      if (updated.featured) return { ...p, featured: false };
      return p;
    });
    onSaveProjects(next, updated.published ? 'Published' : 'Saved', updated.title);
    setDraft(updated);
  };

  const handleDeleteById = async (targetProj) => {
    if (!targetProj) return;
    const ok = await confirm({
      title: 'Delete Project',
      message: `Delete project "${targetProj.title}"?`,
    });
    if (!ok) return;
    const next = projects.filter((p) => p.id !== targetProj.id);
    onSaveProjects(next, 'Deleted', targetProj.title);
    if (selectedId === targetProj.id) {
      const fallback = next[0] || null;
      setSelectedId(fallback?.id || null);
      setDraft(fallback);
    }
  };

  const handleDelete = () => {
    handleDeleteById(draft);
  };

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '24px' }}>
        <div>
          <h1>Projects</h1>
          <p style={{ color: '#4A383C', marginTop: '8px' }}>
            Cards shown on the Projects page and homepage.
          </p>
        </div>
        <button type="button" className="bt bp" onClick={handleNewProject}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 5v14M5 12h14" />
          </svg>
          New project
        </button>
      </div>

      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
        {filterCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`chip ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
        <div className="in" style={{ marginLeft: 'auto', width: '260px', color: '#6A565A' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4" />
          </svg>
          <input
            type="search"
            placeholder="Search projects"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="ad-split">
        <div className="cd">
          <div className="th">
            <span className="mo" style={{ width: '70px' }}>Image</span>
            <span className="mo" style={{ flex: 1 }}>Title</span>
            <span className="mo" style={{ width: '100px' }}>Category</span>
            <span className="mo" style={{ width: '110px' }}>Status</span>
            <span className="mo" style={{ width: '60px' }}>Featured</span>
            <span className="mo" style={{ width: '84px' }}>State</span>
            <span style={{ width: '80px' }} />
          </div>

          {visible.map((proj) => (
            <div
              key={proj.id}
              className={`row ${selectedId === proj.id ? 'row-selected' : ''}`}
              style={{ cursor: 'pointer' }}
              onClick={() => selectProject(proj)}
            >
              {proj.thumbnailUrl ? (
                <img src={proj.thumbnailUrl} alt={proj.thumbnailAlt || proj.title} className="sw" />
              ) : (
                <span className="sw" />
              )}
              <div style={{ flex: 1, minWidth: 0 }}>
                <b>{proj.title}</b>
                <div className="mo">Updated {proj.updatedAt}</div>
              </div>
              <span style={{ width: '100px' }}>{proj.category}</span>
              <span style={{ width: '110px' }}>
                <span className={`st ${proj.statusClass}`}>
                  <i />
                  {proj.statusLabel}
                </span>
              </span>
              <span style={{ width: '60px', color: proj.featured ? '#B8860B' : '#BBAE97' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill={proj.featured ? '#B8860B' : 'none'} stroke="currentColor" strokeWidth="1.6">
                  <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                </svg>
              </span>
              <span style={{ width: '84px' }}>
                <span className={`pl ${proj.published ? 'pb' : 'dr'}`}>
                  {proj.published ? 'Published' : 'Draft'}
                </span>
              </span>
              <span className="ib" title="Edit">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M4 20h4L19 9l-4-4L4 16z" />
                </svg>
              </span>
              <button
                type="button"
                className="ib"
                title="Delete project"
                aria-label={`Delete ${proj.title}`}
                style={{ color: '#B3261E' }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteById(proj);
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
                </svg>
              </button>
            </div>
          ))}
        </div>

        {draft && (
          <form
            onSubmit={handleSave}
            className="cd"
            style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2>Edit project</h2>
              <span className={`pl ${draft.published ? 'pb' : 'dr'}`}>
                {draft.published ? 'Published' : 'Draft'}
              </span>
            </div>

            <div>
              <div className="lb">
                Title<span style={{ color: '#7A1530' }}> *</span>
              </div>
              <input
                className="in"
                required
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              />
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <div style={{ width: '50%' }}>
                <div className="lb">Category</div>
                <ThemedSelect
                  ariaLabel="Project category"
                  value={draft.category}
                  options={[...categoryOptions, ADD_CATEGORY_OPTION]}
                  onChange={(val) => {
                    if (val === ADD_CATEGORY_OPTION) {
                      setAddingCategory(true);
                      setNewCategoryName('');
                    } else {
                      setAddingCategory(false);
                      setDraft({ ...draft, category: val });
                    }
                  }}
                />
                {addingCategory && (
                  <div style={{ display: 'flex', gap: '6px', marginTop: '8px' }}>
                    <input
                      className="in"
                      style={{ height: '34px', fontSize: '13px' }}
                      placeholder="New category name"
                      value={newCategoryName}
                      onChange={(e) => setNewCategoryName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          const trimmed = newCategoryName.trim();
                          if (trimmed) {
                            setCustomCategories((prev) =>
                              prev.includes(trimmed) ? prev : [...prev, trimmed]
                            );
                            setDraft({ ...draft, category: trimmed });
                            setAddingCategory(false);
                            setNewCategoryName('');
                          }
                        }
                      }}
                    />
                    <button
                      type="button"
                      className="bt bp"
                      style={{ height: '34px', padding: '0 10px', fontSize: '12px' }}
                      onClick={() => {
                        const trimmed = newCategoryName.trim();
                        if (!trimmed) return;
                        setCustomCategories((prev) =>
                          prev.includes(trimmed) ? prev : [...prev, trimmed]
                        );
                        setDraft({ ...draft, category: trimmed });
                        setAddingCategory(false);
                        setNewCategoryName('');
                      }}
                    >
                      Add
                    </button>
                    <button
                      type="button"
                      className="bt"
                      style={{ height: '34px', padding: '0 10px', fontSize: '12px' }}
                      onClick={() => {
                        setAddingCategory(false);
                        setNewCategoryName('');
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
              <div style={{ width: '50%' }}>
                <div className="lb">Status</div>
                <ThemedSelect
                  ariaLabel="Project status"
                  value={draft.statusLabel}
                  options={['In progress', 'Completed', 'Planned']}
                  onChange={(val) => setDraft({ ...draft, statusLabel: val })}
                />
              </div>
            </div>

            <div>
              <div className="lb">
                One-line description<span style={{ color: '#7A1530' }}> *</span>
              </div>
              <input
                className="in"
                required
                value={draft.description}
                onChange={(e) => setDraft({ ...draft, description: e.target.value })}
              />
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <div style={{ width: '65%' }}>
                <div className="lb">Tools (comma separated)</div>
                <input
                  className="in"
                  value={draft.tools.join(', ')}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      tools: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                />
              </div>
              <div style={{ width: '35%' }}>
                <div className="lb">Year</div>
                <input
                  className="in"
                  value={draft.year}
                  onChange={(e) => setDraft({ ...draft, year: e.target.value })}
                />
              </div>
            </div>

            <div>
              <div className="lb">Thumbnail</div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                {draft.thumbnailUrl ? (
                  <img
                    src={draft.thumbnailUrl}
                    alt={draft.thumbnailAlt || draft.title}
                    className="sw"
                    style={{ width: '96px', height: '64px' }}
                  />
                ) : (
                  <span className="sw" style={{ width: '96px', height: '64px' }} />
                )}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={handleImageUpload}
                  />
                  <button
                    type="button"
                    className="bt"
                    style={{ height: '34px', width: 'max-content' }}
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M12 16V4m-5 5l5-5 5 5M5 20h14" />
                    </svg>
                    {uploading ? 'Uploading...' : 'Upload image'}
                  </button>
                  <input
                    className="in"
                    style={{ height: '34px' }}
                    placeholder="Alt text (required)"
                    value={draft.thumbnailAlt}
                    onChange={(e) => setDraft({ ...draft, thumbnailAlt: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={draft.featured}
                  onChange={(e) => setDraft({ ...draft, featured: e.target.checked })}
                />
                Featured card
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={draft.published}
                  onChange={(e) => setDraft({ ...draft, published: e.target.checked })}
                />
                Published on site
              </label>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
              <button type="button" className="bt bd" onClick={handleDelete}>
                Delete
              </button>
              <button type="submit" className="bt bp">
                Save project
              </button>
            </div>
          </form>
        )}
      </div>
    </>
  );
}
