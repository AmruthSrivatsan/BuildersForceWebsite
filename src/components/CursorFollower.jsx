import React, { useEffect, useRef } from 'react';

/**
 * CursorFollower:
 * Replaces the old React-state flashlight halo (which triggered full App re-renders on mousemove)
 * with a zero-re-render RAF loop driving:
 * 1) Subtle brand-blue ambient glow
 * 2) Minimal precision ring on interactive hover (never hides the native cursor)
 * Auto-disabled on touch devices and prefers-reduced-motion.
 */
export default function CursorFollower() {
  const glowRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const glow = glowRef.current;
    const ring = ringRef.current;
    if (!glow || !ring) return;

    const target = { x: -500, y: -500 };
    const pos = { x: -500, y: -500 };
    let scale = 1;
    let targetScale = 1;
    let visible = false;
    let rafId = null;

    const onPointerMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        visible = true;
        pos.x = e.clientX;
        pos.y = e.clientY;
        glow.style.opacity = '1';
        ring.style.opacity = '1';
      }
      const interactive = e.target.closest('a, button, [role="tab"], input, textarea');
      targetScale = interactive ? 1.8 : 1;
      ring.dataset.active = interactive ? 'true' : 'false';
    };

    const onPointerLeave = () => {
      visible = false;
      glow.style.opacity = '0';
      ring.style.opacity = '0';
    };

    const tick = () => {
      if (!document.hidden && visible) {
        pos.x += (target.x - pos.x) * 0.16;
        pos.y += (target.y - pos.y) * 0.16;
        scale += (targetScale - scale) * 0.16;

        glow.style.transform = `translate3d(${pos.x - 220}px, ${pos.y - 220}px, 0)`;
        ring.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  return (
    <>
      <div ref={glowRef} className="ambient-pointer-glow" aria-hidden="true" />
      <div ref={ringRef} className="precision-cursor-ring" aria-hidden="true" />
    </>
  );
}
