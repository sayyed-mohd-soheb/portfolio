import { useRef, useState } from 'react';
import { useConfirm } from './ConfirmContext';

export default function MediaTab({
  media,
  settings,
  onSaveMediaAndSettings,
  onUploadFile,
}) {
  const confirm = useConfirm();
  const [uploading, setUploading] = useState(false);
  const portraitInputRef = useRef(null);
  const mediaInputRef = useRef(null);

  const handlePortraitUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const uploaded = await onUploadFile(file);
      if (uploaded?.url) {
        const newMediaItem = {
          id: `med-${Date.now()}`,
          url: uploaded.url,
          filename: uploaded.filename,
          storedName: uploaded.storedName,
          size: uploaded.size,
          uploadedAt: uploaded.uploadedAt,
        };
        onSaveMediaAndSettings(
          [newMediaItem, ...media],
          { ...settings, portraitUrl: uploaded.url },
          'Uploaded',
          'Hero portrait'
        );
      }
    } finally {
      setUploading(false);
    }
  };

  const handleGalleryUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const uploaded = await onUploadFile(file);
      if (uploaded?.url) {
        const newMediaItem = {
          id: `med-${Date.now()}`,
          url: uploaded.url,
          filename: uploaded.filename,
          storedName: uploaded.storedName,
          size: uploaded.size,
          uploadedAt: uploaded.uploadedAt,
        };
        onSaveMediaAndSettings(
          [newMediaItem, ...media],
          settings,
          'Uploaded',
          uploaded.filename
        );
      }
    } finally {
      setUploading(false);
    }
  };

  const handleSetPortrait = (url) => {
    onSaveMediaAndSettings(media, { ...settings, portraitUrl: url }, 'Updated', 'Hero portrait');
  };

  const handleRemovePortrait = async () => {
    const ok = await confirm({
      title: 'Remove Hero Portrait',
      message: 'Remove the active Hero Portrait?',
      confirmLabel: 'Remove',
    });
    if (!ok) return;
    onSaveMediaAndSettings(media, { ...settings, portraitUrl: '' }, 'Removed', 'Hero portrait');
  };

  const handleDeleteMedia = async (item) => {
    const ok = await confirm({
      title: 'Delete Media File',
      message: `Delete "${item.filename}" permanently?`,
    });
    if (!ok) return;
    const storedName =
      item.storedName || (item.url?.startsWith('/uploads/') ? item.url.replace('/uploads/', '') : '');
    if (storedName) {
      await fetch(`/api/upload/${encodeURIComponent(storedName)}`, {
        method: 'DELETE',
        credentials: 'include',
      }).catch(() => {});
    }
    const nextMedia = media.filter((m) => m.id !== item.id);
    const nextSettings =
      settings.portraitUrl === item.url ? { ...settings, portraitUrl: '' } : settings;
    onSaveMediaAndSettings(nextMedia, nextSettings, 'Deleted', item.filename);
  };

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1>Media</h1>
          <p style={{ color: '#4A383C', marginTop: '8px' }}>
            Upload your portrait photo and project images.
          </p>
        </div>
        <div>
          <input
            ref={mediaInputRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handleGalleryUpload}
          />
          <button
            type="button"
            className="bt bp"
            onClick={() => mediaInputRef.current?.click()}
            disabled={uploading}
          >
            {uploading ? 'Uploading...' : '+ Upload image'}
          </button>
        </div>
      </div>

      <div className="cd" style={{ padding: '24px', display: 'flex', gap: '24px', alignItems: 'center', flexWrap: 'wrap' }}>
        {settings.portraitUrl ? (
          <img
            src={settings.portraitUrl}
            alt={settings.portraitAlt}
            style={{ width: '120px', height: '160px', objectFit: 'cover', borderRadius: '12px', border: '1px solid #DCD1BE' }}
          />
        ) : (
          <div
            style={{
              width: '120px',
              height: '160px',
              borderRadius: '12px',
              background: '#E4DAC9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#6A565A',
              fontSize: '13px',
            }}
          >
            No portrait
          </div>
        )}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <h2>Hero Portrait</h2>
          <p style={{ color: '#4A383C', fontSize: '14px' }}>
            Replaces the &ldquo;Your portrait&rdquo; glass card in the 3D Hero stage.
          </p>
          <input
            ref={portraitInputRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handlePortraitUpload}
          />
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="bt"
              style={{ width: 'max-content' }}
              onClick={() => portraitInputRef.current?.click()}
              disabled={uploading}
            >
              {uploading ? 'Uploading...' : 'Upload portrait photo'}
            </button>
            {settings.portraitUrl && (
              <button
                type="button"
                className="bt bd"
                onClick={handleRemovePortrait}
              >
                Remove portrait
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="cd" style={{ padding: '24px' }}>
        <h2 style={{ marginBottom: '16px' }}>Uploaded library ({media.length})</h2>
        {media.length === 0 ? (
          <p style={{ color: '#6A565A' }}>
            No images uploaded yet. Upload a portrait or project thumbnail to see it here.
          </p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '16px' }}>
            {media.map((item) => (
              <div key={item.id} className="cd" style={{ padding: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <img
                  src={item.url}
                  alt={item.filename}
                  style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '8px' }}
                />
                <div style={{ fontSize: '12px', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {item.filename}
                </div>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    type="button"
                    className="bt"
                    style={{ height: '30px', fontSize: '12px', flex: 1, padding: '0 8px' }}
                    onClick={() => handleSetPortrait(item.url)}
                  >
                    Use as portrait
                  </button>
                  <button
                    type="button"
                    className="ib"
                    title="Delete photo"
                    aria-label={`Delete ${item.filename}`}
                    style={{ width: '30px', height: '30px', color: '#B3261E' }}
                    onClick={() => handleDeleteMedia(item)}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
