import React, { useEffect, useRef } from 'react';

/**
 * Signature Hero Moment: "Production Blueprint Mesh"
 * Crisp architectural node field in BuildersForce Navy (#0A192F) & Blue (#2563EB).
 * - Responds to pointer proximity with gentle magnetic alignment and vector links
 * - Click / tap fires a clean blue signal pulse across connected nodes
 * - Auto-pauses when scrolled out of view or when tab is hidden
 * - Renders a crisp static architectural frame under prefers-reduced-motion
 */
export default function BlueprintCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = null;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let nodes = [];
    let pulses = [];
    let frameCount = 0;

    const pointer = { x: -9999, y: -9999, active: false };

    const initNodes = () => {
      const isMobile = width < 768;
      const count = isMobile ? 28 : 54;
      nodes = Array.from({ length: count }, (_, i) => {
        // Keep central hero text band slightly airier so copy stays razor-sharp
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
        const ring = 0.22 + Math.random() * 0.42;
        const x = width * 0.5 + Math.cos(angle) * width * ring;
        const y = height * 0.5 + Math.sin(angle) * height * ring;
        return {
          x: Math.max(24, Math.min(width - 24, x)),
          y: Math.max(24, Math.min(height - 24, y)),
          baseX: Math.max(24, Math.min(width - 24, x)),
          baseY: Math.max(24, Math.min(height - 24, y)),
          vx: (Math.random() - 0.5) * 0.32,
          vy: (Math.random() - 0.5) * 0.32,
          r: i % 5 === 0 ? 3.2 : 2.1,
          accent: i % 4 === 0,
        };
      });
    };

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
      if (reducedMotion) drawFrame();
    };

    const spawnPulse = (x, y) => {
      pulses.push({ x, y, r: 6, maxR: 260, alpha: 0.45 });
      if (pulses.length > 5) pulses.shift();
    };

    const drawBlueprintGrid = () => {
      const step = width < 768 ? 56 : 72;
      ctx.strokeStyle = 'rgba(10, 25, 47, 0.032)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = step; x < width; x += step) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = step; y < height; y += step) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      drawBlueprintGrid();

      const linkDist = width < 768 ? 115 : 155;
      const pointerDist = 210;

      // Update nodes
      if (!reducedMotion) {
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.x += n.vx;
          n.y += n.vy;

          // Gentle spring back toward home area so distribution stays balanced
          n.vx += (n.baseX - n.x) * 0.00018;
          n.vy += (n.baseY - n.y) * 0.00018;

          // Pointer attraction / subtle orbital tension
          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 18 && dist < pointerDist) {
              const force = (1 - dist / pointerDist) * 0.035;
              n.vx += (dx / dist) * force;
              n.vy += (dy / dist) * force;
            }
          }

          n.vx *= 0.985;
          n.vy *= 0.985;

          if (n.x < 16 || n.x > width - 16) n.vx *= -1;
          if (n.y < 16 || n.y > height - 16) n.vy *= -1;
        }
      }

      // Draw expanding signal pulses
      for (let p = pulses.length - 1; p >= 0; p--) {
        const pulse = pulses[p];
        pulse.r += 4.2;
        pulse.alpha *= 0.965;
        if (pulse.alpha < 0.01 || pulse.r > pulse.maxR) {
          pulses.splice(p, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(pulse.x, pulse.y, pulse.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(37, 99, 235, ${pulse.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      // Draw node-to-node links
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.16;
            const nearPointer =
              pointer.active &&
              Math.hypot((a.x + b.x) * 0.5 - pointer.x, (a.y + b.y) * 0.5 - pointer.y) < pointerDist;
            ctx.strokeStyle = nearPointer
              ? `rgba(37, 99, 235, ${(alpha * 2.1).toFixed(3)})`
              : `rgba(10, 25, 47, ${alpha.toFixed(3)})`;
            ctx.lineWidth = nearPointer ? 1.15 : 0.8;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Link to pointer
        if (pointer.active) {
          const pd = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (pd < pointerDist) {
            const pAlpha = (1 - pd / pointerDist) * 0.28;
            ctx.strokeStyle = `rgba(37, 99, 235, ${pAlpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const nearPointer = pointer.active && Math.hypot(n.x - pointer.x, n.y - pointer.y) < pointerDist;
        ctx.beginPath();
        ctx.arc(n.x, n.y, nearPointer ? n.r + 1.1 : n.r, 0, Math.PI * 2);
        if (n.accent || nearPointer) {
          ctx.fillStyle = nearPointer ? 'rgba(37, 99, 235, 0.85)' : 'rgba(37, 99, 235, 0.42)';
        } else {
          ctx.fillStyle = 'rgba(10, 25, 47, 0.22)';
        }
        ctx.fill();
      }

      // Subtle autonomous signal pulse every ~4.5s
      if (!reducedMotion) {
        frameCount++;
        if (frameCount % 270 === 0 && nodes.length > 0) {
          const pick = nodes[Math.floor(Math.random() * nodes.length)];
          spawnPulse(pick.x, pick.y);
        }
      }
    };

    const tick = () => {
      if (isVisible && !document.hidden) {
        drawFrame();
      }
      rafId = requestAnimationFrame(tick);
    };

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 && pointer.x <= rect.width && pointer.y >= 0 && pointer.y <= rect.height;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleClick = (e) => {
      if (reducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        spawnPulse(x, y);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handleClick, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    if (!reducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handleClick);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-blueprint-canvas" aria-hidden="true" />;
}
