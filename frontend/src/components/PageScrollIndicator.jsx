import { useState } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from 'framer-motion';

const WAVE_PATH =
  'M 9 4 Q 15.5 17.25, 9 30.5 T 9 57 T 9 83.5 T 9 110 T 9 136.5 T 9 163 T 9 189.5 T 9 216';

const MAX_DEPTH_METERS = 600;

export default function PageScrollIndicator() {
  const [depthMeters, setDepthMeters] = useState(0);

  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    mass: 0.35,
  });

  const waveLength = useTransform(smoothProgress, [0, 1], [0.02, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const meters = Math.round(Math.max(0, Math.min(1, latest)) * MAX_DEPTH_METERS);
    setDepthMeters((prev) => (prev !== meters ? meters : prev));
  });

  return (
    <aside
      aria-hidden="true"
      className="pointer-events-none fixed right-3.5 xl:right-5 top-1/2 z-40 hidden -translate-y-1/2 select-none flex-col items-center gap-3 lg:flex"
    >
      {/* Top Vertical Monospace Label: DEPTH */}
      <span className="font-mono text-[10px] font-medium uppercase tracking-[0.28em] text-[#F97316] [writing-mode:vertical-rl]">
        DEPTH
      </span>

      {/* Vertical Wavy SVG Track */}
      <svg
        className="h-[220px] w-[18px] overflow-visible"
        viewBox="0 0 18 220"
        fill="none"
      >
        {/* Base Track */}
        <path
          d={WAVE_PATH}
          stroke="rgba(23, 59, 87, 0.18)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Active Scroll-Synced Orange Wave */}
        <motion.path
          d={WAVE_PATH}
          stroke="#F97316"
          strokeWidth="2.4"
          strokeLinecap="round"
          style={{ pathLength: waveLength }}
        />
      </svg>

      {/* Bottom Monospace Depth Counter */}
      <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#F97316] tabular-nums whitespace-nowrap">
        {depthMeters} m
      </span>
    </aside>
  );
}
