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
    <div className="r">
      <Navbar monogram={settings?.monogram} />

      <div
        className="hd"
        style={{
          background: '#F5EEE2',
          color: '#1A0D10',
          padding: '148px 72px 40px',
          position: 'relative',
        }}
      >
        <div style={{ maxWidth: '640px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <span className="m" style={{ color: '#7A1530' }}>
            Contact Us
          </span>
          <h1 style={{ fontSize: 'clamp(44px, 5vw, 76px)', lineHeight: 1.02, color: '#1A0D10' }}>
            Let&apos;s start a{' '}
            <em className="x3" style={{ color: '#7A1530' }}>
              conversation.
            </em>
          </h1>
          <p style={{ color: '#4A383C', fontSize: '18px' }}>
            Open to Data Science, Machine Learning, and AI opportunities, collaborations, or a quick chat.
          </p>
        </div>
      </div>

      <main id="main" className="s" style={{ paddingTop: '24px', paddingBottom: '88px' }}>
        <div style={{ maxWidth: '640px', margin: '0 auto' }}>
          <form
            onSubmit={handleSubmit}
            className="card"
            style={{ padding: '32px', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '16px' }}
          >
            <div className="m" style={{ color: '#7A1530' }}>
              Send a message
            </div>
            <h2 style={{ fontSize: '40px' }}>Drop a note</h2>

            {submitted && (
              <div
                role="status"
                style={{
                  padding: '12px 16px',
                  borderRadius: '8px',
                  background: '#DDEBDD',
                  color: '#1E5A32',
                  fontSize: '14px',
                  fontWeight: 600,
                }}
              >
                Thanks for reaching out! Your message has been noted. You can also email directly at sayyedsoheb145@gmail.com.
              </div>
            )}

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
      </main>

      <Footer settings={settings} />
    </div>
  );
}
