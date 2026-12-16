import { useEffect, useRef, useState } from 'react';

export default function BotLogo({ monogram = 'S. M.' }) {
  const containerRef = useRef(null);
  const targetOffset = useRef({ x: 0, y: 0 });
  const currentOffset = useRef({ x: 0, y: 0 });
  const [eyes, setEyes] = useState({ x: 0, y: 0 });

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

  const pupilX = eyes.x * 3.4;
  const pupilY = eyes.y * 2.6;
  const tiltY = eyes.x * 14;
  const tiltX = -eyes.y * 12;

  return (
    <a
      href="#top"
      ref={containerRef}
      aria-label={`${monogram} Home`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '12px',
        perspective: '400px',
      }}
    >
      <div
        style={{
          width: '46px',
          height: '46px',
          position: 'relative',
          transformStyle: 'preserve-3d',
          transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
          transition: 'transform 80ms linear',
          filter: 'drop-shadow(0 8px 14px rgba(0, 0, 0, 0.45))',
        }}
      >
        <svg
          width="46"
          height="46"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="botShell" cx="35%" cy="25%" r="75%">
              <stop offset="0%" stopColor="#F9F4EA" />
              <stop offset="65%" stopColor="#E4DAC9" />
              <stop offset="100%" stopColor="#BBAE97" />
            </radialGradient>
            <linearGradient id="botVisor" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2A0810" />
              <stop offset="100%" stopColor="#120609" />
            </linearGradient>
            <linearGradient id="botAccent" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F4B6A6" />
              <stop offset="100%" stopColor="#7A1530" />
            </linearGradient>
          </defs>

          {/* Left & Right floating arms */}
          <rect x="3" y="34" width="7" height="16" rx="3.5" fill="url(#botShell)" />
          <rect x="54" y="34" width="7" height="16" rx="3.5" fill="url(#botShell)" />

          {/* Ear / antenna accents */}
          <rect x="8" y="21" width="6" height="12" rx="3" fill="url(#botAccent)" />
          <rect x="50" y="21" width="6" height="12" rx="3" fill="url(#botAccent)" />
          <line x1="32" y1="6" x2="32" y2="12" stroke="#F4B6A6" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="32" cy="5" r="3" fill="#F4B6A6" />

          {/* Lower rounded 3D body */}
          <rect x="17" y="44" width="30" height="14" rx="7" fill="url(#botShell)" />
          <rect x="24" y="48" width="16" height="5" rx="2.5" fill="#7A1530" opacity="0.85" />

          {/* Main 3D head */}
          <rect
            x="12"
            y="11"
            width="40"
            height="34"
            rx="15"
            fill="url(#botShell)"
            stroke="#F5EEE2"
            strokeWidth="1"
          />

          {/* Dark screen visor */}
          <rect
            x="16.5"
            y="16.5"
            width="31"
            height="22"
            rx="9"
            fill="url(#botVisor)"
            stroke="#7A1530"
            strokeWidth="1.2"
          />

          {/* Subtle visor reflection */}
          <path
            d="M21 20.5 C26 18.5, 36 18.5, 42 20"
            stroke="rgba(245, 238, 226, 0.25)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Cursor-tracking glowing eyes & mouth */}
          <g transform={`translate(${pupilX}, ${pupilY})`}>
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

      <span
        style={{
          fontFamily: "'Instrument Serif',serif",
          fontSize: '30px',
          fontStyle: 'italic',
          lineHeight: 1,
        }}
      >
        {monogram}
      </span>
    </a>
  );
}
