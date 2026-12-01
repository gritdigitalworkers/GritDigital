import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

/**
 * Subtle ambient architectural constellation backdrop for the Hero section.
 * Adapts live between warm-cream Light Mode and deep-navy Dark Mode.
 */
export function HeroNetworkCanvas() {
  const canvasRef = useRef(null);
  const { isDark } = useTheme();
  const isDarkRef = useRef(isDark);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const nodes = [
      { rx: 0.08, ry: 0.16, vx: 0.00005, vy: 0.00004, accent: true },
      { rx: 0.2, ry: 0.12, vx: -0.00004, vy: 0.00005, accent: false },
      { rx: 0.34, ry: 0.2, vx: 0.00004, vy: -0.00004, accent: false },
      { rx: 0.48, ry: 0.11, vx: -0.00005, vy: 0.00004, accent: true },
      { rx: 0.64, ry: 0.14, vx: 0.00004, vy: 0.00004, accent: false },
      { rx: 0.82, ry: 0.18, vx: -0.00004, vy: -0.00003, accent: true },
      { rx: 0.92, ry: 0.34, vx: -0.00004, vy: 0.00004, accent: false },
      { rx: 0.12, ry: 0.48, vx: 0.00004, vy: -0.00004, accent: false },
      { rx: 0.28, ry: 0.68, vx: -0.00004, vy: 0.00004, accent: true },
      { rx: 0.14, ry: 0.84, vx: 0.00005, vy: -0.00004, accent: false },
      { rx: 0.42, ry: 0.86, vx: -0.00004, vy: -0.00003, accent: false },
      { rx: 0.74, ry: 0.86, vx: 0.00004, vy: -0.00004, accent: true },
      { rx: 0.9, ry: 0.78, vx: -0.00004, vy: -0.00004, accent: false },
    ];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.rx += n.vx;
          n.ry += n.vy;
          if (n.rx < 0.04 || n.rx > 0.96) n.vx *= -1;
          if (n.ry < 0.05 || n.ry > 0.95) n.vy *= -1;
        }
      }

      const dark = isDarkRef.current;
      const maxDist = Math.max(200, Math.min(width * 0.22, 290));
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        const ax = a.rx * width;
        const ay = a.ry * height;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const bx = b.rx * width;
          const by = b.ry * height;
          const dist = Math.hypot(ax - bx, ay - by);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (dark ? 0.16 : 0.11);
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.strokeStyle = dark
              ? `rgba(148, 197, 255, ${alpha.toFixed(3)})`
              : `rgba(23, 59, 87, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.beginPath();
        ctx.arc(n.rx * width, n.ry * height, n.accent ? 2.2 : 1.4, 0, Math.PI * 2);
        ctx.fillStyle = n.accent
          ? dark
            ? 'rgba(249, 115, 22, 0.75)'
            : 'rgba(249, 115, 22, 0.55)'
          : dark
            ? 'rgba(148, 197, 255, 0.38)'
            : 'rgba(23, 59, 87, 0.26)';
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
