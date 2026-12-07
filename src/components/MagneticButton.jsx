import React, { useRef } from 'react';
import { Link } from 'react-router-dom';

/**
 * MagneticButton:
 * Pill button/link with subtle clamped magnetic pull (max 6px) and crisp vertical text-swap on hover.
 */
export default function MagneticButton({
  to,
  href,
  onClick,
  className = 'btn btn-primary',
  children,
  icon,
  style,
  ...rest
}) {
  const ref = useRef(null);

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = Math.max(-6, Math.min(6, (e.clientX - (rect.left + rect.width / 2)) * 0.22));
    const dy = Math.max(-5, Math.min(5, (e.clientY - (rect.top + rect.height / 2)) * 0.22));
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handlePointerLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = '';
  };

  const inner = (
    <>
      <span className="btn-swap-wrap">
        <span className="btn-swap-line">{children}</span>
        <span className="btn-swap-line btn-swap-line--clone" aria-hidden="true">
          {children}
        </span>
      </span>
      {icon && <span className="btn-icon-shift">{icon}</span>}
    </>
  );

  const sharedProps = {
    ref,
    className: `${className} btn-magnetic`,
    style,
    onPointerMove: handlePointerMove,
    onPointerLeave: handlePointerLeave,
    ...rest,
  };

  if (to) {
    return (
      <Link to={to} {...sharedProps}>
        {inner}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} {...sharedProps}>
        {inner}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} {...sharedProps}>
      {inner}
    </button>
  );
}
