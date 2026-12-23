import React, { useState, useEffect } from 'react';

export function HeroFallbackScene() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 18;
      const ny = (e.clientY / window.innerHeight - 0.5) * -14;
      setTilt({ x: ny, y: nx });
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  return (
    <div className="hero-fallback" aria-hidden="true">
      <div
        className="hero-fallback__stack"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
      >
        <div className="hero-fallback__sheet hero-fallback__sheet--back">
          <span className="mono-label">CHEM-01 // ORGANIC</span>
          <div style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', color: '#4F7CFF' }}>C₆H₆</div>
        </div>
        <div className="hero-fallback__sheet hero-fallback__sheet--mid">
          <span className="mono-label">GE-MATH // CALCULUS</span>
          <div style={{ fontSize: '2.4rem', fontFamily: 'var(--font-display)', color: '#C8D0DF' }}>∫ f(x) dx</div>
        </div>
        <div className="hero-fallback__sheet">
          <span className="mono-label" style={{ color: '#4F7CFF' }}>
            SEMESTER 01 — ARCHIVE
          </span>
          <div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.85rem',
                fontWeight: 700,
                lineHeight: 1.05,
                marginBottom: '0.65rem',
              }}
            >
              EXAM BUDDY
            </div>
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
              Chapter-wise PYQ repository built for Delhi University students.
            </p>
          </div>
          <span className="mono-label">DU // 09 SUBJECTS</span>
        </div>
      </div>
    </div>
  );
}

export class WebGLErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully fall back to non-WebGL visual layer
  }

  render() {
    if (this.state.hasError) {
      return <HeroFallbackScene />;
    }
    return this.props.children;
  }
}

export function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}
