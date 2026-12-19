import { useEffect, useId, useRef, useState } from 'react';

export default function BotLogo({ inline = false, headerMobile = false }) {
  const uid = useId().replace(/:/g, '');
  const shellId = `botShell-${uid}`;
  const visorId = `botVisor-${uid}`;
  const accentId = `botAccent-${uid}`;

  const containerRef = useRef(null);
  const targetOffset = useRef({ x: 0, y: 0 });
  const currentOffset = useRef({ x: 0, y: 0 });
  const [eyes, setEyes] = useState({ x: 0, y: 0 });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return undefined;

    let rafId = null;

    const handlePointerMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const maxDist = Math.max(window.innerWidth, window.innerHeight) * 0.45 || 400;
      const normX = Math.max(-1, Math.min(1, dx / maxDist));
      const normY = Math.max(-1, Math.min(1, dy / maxDist));
      targetOffset.current = { x: normX, y: normY };
    };

    const animate = () => {
      const lerp = 0.16;
      const nextX =
        currentOffset.current.x + (targetOffset.current.x - currentOffset.current.x) * lerp;
      const nextY =
        currentOffset.current.y + (targetOffset.current.y - currentOffset.current.y) * lerp;

      if (
        Math.abs(nextX - currentOffset.current.x) > 0.001 ||
        Math.abs(nextY - currentOffset.current.y) > 0.001
      ) {
        currentOffset.current = { x: nextX, y: nextY };
        setEyes({ x: nextX, y: nextY });
      }
      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [isOpen]);

  const pupilX = eyes.x * 3.4;
  const pupilY = eyes.y * 2.6;
  const tiltY = eyes.x * 14;
  const tiltX = -eyes.y * 12;

  const sizePx = inline ? 38 : headerMobile ? 36 : 46;

  const botVisual = (
    <div
      style={{
        width: `${sizePx}px`,
        height: `${sizePx}px`,
        position: 'relative',
        transformStyle: 'preserve-3d',
        transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
        transition: 'transform 80ms linear',
        filter: 'drop-shadow(0 6px 10px rgba(0, 0, 0, 0.45))',
      }}
    >
      <svg
        width={sizePx}
        height={sizePx}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={shellId} cx="35%" cy="25%" r="75%">
            <stop offset="0%" stopColor="#F9F4EA" />
            <stop offset="65%" stopColor="#E4DAC9" />
            <stop offset="100%" stopColor="#BBAE97" />
          </radialGradient>
          <linearGradient id={visorId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2A0810" />
            <stop offset="100%" stopColor="#120609" />
          </linearGradient>
          <linearGradient id={accentId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F4B6A6" />
            <stop offset="100%" stopColor="#7A1530" />
          </linearGradient>
        </defs>

        {/* Floating pill arms */}
        <rect x="3" y="34" width="7" height="16" rx="3.5" fill={`url(#${shellId})`} />
        <rect x="54" y="34" width="7" height="16" rx="3.5" fill={`url(#${shellId})`} />

        {/* Rose-gold ear accents & antenna */}
        <rect x="8" y="21" width="6" height="12" rx="3" fill={`url(#${accentId})`} />
        <rect x="50" y="21" width="6" height="12" rx="3" fill={`url(#${accentId})`} />
        <line x1="32" y1="6" x2="32" y2="12" stroke="#F4B6A6" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="32" cy="5" r="3" fill="#F4B6A6" />

        {/* 3D Cream torso with burgundy chest bar */}
        <rect x="17" y="44" width="30" height="14" rx="7" fill={`url(#${shellId})`} />
        <rect x="24" y="48" width="16" height="5" rx="2.5" fill="#7A1530" opacity="0.85" />

        {/* 3D Cream head shell */}
        <rect
          x="12"
          y="11"
          width="40"
          height="34"
          rx="15"
          fill={`url(#${shellId})`}
          stroke="#F5EEE2"
          strokeWidth="1"
        />

        {/* Glossy dark visor */}
        <rect
          x="16.5"
          y="16.5"
          width="31"
          height="22"
          rx="9"
          fill={`url(#${visorId})`}
          stroke="#7A1530"
          strokeWidth="1.2"
        />

        {/* Specular highlight arc */}
        <path
          d="M21 20.5 C26 18.5, 36 18.5, 42 20"
          stroke="rgba(245, 238, 226, 0.25)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Cursor-tracking eyes & smile */}
        <g transform={`translate(${pupilX.toFixed(2)}, ${pupilY.toFixed(2)})`}>
          <ellipse cx="25.5" cy="26.5" rx="3.2" ry="3.8" fill="#F4B6A6" />
          <ellipse cx="38.5" cy="26.5" rx="3.2" ry="3.8" fill="#F4B6A6" />
          <circle cx="24.5" cy="25.3" r="1" fill="#FFF8F4" />
          <circle cx="37.5" cy="25.3" r="1" fill="#FFF8F4" />
          <path
            d="M28.5 32.5 Q32 35 35.5 32.5"
            stroke="#F4B6A6"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      </svg>
    </div>
  );

  if (inline) {
    return (
      <div
        ref={containerRef}
        style={{
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          border: '1px solid rgba(244, 182, 166, 0.42)',
          background: 'rgba(74, 14, 28, 0.92)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          perspective: '400px',
          flex: 'none',
        }}
      >
        {botVisual}
      </div>
    );
  }

  if (headerMobile) {
    return (
      <div ref={containerRef} style={{ position: 'relative' }}>
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="AI Assistant — Upcoming"
          aria-expanded={isOpen}
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            border: '1px solid rgba(244, 182, 166, 0.42)',
            background: 'rgba(74, 14, 28, 0.92)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            perspective: '400px',
            padding: 0,
          }}
        >
          {botVisual}
        </button>

        {isOpen && (
          <div
            role="dialog"
            aria-label="AI Assistant Status"
            style={{
              position: 'fixed',
              top: '88px',
              right: '16px',
              background: '#1A0D10',
              color: '#F5EEE2',
              border: '1px solid rgba(244, 182, 166, 0.45)',
              borderRadius: '14px',
              padding: '16px 20px',
              width: 'min(280px, calc(100vw - 32px))',
              boxShadow: '0 20px 44px rgba(0, 0, 0, 0.45)',
              zIndex: 75,
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span
                className="m"
                style={{ color: '#F4B6A6', fontSize: '10px', letterSpacing: '0.14em' }}
              >
                AI Assistant
              </span>
              <button
                type="button"
                aria-label="Close AI Assistant popup"
                onClick={() => setIsOpen(false)}
                style={{
                  background: 'transparent',
                  border: 0,
                  color: '#E2C3BC',
                  cursor: 'pointer',
                  fontSize: '16px',
                  lineHeight: 1,
                }}
              >
                ×
              </button>
            </div>
            <div
              style={{
                fontFamily: "'Instrument Serif',serif",
                fontSize: '26px',
                lineHeight: 1.05,
              }}
            >
              Upcoming
            </div>
            <p style={{ color: '#E2C3BC', fontSize: '13px', margin: 0 }}>
              Interactive portfolio assistant is coming soon.
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 60,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '12px',
      }}
    >
      {isOpen && (
        <div
          role="dialog"
          aria-label="AI Assistant Status"
          style={{
            background: '#1A0D10',
            color: '#F5EEE2',
            border: '1px solid rgba(244, 182, 166, 0.45)',
            borderRadius: '14px',
            padding: '16px 20px',
            minWidth: '210px',
            boxShadow: '0 20px 44px rgba(0, 0, 0, 0.4)',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
          }}
        >
          <span
            className="m"
            style={{ color: '#F4B6A6', fontSize: '10px', letterSpacing: '0.14em' }}
          >
            AI Assistant
          </span>
          <div
            style={{
              fontFamily: "'Instrument Serif',serif",
              fontSize: '28px',
              lineHeight: 1.05,
            }}
          >
            Upcoming
          </div>
          <p style={{ color: '#E2C3BC', fontSize: '13px', margin: 0 }}>
            Interactive portfolio assistant is coming soon.
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="AI Assistant — Upcoming"
        aria-expanded={isOpen}
        style={{
          width: '62px',
          height: '62px',
          borderRadius: '50%',
          border: '1px solid rgba(244, 182, 166, 0.42)',
          background: 'rgba(74, 14, 28, 0.92)',
          WebkitBackdropFilter: 'blur(10px)',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 14px 32px rgba(26, 13, 16, 0.45)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          perspective: '400px',
          padding: 0,
        }}
      >
        {botVisual}
      </button>
    </div>
  );
}
