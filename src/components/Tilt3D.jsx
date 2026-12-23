import React, { useRef, useState } from 'react';

/**
 * Interactive 3D perspective tilt wrapper with dynamic cursor-tracking glare sheen.
 */
export default function Tilt3D({
  children,
  className = '',
  style = {},
  maxTilt = 10,
  glare = true,
}) {
  const ref = useRef(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)');
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * maxTilt * 1.6;
    const ry = (px - 0.5) * maxTilt * 1.6;
    setTransform(`perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(8px)`);
    if (glare) {
      setGlarePos({ x: px * 100, y: py * 100, opacity: 0.28 });
    }
  };

  const handleLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)');
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={ref}
      className={`tilt3d ${className}`}
      style={{
        ...style,
        transform,
        transition: glarePos.opacity > 0 ? 'transform 0.12s ease-out' : 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
      {glare && (
        <span
          className="tilt3d__glare"
          aria-hidden="true"
          style={{
            opacity: glarePos.opacity,
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.65), transparent 62%)`,
          }}
        />
      )}
    </div>
  );
}
