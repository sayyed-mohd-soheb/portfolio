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
        gap: '10px',
        lineHeight: 1,
      }}
    >
      <svg
        width="42"
        height="42"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Orbital swoosh */}
        <path
          d="M11 43C18 55 44 55 54 37C58 29 55 20 48 15"
          stroke={accent}
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.9"
        />
        {/* 4-point spark star */}
        <path
          d="M52 10L53.4 13.6L57 15L53.4 16.4L52 20L50.6 16.4L47 15L50.6 13.6Z"
          fill={accent}
        />

        {/* Graduation cap on top-left of S */}
        <polygon points="22,8 35,13 22,18 9,13" fill={accent} />
        <path d="M14 15.5V20C14 21.8 18 23.2 22 23.2C26 23.2 30 21.8 30 20V15.5" stroke={primary} strokeWidth="1.4" fill="none" />
        <line x1="33" y1="13.5" x2="33" y2="21" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="33" cy="21.5" r="1.4" fill={accent} />

        {/* Stylized S */}
        <path
          d="M36 22.5C36 19.5 31.5 18 27 18C22 18 18.5 20.4 18.5 23.8C18.5 27.6 22.5 29.2 27.5 30.4C33 31.7 37 33.4 37 37.8C37 42 32.6 44.8 26.8 44.8C21.2 44.8 17.5 42.4 17 39"
          stroke={primary}
          strokeWidth="4.4"
          strokeLinecap="round"
          fill="none"
        />

        {/* Circuit traces */}
        <path d="M9 32H15M9 37H13.5" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="8" cy="32" r="1.8" fill={accent} />
        <circle cx="8" cy="37" r="1.8" fill={accent} />

        {/* Data Science bar chart */}
        <rect x="41" y="34" width="3.5" height="9" rx="1" fill={accent} />
        <rect x="46.5" y="29" width="3.5" height="14" rx="1" fill={primary} />
        <rect x="52" y="24" width="3.5" height="19" rx="1" fill={accent} />
      </svg>

      <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span
          style={{
            fontFamily: "'Instrument Serif',serif",
            fontSize: '21px',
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
            fontSize: '9px',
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
