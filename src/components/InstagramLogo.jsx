import React from 'react';

/**
 * Original authentic Instagram gradient icon (SVG).
 */
export default function InstagramLogo({ size = 24 }) {
  const gradId = `ig-grad-${size}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0, display: 'block' }}
    >
      <defs>
        <radialGradient id={gradId} cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill={`url(#${gradId})`} />
      <rect
        x="10.5"
        y="10.5"
        width="27"
        height="27"
        rx="8"
        stroke="#FFFFFF"
        strokeWidth="2.8"
      />
      <circle cx="24" cy="24" r="6.4" stroke="#FFFFFF" strokeWidth="2.8" />
      <circle cx="32.4" cy="15.6" r="1.9" fill="#FFFFFF" />
    </svg>
  );
}
