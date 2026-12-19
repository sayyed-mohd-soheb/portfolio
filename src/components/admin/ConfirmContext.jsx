import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const ConfirmContext = createContext(null);

export function ConfirmProvider({ children }) {
  const [dialog, setDialog] = useState(null);
  const resolverRef = useRef(null);

  const closeWith = useCallback((result) => {
    if (resolverRef.current) {
      resolverRef.current(result);
      resolverRef.current = null;
    }
    setDialog(null);
  }, []);

  const confirm = useCallback((options) => {
    const opts =
      typeof options === 'string'
        ? { message: options }
        : options || {};
    return new Promise((resolve) => {
      resolverRef.current = resolve;
      setDialog({
        title: opts.title || 'Confirm Delete',
        message: opts.message || 'Are you sure you want to proceed?',
        note: opts.note || 'This action will remove the selected item from your draft/workspace.',
        confirmLabel: opts.confirmLabel || 'Delete',
        cancelLabel: opts.cancelLabel || 'Cancel',
        danger: opts.danger !== false,
      });
    });
  }, []);

  useEffect(() => {
    if (!dialog) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeWith(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dialog, closeWith]);

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}
      {dialog && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-modal-title"
          onClick={() => closeWith(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 120,
            background: 'rgba(26, 13, 16, 0.56)',
            WebkitBackdropFilter: 'blur(4px)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div
            className="cd"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '440px',
              padding: '26px',
              background: '#FBF8F2',
              border: '1px solid #DCD1BE',
              borderRadius: '16px',
              boxShadow: '0 28px 60px rgba(26, 13, 16, 0.35)',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <div>
              <span className="mo" style={{ color: dialog.danger ? '#B3261E' : '#7A1530' }}>
                Confirmation
              </span>
              <h2 id="confirm-modal-title" style={{ marginTop: '4px', fontSize: '28px' }}>
                {dialog.title}
              </h2>
            </div>

            <p style={{ margin: 0, fontSize: '15px', fontWeight: 600, color: '#1A0D10', lineHeight: 1.5 }}>
              {dialog.message}
            </p>
            {dialog.note && (
              <p style={{ margin: 0, fontSize: '13px', color: '#6A565A', lineHeight: 1.5 }}>
                {dialog.note}
              </p>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '8px' }}>
              <button
                type="button"
                className="bt"
                onClick={() => closeWith(false)}
              >
                {dialog.cancelLabel}
              </button>
              <button
                type="button"
                className="bt"
                autoFocus
                onClick={() => closeWith(true)}
                style={{
                  background: dialog.danger ? '#B3261E' : '#7A1530',
                  borderColor: dialog.danger ? '#B3261E' : '#7A1530',
                  color: '#FFFFFF',
                }}
              >
                {dialog.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </ConfirmContext.Provider>
  );
}

export function useConfirm() {
  const ctx = useContext(ConfirmContext);
  if (!ctx) {
    return async (opts) => window.confirm(typeof opts === 'string' ? opts : opts?.message || 'Confirm?');
  }
  return ctx;
}
