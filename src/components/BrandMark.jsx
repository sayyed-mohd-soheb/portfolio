export default function BrandMark({ variant = 'light' }) {
  const isLight = variant === 'light';
  const primary = isLight ? '#F5EEE2' : '#4A0E1C';
  const accent = isLight ? '#F4B6A6' : '#7A1530';
  const subtext = isLight ? '#E2C3BC' : '#6A565A';

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '12px',
        lineHeight: 1,
      }}
    >
      <svg
        width="54"
        height="54"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        shapeRendering="geometricPrecision"
        aria-hidden="true"
        style={{ flex: 'none' }}
      >
        {/* Orbital swoosh */}
        <path
          d="M10 44C18 57 45 57 55 37C59 29 56 19 48 14"
          stroke={accent}
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.95"
        />
        {/* 4-point spark star */}
        <path
          d="M52 9L53.6 13.4L58 15L53.6 16.6L52 21L50.4 16.6L46 15L50.4 13.4Z"
          fill={accent}
        />

        {/* Graduation cap on top-left of S */}
        <polygon points="22,7 36,12.5 22,18 8,12.5" fill={accent} />
        <path
          d="M14 15.5V20.2C14 22.1 18 23.5 22 23.5C26 23.5 30 22.1 30 20.2V15.5"
          stroke={primary}
          strokeWidth="1.7"
          strokeLinejoin="round"
          fill="none"
        />
        <line x1="34" y1="13" x2="34" y2="21.5" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="34" cy="22.2" r="1.7" fill={accent} />

        {/* Stylized S */}
        <path
          d="M36.5 22.5C36.5 19.3 31.8 17.8 27 17.8C21.8 17.8 18.2 20.3 18.2 23.8C18.2 27.8 22.4 29.4 27.6 30.6C33.2 31.9 37.2 33.6 37.2 38C37.2 42.3 32.6 45.2 26.8 45.2C21 45.2 17.2 42.7 16.8 39"
          stroke={primary}
          strokeWidth="4.8"
          strokeLinecap="round"
          fill="none"
        />

        {/* Circuit traces */}
        <path d="M8.5 31.5H15M8.5 37.5H13.5" stroke={accent} strokeWidth="2" strokeLinecap="round" />
        <circle cx="7.5" cy="31.5" r="2.1" fill={accent} />
        <circle cx="7.5" cy="37.5" r="2.1" fill={accent} />

        {/* Data Science bar chart */}
        <rect x="41" y="34" width="3.8" height="9.5" rx="1.2" fill={accent} />
        <rect x="46.5" y="28.5" width="3.8" height="15" rx="1.2" fill={primary} />
        <rect x="52" y="23" width="3.8" height="20.5" rx="1.2" fill={accent} />
      </svg>

      <span style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
        <span
          style={{
            fontFamily: "'Instrument Serif',serif",
            fontSize: '23px',
            letterSpacing: '0.03em',
            color: primary,
            fontWeight: 400,
          }}
        >
          SAYYED SOHEB
        </span>
        <span
          style={{
            fontFamily: "'IBM Plex Mono',monospace",
            fontSize: '9.5px',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: subtext,
          }}
        >
          Data Science Enthusiast
        </span>
      </span>
    </span>
  );
}
