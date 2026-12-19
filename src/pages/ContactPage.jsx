import { useEffect, useState } from 'react';
import { defaultPortfolio } from '../../server/defaultPortfolio';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { trackContactClick } from '../utils/trackClick';

export default function ContactPage() {
  const [portfolio, setPortfolio] = useState(defaultPortfolio);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    fetch('/api/portfolio')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setPortfolio(data);
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setSendError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Failed to send message');
      setSubmitted(true);
      setForm({ name: '', email: '', message: '' });
    } catch {
      setSendError('Could not save your message. Please try again.');
    } finally {
      setSending(false);
    }
  };

  const { settings } = portfolio;
  const phoneDigits = (settings.phone || '9892490365').replace(/\D/g, '');

  const iconBtnStyle = {
    width: '42px',
    height: '42px',
    borderRadius: '50%',
    border: '1px solid #DCD1BE',
    background: '#EFE8DC',
    color: '#4A0E1C',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'transform 0.15s ease, background 0.15s ease',
  };

  return (
    <div className="r" style={{ background: '#4A0E1C', minHeight: '100vh' }}>
      <Navbar monogram={settings?.monogram} />

      <main
        id="main"
        className="s contact-main"
        style={{
          background: '#4A0E1C',
          color: '#F5EEE2',
          paddingTop: '148px',
          paddingBottom: '88px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(50% 60% at 80% 30%, rgba(244,182,166,.22), transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.05fr)',
            gap: '56px',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <span className="m" style={{ color: '#F4B6A6' }}>
              Contact Us
            </span>
            <h1 style={{ fontSize: 'clamp(44px, 5vw, 72px)', lineHeight: 1.02, color: '#F5EEE2' }}>
              Let&apos;s start a{' '}
              <em className="x3" style={{ color: '#F4B6A6' }}>
                conversation.
              </em>
            </h1>
            <p style={{ color: '#E2C3BC', fontSize: '18px', maxWidth: '480px', lineHeight: 1.6 }}>
              Open to Data Science, Machine Learning, and AI opportunities, collaborations, or a quick chat.
            </p>
          </div>

          <div>
            <form
              onSubmit={handleSubmit}
              className="card"
              style={{
                background: '#FFFFFF',
                color: '#1A0D10',
                padding: '32px',
                borderRadius: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                boxShadow: '0 24px 48px rgba(26, 13, 16, 0.28)',
              }}
            >
            <div className="m" style={{ color: '#7A1530' }}>
              Send a message
            </div>
            <h2 style={{ fontSize: '40px' }}>Drop a note</h2>

            <div>
              <label htmlFor="contact-name" style={{ display: 'block', fontWeight: 600, fontSize: '13px', marginBottom: '6px' }}>
                Your Name
              </label>
              <input
                id="contact-name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="John Doe"
                style={{
                  width: '100%',
                  height: '44px',
                  padding: '0 14px',
                  borderRadius: '8px',
                  border: '1px solid #BBAE97',
                  background: '#fff',
                  fontFamily: 'inherit',
                  fontSize: '15px',
                }}
              />
            </div>

            <div>
              <label htmlFor="contact-email" style={{ display: 'block', fontWeight: 600, fontSize: '13px', marginBottom: '6px' }}>
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                style={{
                  width: '100%',
                  height: '44px',
                  padding: '0 14px',
                  borderRadius: '8px',
                  border: '1px solid #BBAE97',
                  background: '#fff',
                  fontFamily: 'inherit',
                  fontSize: '15px',
                }}
              />
            </div>

            <div>
              <label htmlFor="contact-message" style={{ display: 'block', fontWeight: 600, fontSize: '13px', marginBottom: '6px' }}>
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the role, project, or collaboration..."
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  borderRadius: '8px',
                  border: '1px solid #BBAE97',
                  background: '#fff',
                  fontFamily: 'inherit',
                  fontSize: '15px',
                  resize: 'vertical',
                }}
              />
            </div>

            {sendError && (
              <div
                role="alert"
                style={{
                  padding: '12px 16px',
                  borderRadius: '8px',
                  background: '#FDECEC',
                  color: '#B3261E',
                  fontSize: '14px',
                  fontWeight: 600,
                }}
              >
                {sendError}
              </div>
            )}

            <button
              type="submit"
              className="btn"
              disabled={sending}
              style={{
                background: '#7A1530',
                color: '#fff',
                border: 0,
                cursor: 'pointer',
                alignSelf: 'flex-start',
              }}
            >
              {sending ? 'Sending...' : 'Send Message'}
            </button>

            <div
              style={{
                marginTop: '8px',
                paddingTop: '18px',
                borderTop: '1px solid #E4DAC9',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                flexWrap: 'wrap',
              }}
            >
              <a
                href={settings.email || 'mailto:sayyedsoheb145@gmail.com'}
                aria-label="Email"
                title="Email (sayyedsoheb145@gmail.com)"
                style={iconBtnStyle}
                onClick={() => trackContactClick('email')}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 6h16v12H4zM4 7l8 6 8-6" />
                </svg>
              </a>
              <a
                href={settings.linkedin || 'https://www.linkedin.com'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                style={iconBtnStyle}
                onClick={() => trackContactClick('linkedin')}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href={settings.github || 'https://github.com/sayyed-mohd-soheb'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                style={iconBtnStyle}
                onClick={() => trackContactClick('github')}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 00-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 00-.1 3.2A4.6 4.6 0 004 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
                </svg>
              </a>
              <a
                href={settings.instagram || 'https://www.instagram.com/sayyedshoaib0786'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram (@sayyedshoaib0786)"
                style={iconBtnStyle}
                onClick={() => trackContactClick('instagram')}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>
              <a
                href={`tel:+91${phoneDigits}`}
                aria-label="Phone"
                title={`Phone (${settings.phone || '9892490365'})`}
                style={iconBtnStyle}
                onClick={() => trackContactClick('phone')}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
              </a>
            </div>
            </form>
          </div>
        </div>
      </main>

      <Footer settings={settings} />

      {submitted && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-success-title"
          onClick={() => setSubmitted(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 110,
            background: 'rgba(26, 13, 16, 0.62)',
            WebkitBackdropFilter: 'blur(5px)',
            backdropFilter: 'blur(5px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '430px',
              background: '#FBF8F2',
              color: '#1A0D10',
              borderRadius: '18px',
              border: '1px solid rgba(244, 182, 166, 0.55)',
              boxShadow: '0 28px 64px rgba(18, 6, 9, 0.45)',
              padding: '36px 28px 32px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '14px',
            }}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setSubmitted(false)}
              style={{
                position: 'absolute',
                top: '14px',
                right: '14px',
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                border: '1px solid #DCD1BE',
                background: '#F3EDE2',
                color: '#4A383C',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
            <div
              style={{
                width: '54px',
                height: '54px',
                borderRadius: '50%',
                background: '#7A1530',
                color: '#F5EEE2',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 10px 24px rgba(122, 21, 48, 0.28)',
              }}
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
            <span className="m" style={{ color: '#7A1530' }}>
              Confirmation
            </span>
            <h2 id="contact-success-title" style={{ fontSize: '36px', lineHeight: 1.05, margin: 0 }}>
              Message Sent
            </h2>
            <p style={{ margin: 0, color: '#4A383C', fontSize: '15px', lineHeight: 1.6 }}>
              Thanks for reaching out! Your message has been noted. You can also email directly at{' '}
              <a href="mailto:sayyedsoheb145@gmail.com" style={{ color: '#7A1530', fontWeight: 600 }}>
                sayyedsoheb145@gmail.com
              </a>
              .
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
