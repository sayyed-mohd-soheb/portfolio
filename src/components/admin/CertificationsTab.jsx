import { useRef, useState } from 'react';
import { useConfirm } from './ConfirmContext';

export default function CertificationsTab({
  certifications = [],
  onSaveCertifications,
  onUploadFile,
}) {
  const confirm = useConfirm();
  const [selectedId, setSelectedId] = useState(certifications[0]?.id || null);
  const [draft, setDraft] = useState(certifications[0] || null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const selectItem = (item) => {
    setSelectedId(item.id);
    setDraft({ ...item });
  };

  const handleAdd = () => {
    const newItem = {
      id: `cert-${Date.now()}`,
      name: 'New Certification',
      details: 'Issuer · Year',
      logoUrl: '',
      published: true,
    };
    const next = [newItem, ...certifications];
    onSaveCertifications(next, 'Added', newItem.name);
    selectItem(newItem);
  };

  const handleMove = (idx, direction) => {
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= certifications.length) return;
    const next = [...certifications];
    [next[idx], next[targetIdx]] = [next[targetIdx], next[idx]];
    onSaveCertifications(next, 'Reordered', 'Certifications');
  };

  const handleTogglePublish = (item) => {
    const next = certifications.map((c) =>
      c.id === item.id ? { ...c, published: !c.published } : c
    );
    onSaveCertifications(next, item.published ? 'Unpublished' : 'Published', item.name);
    if (draft?.id === item.id) {
      setDraft({ ...draft, published: !item.published });
    }
  };

  const handleDelete = async (item) => {
    if (!item) return;
    const ok = await confirm({
      title: 'Delete Certification',
      message: `Delete certification "${item.name}"?`,
    });
    if (!ok) return;
    const next = certifications.filter((c) => c.id !== item.id);
    onSaveCertifications(next, 'Deleted', item.name);
    if (selectedId === item.id) {
      const fallback = next[0] || null;
      setSelectedId(fallback?.id || null);
      setDraft(fallback);
    }
  };

  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !draft || !onUploadFile) return;
    setUploading(true);
    try {
      const uploaded = await onUploadFile(file);
      if (uploaded?.url) {
        setDraft({ ...draft, logoUrl: uploaded.url });
      }
    } finally {
      setUploading(false);
    }
  };

  const handleSaveDraft = (e) => {
    e.preventDefault();
    if (!draft) return;
    const next = certifications.map((c) => (c.id === draft.id ? draft : c));
    onSaveCertifications(next, 'Updated', draft.name);
  };

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '24px' }}>
        <div>
          <h1>Certifications</h1>
          <p style={{ color: '#4A383C', marginTop: '8px' }}>
            Manage the continuous side-scrolling certifications carousel above Skills.
          </p>
        </div>
        <button type="button" className="bt bp" onClick={handleAdd}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 5v14M5 12h14" />
          </svg>
          Add certification
        </button>
      </div>

      <div className="ad-split">
        <div className="cd">
          <div className="th">
            <span className="mo" style={{ width: '70px' }}>Logo</span>
            <span className="mo" style={{ flex: 1 }}>Certification</span>
            <span className="mo" style={{ width: '84px' }}>State</span>
            <span style={{ width: '150px' }} />
          </div>

          {certifications.map((item, idx) => (
            <div
              key={item.id}
              className={`row ${selectedId === item.id ? 'row-selected' : ''}`}
              style={{ cursor: 'pointer' }}
              onClick={() => selectItem(item)}
            >
              {item.logoUrl ? (
                <img src={item.logoUrl} alt={item.name} className="sw" />
              ) : (
                <span className="sw" />
              )}
              <div style={{ flex: 1, minWidth: 0 }}>
                <b>{item.name}</b>
                <div className="mo">{item.details}</div>
              </div>
              <span style={{ width: '84px' }}>
                <span className={`pl ${item.published !== false ? 'pb' : 'dr'}`}>
                  {item.published !== false ? 'Published' : 'Draft'}
                </span>
              </span>
              <button
                type="button"
                className={`tg ${item.published !== false ? '' : 'off'}`}
                role="switch"
                aria-checked={item.published !== false}
                onClick={(e) => {
                  e.stopPropagation();
                  handleTogglePublish(item);
                }}
              />
              <button
                type="button"
                className="ib"
                title="Move up"
                disabled={idx === 0}
                onClick={(e) => {
                  e.stopPropagation();
                  handleMove(idx, -1);
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M6 14l6-6 6 6" />
                </svg>
              </button>
              <button
                type="button"
                className="ib"
                title="Move down"
                disabled={idx === certifications.length - 1}
                onClick={(e) => {
                  e.stopPropagation();
                  handleMove(idx, 1);
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M6 10l6 6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                className="ib"
                title="Delete certification"
                style={{ color: '#B3261E' }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(item);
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
            onSubmit={handleSaveDraft}
            className="cd"
            style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}
          >
            <h2>Edit certification</h2>
            <div>
              <div className="lb">
                Certification Name<span style={{ color: '#7A1530' }}> *</span>
              </div>
              <input
                className="in"
                required
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              />
            </div>

            <div>
              <div className="lb">Details (Issuer · Date · Credential)</div>
              <input
                className="in"
                value={draft.details || ''}
                onChange={(e) => setDraft({ ...draft, details: e.target.value })}
              />
            </div>

            <div>
              <div className="lb">Certification Logo</div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                {draft.logoUrl ? (
                  <img
                    src={draft.logoUrl}
                    alt={draft.name}
                    className="sw"
                    style={{ width: '96px', height: '64px' }}
                  />
                ) : (
                  <span className="sw" style={{ width: '96px', height: '64px' }} />
                )}
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={handleLogoUpload}
                  />
                  <button
                    type="button"
                    className="bt"
                    style={{ height: '34px' }}
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                  >
                    {uploading ? 'Uploading...' : 'Upload Logo'}
                  </button>
                  {draft.logoUrl && (
                    <button
                      type="button"
                      className="bt bd"
                      style={{ height: '34px' }}
                      onClick={() => setDraft({ ...draft, logoUrl: '' })}
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px' }}>
              <button
                type="button"
                className="bt bd"
                onClick={() => handleDelete(draft)}
              >
                Delete
              </button>
              <button type="submit" className="bt bp">
                Save certification
              </button>
            </div>
          </form>
        )}
      </div>
    </>
  );
}
