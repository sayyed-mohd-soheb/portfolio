import React, { useEffect, useState, useCallback } from 'react';
import { useConfirm } from './ConfirmContext';

const CHANNELS = [
  {
    key: 'whatsapp',
    label: 'WhatsApp',
    icon: 'M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z',
  },
  {
    key: 'phone',
    label: 'Phone',
    icon: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z',
  },
  {
    key: 'github',
    label: 'GitHub',
    icon: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22',
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    icon: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4z',
  },
  {
    key: 'email',
    label: 'Email',
    icon: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6',
  },
  {
    key: 'instagram',
    label: 'Instagram',
    icon: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zM16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01',
  },
];

function formatDateTime(iso) {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function ContactedTab({ onUnauthorized, onUnreadCountChange }) {
  const confirm = useConfirm();
  const [clicks, setClicks] = useState({
    email: 0,
    linkedin: 0,
    github: 0,
    whatsapp: 0,
    instagram: 0,
    phone: 0,
  });
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState('');

  const fetchContacted = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/contacted', {
        credentials: 'include',
      });
      if (res.status === 401) {
        onUnauthorized?.();
        return;
      }
      if (!res.ok) {
        throw new Error('Failed to load contacted data');
      }
      const data = await res.json();
      setClicks({
        email: data.clicks?.email || 0,
        linkedin: data.clicks?.linkedin || 0,
        github: data.clicks?.github || 0,
        whatsapp: data.clicks?.whatsapp || 0,
        instagram: data.clicks?.instagram || 0,
        phone: data.clicks?.phone || 0,
      });
      const list = Array.isArray(data.messages) ? data.messages : [];
      setMessages(list);
      onUnreadCountChange?.(list.filter((m) => !m.read).length);
    } catch (err) {
      setError(err.message || 'Unable to load contacted analytics.');
    } finally {
      setLoading(false);
    }
  }, [onUnauthorized, onUnreadCountChange]);

  useEffect(() => {
    fetchContacted();
  }, [fetchContacted]);

  const handleToggleRead = async (msg) => {
    setBusyId(msg.id);
    try {
      const res = await fetch(`/api/admin/contacted/messages/${encodeURIComponent(msg.id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ read: !msg.read }),
      });
      if (res.status === 401) {
        onUnauthorized?.();
        return;
      }
      if (!res.ok) throw new Error('Failed to update message status');
      const data = await res.json();
      const list = Array.isArray(data.messages) ? data.messages : [];
      setMessages(list);
      onUnreadCountChange?.(list.filter((m) => !m.read).length);
    } catch {
      // Keep silent without displaying any notification banner on Mark Read/Unread
    } finally {
      setBusyId('');
    }
  };

  const handleDelete = async (msg) => {
    const ok = await confirm({
      title: 'Delete Message',
      message: `Delete message from "${msg.name || msg.email}"?`,
    });
    if (!ok) return;
    setBusyId(msg.id);
    setError('');
    try {
      const res = await fetch(`/api/admin/contacted/messages/${encodeURIComponent(msg.id)}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (res.status === 401) {
        onUnauthorized?.();
        return;
      }
      if (!res.ok) throw new Error('Failed to delete message');
      const data = await res.json();
      const list = Array.isArray(data.messages) ? data.messages : [];
      setMessages(list);
      onUnreadCountChange?.(list.filter((m) => !m.read).length);
    } catch (err) {
      setError(err.message || 'Could not delete message.');
    } finally {
      setBusyId('');
    }
  };

  const totalClicks = CHANNELS.reduce((sum, ch) => sum + (Number(clicks[ch.key]) || 0), 0);
  const unreadMessages = messages.filter((m) => !m.read);
  const readMessages = messages.filter((m) => m.read);

  const renderMessageCard = (msg) => {
    const isBusy = busyId === msg.id;
    return (
      <div
        key={msg.id}
        style={{
          borderRadius: '12px',
          border: msg.read ? '1px solid #DCD1BE' : '1px solid #C89BA6',
          background: msg.read ? '#F3EDE2' : '#FDF8F9',
          padding: '18px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '16px',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <strong style={{ fontSize: '15px', color: '#1A0D10' }}>
                {msg.name || 'Anonymous'}
              </strong>
              <a
                href={`mailto:${msg.email}`}
                style={{ fontSize: '13px', fontWeight: 600, color: '#7A1530' }}
              >
                {msg.email}
              </a>
              <span
                style={{
                  padding: '2px 9px',
                  borderRadius: '999px',
                  fontSize: '11px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  background: msg.read ? '#E4DDD0' : '#7A1530',
                  color: msg.read ? '#4A383C' : '#fff',
                }}
              >
                {msg.read ? 'Read' : 'Unread'}
              </span>
            </div>
            <div className="mo" style={{ marginTop: '6px' }}>
              {formatDateTime(msg.createdAt)}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              type="button"
              className="bt"
              disabled={isBusy}
              onClick={() => handleToggleRead(msg)}
              style={{ height: '34px', padding: '0 12px', fontSize: '12px' }}
            >
              {msg.read ? 'Mark Unread' : 'Mark Read'}
            </button>
            <button
              type="button"
              className="bt bd"
              disabled={isBusy}
              onClick={() => handleDelete(msg)}
              style={{ height: '34px', padding: '0 12px', fontSize: '12px' }}
            >
              Delete
            </button>
          </div>
        </div>

        <p
          style={{
            marginTop: '12px',
            marginBottom: 0,
            color: '#2A1A1E',
            whiteSpace: 'pre-wrap',
            lineHeight: 1.6,
          }}
        >
          {msg.message}
        </p>
      </div>
    );
  };

  return (
    <>
      {/* Page Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '24px',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <h1>Contacted</h1>
          <p style={{ color: '#4A383C', marginTop: '8px' }}>
            Track outbound contact link clicks and read messages submitted from your Contact page.
          </p>
        </div>
        <button
          type="button"
          className="bt"
          onClick={fetchContacted}
          disabled={loading}
          style={{ opacity: loading ? 0.6 : 1 }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M23 4v6h-6M1 20v-6h6" />
            <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
          </svg>
          {loading ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      {error && (
        <div
          role="alert"
          style={{
            padding: '12px 16px',
            borderRadius: '10px',
            border: '1px solid #F1C4C0',
            background: '#FDECEC',
            color: '#B3261E',
            fontSize: '13px',
            fontWeight: 600,
          }}
        >
          {error}
        </div>
      )}

      {/* Outbound Link Clicks Card */}
      <div className="cd" style={{ padding: '22px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '18px',
            flexWrap: 'wrap',
          }}
        >
          <h2>Outbound Link Clicks</h2>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '5px 12px',
              borderRadius: '999px',
              background: '#F3EDE2',
              border: '1px solid #DCD1BE',
              fontSize: '12px',
              fontWeight: 600,
              color: '#4A383C',
            }}
          >
            Total clicks: <strong style={{ color: '#7A1530' }}>{totalClicks}</strong>
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '12px',
          }}
        >
          {CHANNELS.map((ch) => (
            <div
              key={ch.key}
              style={{
                borderRadius: '12px',
                border: '1px solid #DCD1BE',
                background: '#F3EDE2',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '10px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#6A565A' }}>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7A1530"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={ch.icon} />
                </svg>
                <span className="mo">{ch.label}</span>
              </div>
              <span
                style={{
                  font: "400 36px/1 'Instrument Serif', serif",
                  color: '#1A0D10',
                }}
              >
                {Number(clicks[ch.key]) || 0}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Form Messages: Unread & Read Sections */}
      <div className="cd" style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <h2>Form Messages</h2>
          <span
            style={{
              padding: '4px 10px',
              borderRadius: '999px',
              background: '#F3EDE2',
              border: '1px solid #DCD1BE',
              fontSize: '12px',
              fontWeight: 600,
              color: '#4A383C',
            }}
          >
            {messages.length} total
          </span>
        </div>

        {/* Unread Section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="mo" style={{ color: '#7A1530', fontWeight: 700 }}>
              Unread ({unreadMessages.length})
            </span>
          </div>

          {loading && messages.length === 0 ? (
            <p style={{ color: '#6A565A', textAlign: 'center', padding: '16px 0', margin: 0 }}>
              Loading messages...
            </p>
          ) : unreadMessages.length === 0 ? (
            <div
              style={{
                borderRadius: '12px',
                border: '1px dashed #BBAE97',
                background: '#F3EDE2',
                padding: '24px 20px',
                textAlign: 'center',
              }}
            >
              <p style={{ color: '#4A383C', margin: 0, fontSize: '13px' }}>
                No unread messages. New submissions from the Contact page &ldquo;Drop a note&rdquo; form will appear here.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {unreadMessages.map(renderMessageCard)}
            </div>
          )}
        </div>

        {/* Read Section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', borderTop: '1px solid #E4DAC9', paddingTop: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="mo" style={{ color: '#6A565A', fontWeight: 700 }}>
              Read ({readMessages.length})
            </span>
          </div>

          {readMessages.length === 0 ? (
            <div
              style={{
                borderRadius: '12px',
                border: '1px dashed #DCD1BE',
                background: '#F3EDE2',
                padding: '24px 20px',
                textAlign: 'center',
              }}
            >
              <p style={{ color: '#6A565A', margin: 0, fontSize: '13px' }}>
                No read messages yet.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {readMessages.map(renderMessageCard)}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
