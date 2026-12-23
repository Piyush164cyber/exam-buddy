import React, { useEffect, useState } from 'react';

/**
 * Full-page ambient 3D floating academic elements across every lower section
 * (About, Founder, PYQs, FAQs & Footer) with scroll-driven parallax depth.
 */
export default function Scroll3DElements() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        setScrollY(window.scrollY || 0);
        raf = 0;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  const shift = (speed) => `translate3d(0, ${(scrollY * speed).toFixed(1)}px, 0)`;

  return (
    <div className="scroll-3d-layer" aria-hidden="true">
      {/* === ABOUT ZONE (~24% down) === */}
      <div className="s3d-anchor" style={{ top: '23%', left: '2.5%', transform: shift(-0.045) }}>
        <div className="s3d-cube">
          <span className="s3d-cube__face s3d-cube__front">Δ</span>
          <span className="s3d-cube__face s3d-cube__back">Σ</span>
          <span className="s3d-cube__face s3d-cube__right">π</span>
          <span className="s3d-cube__face s3d-cube__left">∫</span>
          <span className="s3d-cube__face s3d-cube__top" />
          <span className="s3d-cube__face s3d-cube__bottom" />
        </div>
      </div>

      <div className="s3d-anchor" style={{ top: '28%', right: '3%', transform: shift(0.032) }}>
        <div className="s3d-ring-wrap">
          <div className="s3d-ring s3d-ring--outer" />
          <div className="s3d-ring s3d-ring--inner" />
          <div className="s3d-ring-core" />
        </div>
      </div>

      {/* === FOUNDER ZONE (~44% down) === */}
      <div className="s3d-anchor" style={{ top: '43%', right: '4%', transform: shift(-0.038) }}>
        <div className="s3d-card-float">
          <svg viewBox="0 0 80 80" fill="none" width="66" height="66">
            <polygon points="40,10 68,26 68,54 40,70 12,54 12,26" stroke="#10B981" strokeWidth="2.2" />
            <polygon points="40,20 58,31 58,49 40,60 22,49 22,31" stroke="#2DD4BF" strokeOpacity="0.72" strokeWidth="1.4" strokeDasharray="3 3" />
            <circle cx="40" cy="10" r="3.8" fill="#10B981" />
            <circle cx="68" cy="54" r="3.8" fill="#2DD4BF" />
            <circle cx="12" cy="54" r="3.8" fill="#ECFDF5" />
          </svg>
        </div>
      </div>

      <div className="s3d-anchor" style={{ top: '49%', left: '2%', transform: shift(0.028) }}>
        <div className="s3d-medallion s3d-medallion--alt">
          <span>λ</span>
        </div>
      </div>

      {/* === PYQ ZONE (~64% down) === */}
      <div className="s3d-anchor" style={{ top: '63%', left: '2.2%', transform: shift(-0.03) }}>
        <div className="s3d-medallion">
          <span>∫</span>
        </div>
      </div>

      <div className="s3d-anchor" style={{ top: '71%', right: '2.8%', transform: shift(-0.042) }}>
        <div className="s3d-cube s3d-cube--sm">
          <span className="s3d-cube__face s3d-cube__front">C₆</span>
          <span className="s3d-cube__face s3d-cube__back">H₆</span>
          <span className="s3d-cube__face s3d-cube__right">O₂</span>
          <span className="s3d-cube__face s3d-cube__left">N₂</span>
          <span className="s3d-cube__face s3d-cube__top" />
          <span className="s3d-cube__face s3d-cube__bottom" />
        </div>
      </div>

      {/* === FAQ / FEEDBACK ZONE (~84% down) === */}
      <div className="s3d-anchor" style={{ top: '83%', left: '3%', transform: shift(0.024) }}>
        <div className="s3d-ring-wrap s3d-ring-wrap--sm">
          <div className="s3d-ring s3d-ring--outer" />
          <div className="s3d-ring s3d-ring--inner" />
          <span className="s3d-ring-glyph">?</span>
        </div>
      </div>

      <div className="s3d-anchor" style={{ top: '88%', right: '3.5%', transform: shift(-0.028) }}>
        <div className="s3d-card-float s3d-card-float--sm">
          <span className="s3d-serif-glyph">∞</span>
        </div>
      </div>
    </div>
  );
}
