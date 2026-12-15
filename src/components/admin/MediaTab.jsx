import { useRef, useState } from 'react';

export default function MediaTab({
  media,
  settings,
  onSaveMediaAndSettings,
  onUploadFile,
}) {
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
          <button
            type="button"
            className="bt"
            style={{ width: 'max-content' }}
            onClick={() => portraitInputRef.current?.click()}
            disabled={uploading}
          >
            {uploading ? 'Uploading...' : 'Upload portrait photo'}
          </button>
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
                <button
                  type="button"
                  className="bt"
                  style={{ height: '30px', fontSize: '12px' }}
                  onClick={() => handleSetPortrait(item.url)}
                >
                  Use as portrait
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
