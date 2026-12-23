import React, { useEffect, useState, useRef } from 'react';

/**
 * Global liquid-glass click reflection effect at cursor coordinates.
 * Renders a brief refracting glass lens with a diagonal specular sheen sweep,
 * crisp prism rings, and micro-glints. Respects reduced motion.
 */
export default function ClickFx() {
  const [bursts, setBursts] = useState([]);
  const idRef = useRef(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleClick = (e) => {
      const id = ++idRef.current;
      const x = e.clientX;
      const y = e.clientY;
      setBursts((prev) => [...prev.slice(-5), { id, x, y }]);

      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 820);
    };

    window.addEventListener('pointerdown', handleClick, { passive: true });
    return () => window.removeEventListener('pointerdown', handleClick);
  }, []);

  if (bursts.length === 0) return null;

  return (
    <div className="click-fx-layer" aria-hidden="true">
      {bursts.map((b) => (
        <div
          key={b.id}
          className="click-burst"
          style={{ left: b.x, top: b.y }}
        >
          <span className="click-glass-orb">
            <span className="click-glass-sheen" />
          </span>
          <span className="click-ring" />
          <span className="click-ring click-ring--delay" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <span
              key={deg}
              className="click-spark"
              style={{ '--deg': `${deg}deg` }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
