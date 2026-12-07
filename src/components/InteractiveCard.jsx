import React, { useRef } from 'react';

/**
 * InteractiveCard:
 * Applies a subtle pointer-tracking radial specular sheen and restrained 3D tilt (max 2.5 deg)
 * purely via DOM CSS custom properties — zero React re-renders per frame.
 * Automatically inert on touch devices and prefers-reduced-motion.
 */
export default function InteractiveCard({ children, className = '', style = {}, tilt = true, ...rest }) {
  const ref = useRef(null);

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);

    if (tilt && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const px = (x / rect.width - 0.5) * 2; // -1..1
      const py = (y / rect.height - 0.5) * 2;
      el.style.setProperty('--rx', `${(-py * 2.4).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${(px * 2.4).toFixed(2)}deg`);
    }
  };

  const handlePointerLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <div
      ref={ref}
      className={`interactive-surface ${className}`}
      style={style}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...rest}
    >
      {children}
    </div>
  );
}
