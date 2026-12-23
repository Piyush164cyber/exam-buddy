import React from 'react';

export function LogoMark({ size = 36 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      style={{
        flexShrink: 0,
        filter: 'drop-shadow(0 0 12px rgba(45, 212, 191, 0.32))',
      }}
    >
      <defs>
        <linearGradient id="ebGlassBg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#194F3E" />
          <stop offset="55%" stopColor="#0A241D" />
          <stop offset="100%" stopColor="#061411" />
        </linearGradient>
        <linearGradient id="ebGlassRim" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.68" />
          <stop offset="45%" stopColor="#6EE7B7" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0.28" />
        </linearGradient>
        <linearGradient id="ebMarkStroke" x1="16" y1="12" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A7F3D0" />
          <stop offset="50%" stopColor="#2DD4BF" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
        <radialGradient id="ebSheen" cx="22%" cy="14%" r="60%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.30" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="64" height="64" rx="16" fill="url(#ebGlassBg)" stroke="url(#ebGlassRim)" strokeWidth="1.6" />
      <rect width="64" height="64" rx="16" fill="url(#ebSheen)" />
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="14"
        stroke="#FFFFFF"
        strokeOpacity="0.14"
        strokeWidth="1"
      />
      <path
        d="M12 24.5L32 16L52 24.5V43.5L32 35L12 43.5V24.5Z"
        stroke="#ECFDF5"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M32 16V48" stroke="url(#ebMarkStroke)" strokeWidth="2.6" strokeLinecap="round" />
      <path
        d="M18 28.5L32 22.5L46 28.5"
        stroke="url(#ebMarkStroke)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M32 8.5L35.8 12.3L32 16.1L28.2 12.3L32 8.5Z" fill="#5EEAD4" />
    </svg>
  );
}

export default function Logo({ compact = false }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.78rem',
        lineHeight: 1,
      }}
    >
      <LogoMark size={compact ? 32 : 38} />
      <span style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: compact ? '0.95rem' : '1.06rem',
            fontWeight: 800,
            letterSpacing: '0.07em',
            background: 'linear-gradient(135deg, #FFFFFF 12%, #A7F3D0 72%, #5EEAD4 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          EXAM BUDDY
        </span>
        {!compact && (
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.54rem',
              fontWeight: 600,
              letterSpacing: '0.22em',
              color: '#6EE7B7',
              opacity: 0.85,
              textTransform: 'uppercase',
            }}
          >
            DU PYQ ARCHIVE
          </span>
        )}
      </span>
    </span>
  );
}
