import { useEffect, useRef, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Generate Fibonacci sphere points for uniform 3D sphere distribution
const POINT_COUNT = 72;
const PHI = Math.PI * (3 - Math.sqrt(5)); // Golden angle in radians

const SPHERE_VERTICES = Array.from({ length: POINT_COUNT }, (_, i) => {
  const y = 1 - (i / (POINT_COUNT - 1)) * 2; // -1 to 1
  const radius = Math.sqrt(Math.max(0, 1 - y * y));
  const theta = PHI * i;
  return {
    x: Math.cos(theta) * radius,
    y,
    z: Math.sin(theta) * radius,
    phase: Math.random() * Math.PI * 2,
    size: 2.2 + Math.random() * 1.6,
  };
});

// Precompute 3D edges between adjacent vertices (threshold distance ~0.58)
const SPHERE_EDGES = [];
for (let i = 0; i < SPHERE_VERTICES.length; i++) {
  for (let j = i + 1; j < SPHERE_VERTICES.length; j++) {
    const a = SPHERE_VERTICES[i];
    const b = SPHERE_VERTICES[j];
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    const dz = a.z - b.z;
    const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (dist < 0.58) {
      SPHERE_EDGES.push([i, j, dist]);
    }
  }
}

// 2 Tilted Orbital Rings in 3D
const RING_1_POINTS = 60;
const RING_2_POINTS = 60;

export default function HeroAI3DModel() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const reducedMotion = useReducedMotion();

  // Rotation physics state
  const stateRef = useRef({
    rotX: 0.22,
    rotY: 0.35,
    rotZ: 0.08,
    velX: 0.0018,
    velY: 0.0035,
    lastMouseX: 0,
    lastMouseY: 0,
    isDragging: false,
    orbitPhase1: 0,
    orbitPhase2: 0,
  });

  const handlePointerDown = (e) => {
    stateRef.current.isDragging = true;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    stateRef.current.lastMouseX = clientX;
    stateRef.current.lastMouseY = clientY;
  };

  const handlePointerMove = useCallback((e) => {
    if (!stateRef.current.isDragging) return;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const dx = clientX - stateRef.current.lastMouseX;
    const dy = clientY - stateRef.current.lastMouseY;

    stateRef.current.velY = dx * 0.004;
    stateRef.current.velX = dy * 0.004;
    stateRef.current.rotY += dx * 0.008;
    stateRef.current.rotX += dy * 0.008;

    stateRef.current.lastMouseX = clientX;
    stateRef.current.lastMouseY = clientY;
  }, []);

  const handlePointerUp = useCallback(() => {
    stateRef.current.isDragging = false;
  }, []);

  useEffect(() => {
    const handleGlobalMove = (e) => {
      if (stateRef.current.isDragging) {
        handlePointerMove(e);
      }
    };
    const handleGlobalUp = () => {
      if (stateRef.current.isDragging) {
        handlePointerUp();
      }
    };

    window.addEventListener('mousemove', handleGlobalMove);
    window.addEventListener('mouseup', handleGlobalUp);
    window.addEventListener('touchmove', handleGlobalMove, { passive: true });
    window.addEventListener('touchend', handleGlobalUp);

    return () => {
      window.removeEventListener('mousemove', handleGlobalMove);
      window.removeEventListener('mouseup', handleGlobalUp);
      window.removeEventListener('touchmove', handleGlobalMove);
      window.removeEventListener('touchend', handleGlobalUp);
    };
  }, [handlePointerMove, handlePointerUp]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight || width;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const observer = new ResizeObserver(resize);
    if (canvas.parentElement) observer.observe(canvas.parentElement);

    // Main 3D Render Loop
    let time = 0;
    const render = () => {
      time += 0.016;
      const state = stateRef.current;

      // Inertia & Auto-Rotation
      if (!state.isDragging && !reducedMotion) {
        state.rotY += state.velY;
        state.rotX += state.velX;

        // Damping towards natural gentle spin
        state.velY = state.velY * 0.95 + 0.0028 * 0.05;
        state.velX = state.velX * 0.95 + 0.001 * 0.05;
      }

      state.orbitPhase1 += 0.015;
      state.orbitPhase2 += 0.011;

      // Clear transparent canvas (ZERO background color)
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      // Responsive sphere radius
      const sphereRadius = Math.min(width, height) * 0.35;
      const cameraDistance = 3.2;

      // 3D Rotation Matrix Trigonometry
      const cosY = Math.cos(state.rotY);
      const sinY = Math.sin(state.rotY);
      const cosX = Math.cos(state.rotX);
      const sinX = Math.sin(state.rotX);
      const cosZ = Math.cos(state.rotZ);
      const sinZ = Math.sin(state.rotZ);

      const project = (x, y, z) => {
        // Rotate Y
        const x1 = x * cosY + z * sinY;
        const z1 = -x * sinY + z * cosY;
        // Rotate X
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        // Rotate Z
        const x3 = x1 * cosZ - y2 * sinZ;
        const y3 = x1 * sinZ + y2 * cosZ;

        // Perspective Projection
        const pz = z2;
        const scale = cameraDistance / (cameraDistance + pz);
        const px = cx + x3 * sphereRadius * scale;
        const py = cy + y3 * sphereRadius * scale;

        return { px, py, pz, scale };
      };

      // Project all sphere vertices
      const projected = SPHERE_VERTICES.map((v) => {
        const p = project(v.x, v.y, v.z);
        return { ...p, size: v.size, phase: v.phase };
      });

      // 1. BACK ORBITAL RINGS & BACK EDGES (pz < 0)
      // Tilted Orbital Ring 1
      const ring1Points = [];
      const ring1AngleZ = 0.45;
      for (let i = 0; i <= RING_1_POINTS; i++) {
        const a = (i / RING_1_POINTS) * Math.PI * 2;
        const rx = Math.cos(a) * 1.32;
        const ry = Math.sin(a) * 1.32 * Math.sin(ring1AngleZ);
        const rz = Math.sin(a) * 1.32 * Math.cos(ring1AngleZ);
        const p = project(rx, ry, rz);
        ring1Points.push(p);
      }

      // Tilted Orbital Ring 2 (Counter-tilted)
      const ring2Points = [];
      const ring2AngleZ = -0.55;
      for (let i = 0; i <= RING_2_POINTS; i++) {
        const a = (i / RING_2_POINTS) * Math.PI * 2;
        const rx = Math.cos(a) * 1.25;
        const ry = Math.sin(a) * 1.25 * Math.sin(ring2AngleZ);
        const rz = Math.sin(a) * 1.25 * Math.cos(ring2AngleZ);
        const p = project(rx, ry, rz);
        ring2Points.push(p);
      }

      // Draw Ring Back Segments
      ctx.lineWidth = 1.1;
      for (let i = 0; i < ring1Points.length - 1; i++) {
        const p1 = ring1Points[i];
        const p2 = ring1Points[i + 1];
        if (p1.pz < 0 || p2.pz < 0) {
          ctx.beginPath();
          ctx.moveTo(p1.px, p1.py);
          ctx.lineTo(p2.px, p2.py);
          ctx.strokeStyle = 'rgba(249, 115, 22, 0.12)';
          ctx.stroke();
        }
      }

      for (let i = 0; i < ring2Points.length - 1; i++) {
        const p1 = ring2Points[i];
        const p2 = ring2Points[i + 1];
        if (p1.pz < 0 || p2.pz < 0) {
          ctx.beginPath();
          ctx.moveTo(p1.px, p1.py);
          ctx.lineTo(p2.px, p2.py);
          ctx.strokeStyle = 'rgba(23, 59, 87, 0.14)';
          ctx.stroke();
        }
      }

      // Draw Back Edges (pz < 0)
      for (let k = 0; k < SPHERE_EDGES.length; k++) {
        const [i, j] = SPHERE_EDGES[k];
        const a = projected[i];
        const b = projected[j];
        const avgZ = (a.pz + b.pz) / 2;
        if (avgZ < 0) {
          const alpha = Math.max(0.04, 0.22 * (1 + avgZ));
          ctx.beginPath();
          ctx.moveTo(a.px, a.py);
          ctx.lineTo(b.px, b.py);
          ctx.strokeStyle = `rgba(23, 59, 87, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      // Draw Back Nodes (pz < 0)
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        if (p.pz < 0) {
          const alpha = Math.max(0.12, 0.4 * (1 + p.pz));
          const r = p.size * p.scale * 0.75;
          ctx.beginPath();
          ctx.arc(p.px, p.py, Math.max(1, r), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(23, 59, 87, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      // 2. CENTRAL GLOWING AI CORE (Positioned in Center of Sphere)
      const corePulse = 1 + Math.sin(time * 2.4) * 0.08;
      const coreRadius = sphereRadius * 0.46 * corePulse;

      // Radiant Warm Orange Core Glow
      const glowGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreRadius);
      glowGrad.addColorStop(0, 'rgba(249, 115, 22, 0.55)');
      glowGrad.addColorStop(0.35, 'rgba(249, 115, 22, 0.28)');
      glowGrad.addColorStop(0.7, 'rgba(234, 88, 12, 0.09)');
      glowGrad.addColorStop(1, 'rgba(249, 115, 22, 0)');

      ctx.beginPath();
      ctx.arc(cx, cy, coreRadius, 0, Math.PI * 2);
      ctx.fillStyle = glowGrad;
      ctx.fill();

      // Inner Ambient Core Sphere
      const innerGrad = ctx.createRadialGradient(
        cx - coreRadius * 0.15,
        cy - coreRadius * 0.15,
        0,
        cx,
        cy,
        coreRadius * 0.55
      );
      innerGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      innerGrad.addColorStop(0.25, 'rgba(254, 215, 170, 0.8)');
      innerGrad.addColorStop(0.65, 'rgba(249, 115, 22, 0.4)');
      innerGrad.addColorStop(1, 'rgba(11, 31, 51, 0.05)');

      ctx.beginPath();
      ctx.arc(cx, cy, coreRadius * 0.48, 0, Math.PI * 2);
      ctx.fillStyle = innerGrad;
      ctx.fill();

      // Bold Central "AI" Monogram
      ctx.save();
      const fontSize = Math.max(22, Math.round(sphereRadius * 0.28));
      ctx.font = `900 ${fontSize}px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // Neon Orange Shadow
      ctx.shadowColor = '#F97316';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText('AI', cx, cy - 2);

      // Second crisp pass for contrast against light hero background
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#0B1F33';
      ctx.fillText('AI', cx, cy - 2);
      ctx.restore();

      // 3 Floating Core Pills: RAG · LLMs · CRM
      const pillY = cy + coreRadius * 0.46;
      const pillGap = Math.max(34, sphereRadius * 0.32);
      const pills = [
        { label: 'RAG', offset: -pillGap },
        { label: 'LLMs', offset: 0 },
        { label: 'CRM', offset: pillGap },
      ];

      pills.forEach(({ label, offset }) => {
        const px = cx + offset;
        const py = pillY;
        const pw = Math.max(30, sphereRadius * 0.26);
        const ph = Math.max(16, sphereRadius * 0.13);

        ctx.save();
        // Pill dark glass backdrop
        ctx.beginPath();
        ctx.roundRect(px - pw / 2, py - ph / 2, pw, ph, ph / 2);
        ctx.fillStyle = 'rgba(11, 31, 51, 0.92)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(249, 115, 22, 0.5)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Pill text
        const pillFontSize = Math.max(8.5, Math.round(ph * 0.58));
        ctx.font = `700 ${pillFontSize}px "JetBrains Mono", monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#FAF7F2';
        ctx.fillText(label, px, py + 0.5);
        ctx.restore();
      });

      // 3. FRONT EDGES & FRONT NODES (pz >= 0)
      for (let k = 0; k < SPHERE_EDGES.length; k++) {
        const [i, j] = SPHERE_EDGES[k];
        const a = projected[i];
        const b = projected[j];
        const avgZ = (a.pz + b.pz) / 2;
        if (avgZ >= 0) {
          const alpha = 0.28 + 0.62 * avgZ;
          ctx.beginPath();
          ctx.moveTo(a.px, a.py);
          ctx.lineTo(b.px, b.py);
          ctx.strokeStyle = `rgba(249, 115, 22, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.0 + avgZ * 1.4;
          ctx.stroke();
        }
      }

      // Draw Front Nodes (pz >= 0) with Radiant Orange Glow
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        if (p.pz >= 0) {
          const alpha = 0.45 + 0.55 * p.pz;
          const nodePulse = 1 + Math.sin(time * 3 + p.phase) * 0.22;
          const r = p.size * p.scale * 1.15 * nodePulse;

          // Outer halo
          ctx.beginPath();
          ctx.arc(p.px, p.py, r * 2.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(249, 115, 22, ${(alpha * 0.24).toFixed(3)})`;
          ctx.fill();

          // Core node
          ctx.beginPath();
          ctx.arc(p.px, p.py, r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(249, 115, 22, ${alpha.toFixed(3)})`;
          ctx.fill();

          // Specular highlight on node top
          ctx.beginPath();
          ctx.arc(p.px - r * 0.25, p.py - r * 0.25, r * 0.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${(alpha * 0.95).toFixed(3)})`;
          ctx.fill();
        }
      }

      // Draw Ring Front Segments (pz >= 0)
      for (let i = 0; i < ring1Points.length - 1; i++) {
        const p1 = ring1Points[i];
        const p2 = ring1Points[i + 1];
        if (p1.pz >= 0 || p2.pz >= 0) {
          ctx.beginPath();
          ctx.moveTo(p1.px, p1.py);
          ctx.lineTo(p2.px, p2.py);
          ctx.strokeStyle = 'rgba(249, 115, 22, 0.65)';
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }
      }

      for (let i = 0; i < ring2Points.length - 1; i++) {
        const p1 = ring2Points[i];
        const p2 = ring2Points[i + 1];
        if (p1.pz >= 0 || p2.pz >= 0) {
          ctx.beginPath();
          ctx.moveTo(p1.px, p1.py);
          ctx.lineTo(p2.px, p2.py);
          ctx.strokeStyle = 'rgba(23, 59, 87, 0.45)';
          ctx.lineWidth = 1.3;
          ctx.stroke();
        }
      }

      // Orbiting Satellites on Rings
      const sat1Angle = state.orbitPhase1;
      const sat1X = Math.cos(sat1Angle) * 1.32;
      const sat1Y = Math.sin(sat1Angle) * 1.32 * Math.sin(ring1AngleZ);
      const sat1Z = Math.sin(sat1Angle) * 1.32 * Math.cos(ring1AngleZ);
      const sat1P = project(sat1X, sat1Y, sat1Z);

      ctx.beginPath();
      ctx.arc(sat1P.px, sat1P.py, 4.5 * sat1P.scale, 0, Math.PI * 2);
      ctx.fillStyle = '#F97316';
      ctx.shadowColor = '#F97316';
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.shadowBlur = 0;

      const sat2Angle = state.orbitPhase2;
      const sat2X = Math.cos(sat2Angle) * 1.25;
      const sat2Y = Math.sin(sat2Angle) * 1.25 * Math.sin(ring2AngleZ);
      const sat2Z = Math.sin(sat2Angle) * 1.25 * Math.cos(ring2AngleZ);
      const sat2P = project(sat2X, sat2Y, sat2Z);

      ctx.beginPath();
      ctx.arc(sat2P.px, sat2P.py, 3.8 * sat2P.scale, 0, Math.PI * 2);
      ctx.fillStyle = '#0B1F33';
      ctx.fill();

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full max-w-[360px] sm:max-w-[460px] lg:max-w-[530px] select-none touch-pan-y"
    >
      {/* Interactive 3D Canvas Box (1:1 Ratio, Transparent, Responsive) */}
      <div
        onMouseDown={handlePointerDown}
        onTouchStart={handlePointerDown}
        className="relative mx-auto aspect-square w-full cursor-grab active:cursor-grabbing"
      >
        <canvas
          ref={canvasRef}
          aria-label="Interactive 3D AI Neural Constellation Sphere"
          className="h-full w-full block"
        />

        {/* TOP STATUS BADGE: AI AGENTS · LIVE (From Reference Image) */}
        <motion.div
          animate={reducedMotion ? undefined : { y: [0, -4, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-1 left-2 sm:top-2 sm:left-4 z-20"
        >
          <div className="flex items-center gap-2 rounded-full border border-[#173B57]/15 bg-white/95 px-3 py-1 sm:px-3.5 sm:py-1.5 shadow-[0_8px_20px_rgba(11,31,51,0.08)] backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-mono text-[9px] sm:text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#0B1F33]">
              AI AGENTS · LIVE
            </span>
          </div>
        </motion.div>

        {/* BOTTOM HELPER: DRAG TO SPIN HINT */}
        <div className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 z-20">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1F33]/8 px-2.5 py-0.5 font-mono text-[9px] font-semibold text-[#173B57]/70 backdrop-blur-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
            DRAG 360° TO SPIN
          </span>
        </div>

        {/* DESKTOP/TABLET FLOATING HUD CARD: RETRIEVAL PIPELINE (Top Right) */}
        <motion.div
          animate={reducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
          className="pointer-events-none hidden md:block absolute -top-1 -right-3 z-20 w-[170px] lg:w-[190px]"
        >
          <div className="rounded-2xl border border-[#173B57]/15 bg-white/95 p-3 shadow-[0_12px_28px_rgba(11,31,51,0.12)] backdrop-blur-md">
            <div className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#F97316] mb-2 flex items-center justify-between">
              <span>RETRIEVAL PIPELINE</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" />
            </div>
            <ul className="space-y-1.5 text-[10px] text-[#173B57] font-medium">
              <li className="flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-[#F97316]" />
                <span>Understand intent</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-[#F97316]" />
                <span>Knowledge vector search</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-[#F97316]" />
                <span>Synthesize answer</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-emerald-500" />
                <span>Live CRM sync</span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* DESKTOP/TABLET FLOATING HUD CARD: GRIT ASSISTANT (Bottom Left) */}
        <motion.div
          animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="pointer-events-none hidden md:block absolute -bottom-2 -left-4 z-20 w-[190px] lg:w-[215px]"
        >
          <div className="rounded-2xl border border-[#173B57]/15 bg-white/95 p-3 shadow-[0_12px_32px_rgba(11,31,51,0.14)] backdrop-blur-md">
            <div className="flex items-center gap-1.5 mb-2">
              <div className="flex h-4 w-4 items-center justify-center rounded-md bg-[#F97316] text-[10px] font-bold text-white">
                +
              </div>
              <span className="font-display text-[10.5px] font-bold text-[#0B1F33]">
                GRIT Assistant
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="rounded-lg bg-[#FAF7F2] p-1.5 text-[9.5px] text-[#173B57]">
                Do you integrate with HubSpot?
              </div>
              <div className="rounded-lg bg-gradient-to-r from-[#F97316] to-[#EA580C] p-1.5 text-[9.5px] font-medium text-white shadow-xs">
                Yes! Real-time sync with chat history.
              </div>
            </div>
          </div>
        </motion.div>

        {/* DESKTOP/TABLET FLOATING HUD CARD: LEADS CAPTURED (Bottom Right) */}
        <motion.div
          animate={reducedMotion ? undefined : { y: [0, 4, 0] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
          className="pointer-events-none hidden lg:block absolute bottom-3 -right-3 z-20 w-[155px]"
        >
          <div className="rounded-2xl border border-[#173B57]/15 bg-[#0B1F33] p-3 shadow-[0_14px_30px_rgba(11,31,51,0.22)]">
            <div className="font-mono text-[8.5px] font-bold uppercase tracking-[0.14em] text-white/70 mb-1">
              LEADS CAPTURED
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-lg font-extrabold text-white">
                1,384
              </span>
              <span className="font-mono text-[10px] font-bold text-emerald-400">
                +18%
              </span>
            </div>
            {/* Mini Sparkline SVG */}
            <svg
              className="mt-1 h-5 w-full overflow-visible"
              viewBox="0 0 100 24"
              fill="none"
            >
              <path
                d="M0 18 Q 20 20, 35 12 T 70 8 T 100 2"
                stroke="#F97316"
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M0 18 Q 20 20, 35 12 T 70 8 T 100 2 L 100 24 L 0 24 Z"
                fill="url(#sparkGrad)"
                opacity="0.3"
              />
              <defs>
                <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F97316" />
                  <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
