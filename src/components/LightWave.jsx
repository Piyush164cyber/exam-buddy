import React, { useEffect, useRef } from 'react';

/**
 * Ambient Cursor & Scroll Light Wave Effect.
 * - Soft indigo-cyan light aura smoothly glides behind the cursor (GPU transform, zero React re-renders).
 * - Luminous horizontal light wave band sweeps gently across the screen while scrolling, fading when idle.
 * - Respects prefers-reduced-motion and is pointer-events: none.
 */
export default function LightWave() {
  const cursorRef = useRef(null);
  const trailRef = useRef(null);
  const scrollWaveRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const target = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.4 };
    const pos = { x: target.x, y: target.y };
    const trail = { x: target.x, y: target.y };
    let cursorVisible = false;
    let scrollTimer = 0;
    let lastScrollY = window.scrollY || 0;
    let rafId = 0;

    const onPointerMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!cursorVisible) {
        cursorVisible = true;
        if (cursorRef.current) cursorRef.current.style.opacity = '1';
        if (trailRef.current) trailRef.current.style.opacity = '0.8';
      }
    };

    const onPointerLeave = () => {
      cursorVisible = false;
      if (cursorRef.current) cursorRef.current.style.opacity = '0';
      if (trailRef.current) trailRef.current.style.opacity = '0';
    };

    const onScroll = () => {
      const wave = scrollWaveRef.current;
      if (!wave) return;

      const currentY = window.scrollY || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, currentY / maxScroll));
      const direction = currentY >= lastScrollY ? 1 : -1;
      lastScrollY = currentY;

      wave.style.opacity = '1';
      wave.style.transform = `translate3d(0, ${(progress * 88 - 8).toFixed(1)}vh, 0) scaleY(${direction > 0 ? 1 : -1})`;

      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        if (scrollWaveRef.current) {
          scrollWaveRef.current.style.opacity = '0';
        }
      }, 420);
    };

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.14;
      pos.y += (target.y - pos.y) * 0.14;
      trail.x += (pos.x - trail.x) * 0.075;
      trail.y += (pos.y - trail.y) * 0.075;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
      }
      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${trail.x.toFixed(1)}px, ${trail.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(scrollTimer);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="light-wave-layer" aria-hidden="true">
      <div ref={trailRef} className="light-wave-trail" />
      <div ref={cursorRef} className="light-wave-cursor" />
      <div ref={scrollWaveRef} className="light-wave-scroll" />
    </div>
  );
}
