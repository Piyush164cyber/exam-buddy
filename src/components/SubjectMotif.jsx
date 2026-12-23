import React from 'react';

export default function SubjectMotif({ motif, color = '#7C8CFF', glyph }) {
  switch (motif) {
    case 'organic':
      return (
        <svg viewBox="0 0 120 120" fill="none" className="subject-motif" aria-hidden="true">
          <polygon points="60,18 96,39 96,81 60,102 24,81 24,39" stroke={color} strokeWidth="2.2" strokeOpacity="0.85" />
          <polygon points="60,30 85,45 85,75 60,90 35,75 35,45" stroke="#DCE5F8" strokeWidth="1.2" strokeOpacity="0.35" strokeDasharray="4 4" />
          <circle cx="60" cy="18" r="4" fill={color} />
          <circle cx="96" cy="39" r="3.4" fill="#DCE5F8" />
          <circle cx="96" cy="81" r="4" fill={color} />
          <circle cx="60" cy="102" r="3.4" fill="#DCE5F8" />
          <circle cx="24" cy="81" r="4" fill={color} />
          <circle cx="24" cy="39" r="3.4" fill="#DCE5F8" />
          <line x1="96" y1="81" x2="109" y2="89" stroke="#DCE5F8" strokeOpacity="0.4" strokeWidth="1.6" />
        </svg>
      );

    case 'inorganic':
      return (
        <svg viewBox="0 0 120 120" fill="none" className="subject-motif" aria-hidden="true">
          <rect x="20" y="20" width="80" height="80" rx="8" stroke={color} strokeWidth="1.8" strokeOpacity="0.7" />
          <line x1="20" y1="46" x2="100" y2="46" stroke="#DCE5F8" strokeOpacity="0.28" strokeWidth="1.2" />
          <line x1="20" y1="74" x2="100" y2="74" stroke="#DCE5F8" strokeOpacity="0.28" strokeWidth="1.2" />
          <line x1="46" y1="20" x2="46" y2="100" stroke="#DCE5F8" strokeOpacity="0.28" strokeWidth="1.2" />
          <line x1="74" y1="20" x2="74" y2="100" stroke="#DCE5F8" strokeOpacity="0.28" strokeWidth="1.2" />
          <rect x="46" y="46" width="28" height="28" fill={color} fillOpacity="0.22" />
          <text x="60" y="65" textAnchor="middle" fill="#F2F6FF" fontFamily="JetBrains Mono, monospace" fontSize="13" fontWeight="600">
            Fe
          </text>
        </svg>
      );

    case 'physical':
      return (
        <svg viewBox="0 0 120 120" fill="none" className="subject-motif" aria-hidden="true">
          <line x1="14" y1="96" x2="108" y2="96" stroke="#DCE5F8" strokeOpacity="0.32" strokeWidth="1.5" />
          <line x1="18" y1="16" x2="18" y2="102" stroke="#DCE5F8" strokeOpacity="0.32" strokeWidth="1.5" />
          <path d="M18 88 C 34 38, 52 24, 72 60 S 94 90, 108 32" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M18 68 C 36 88, 56 44, 74 44 S 96 74, 108 58" stroke="#DCE5F8" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="3 4" />
          <text x="84" y="28" fill="#DCE5F8" fontFamily="JetBrains Mono, monospace" fontSize="11" opacity="0.72">
            ΔG
          </text>
        </svg>
      );

    case 'english':
      return (
        <svg viewBox="0 0 120 120" fill="none" className="subject-motif" aria-hidden="true">
          <path d="M18 32 L60 26 L60 94 L18 100 Z" stroke={color} strokeWidth="1.8" strokeOpacity="0.8" />
          <path d="M102 32 L60 26 L60 94 L102 100 Z" stroke={color} strokeWidth="1.8" strokeOpacity="0.8" />
          <line x1="28" y1="48" x2="50" y2="44" stroke="#DCE5F8" strokeOpacity="0.42" strokeWidth="1.3" />
          <line x1="28" y1="60" x2="50" y2="56" stroke="#DCE5F8" strokeOpacity="0.3" strokeWidth="1.3" />
          <line x1="70" y1="44" x2="92" y2="48" stroke="#DCE5F8" strokeOpacity="0.42" strokeWidth="1.3" />
          <line x1="70" y1="56" x2="92" y2="60" stroke="#DCE5F8" strokeOpacity="0.3" strokeWidth="1.3" />
          <text x="60" y="20" textAnchor="middle" fill="#F2F6FF" fontFamily="Instrument Serif, serif" fontStyle="italic" fontSize="16" opacity="0.85">
            “ ”
          </text>
        </svg>
      );

    case 'math':
      return (
        <svg viewBox="0 0 120 120" fill="none" className="subject-motif" aria-hidden="true">
          <polygon points="60,14 102,96 18,96" stroke={color} strokeWidth="2" strokeOpacity="0.85" />
          <line x1="60" y1="14" x2="34" y2="96" stroke="#DCE5F8" strokeOpacity="0.28" strokeWidth="1.2" />
          <line x1="60" y1="14" x2="86" y2="96" stroke="#DCE5F8" strokeOpacity="0.28" strokeWidth="1.2" />
          <line x1="18" y1="42" x2="102" y2="42" stroke="#DCE5F8" strokeOpacity="0.28" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="60" cy="64" r="14" stroke={color} strokeWidth="1.5" strokeOpacity="0.65" />
          <text x="60" y="68" textAnchor="middle" fill="#F2F6FF" fontFamily="Instrument Serif, serif" fontStyle="italic" fontSize="17">
            ∫
          </text>
        </svg>
      );

    case 'vac':
      return (
        <svg viewBox="0 0 120 120" fill="none" className="subject-motif" aria-hidden="true">
          <circle cx="60" cy="60" r="10" fill={color} fillOpacity="0.9" />
          <ellipse cx="60" cy="60" rx="44" ry="18" stroke={color} strokeWidth="1.6" strokeOpacity="0.8" transform="rotate(-24 60 60)" />
          <ellipse cx="60" cy="60" rx="44" ry="18" stroke="#DCE5F8" strokeOpacity="0.38" strokeWidth="1.3" transform="rotate(24 60 60)" />
          <circle cx="96" cy="40" r="4" fill="#38BDF8" />
          <circle cx="24" cy="80" r="3.4" fill={color} />
          <circle cx="78" cy="96" r="3" fill="#DCE5F8" fillOpacity="0.65" />
        </svg>
      );

    case 'hindi-a':
    case 'hindi-b':
    case 'hindi-c': {
      const label = glyph || (motif === 'hindi-a' ? 'A' : motif === 'hindi-b' ? 'B' : 'C');
      return (
        <svg viewBox="0 0 120 120" fill="none" className="subject-motif" aria-hidden="true">
          <circle cx="60" cy="60" r="42" stroke={color} strokeWidth="1.5" strokeOpacity="0.55" />
          <circle cx="60" cy="60" r="30" stroke="#DCE5F8" strokeOpacity="0.24" strokeWidth="1.1" strokeDasharray="3 4" />
          <text
            x="60"
            y="74"
            textAnchor="middle"
            fill={color}
            fontFamily="Instrument Serif, serif"
            fontStyle="italic"
            fontSize="44"
          >
            {label}
          </text>
        </svg>
      );
    }

    default:
      return null;
  }
}
