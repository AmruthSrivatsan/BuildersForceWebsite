import React, { useEffect, useRef, useState } from 'react';

/**
 * AnimatedMetric:
 * Smoothly counts up numeric values (e.g., "100%", "<1%", "5x", "80%") once on viewport entry.
 * Uses tabular-nums to prevent layout jitter and respects prefers-reduced-motion.
 */
export default function AnimatedMetric({ value, className = 'metric-number' }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const match = String(value).match(/^([^0-9]*)(\d+)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setDisplay(value);
      return;
    }

    const [, prefix, numStr, suffix] = match;
    const target = parseInt(numStr, 10);
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const start = performance.now();
          const duration = 950;

          const step = (now) => {
            const t = Math.min(1, (now - start) / duration);
            // expo.out
            const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
            const current = Math.round(eased * target);
            setDisplay(`${prefix}${current}${suffix}`);
            if (t < 1) requestAnimationFrame(step);
          };

          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} className={`${className} tabular-nums`}>
      {display}
    </span>
  );
}
