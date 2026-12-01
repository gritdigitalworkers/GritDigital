import { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from 'framer-motion';

const SHOW_THRESHOLD_PX = 320;

/**
 * Generates a seamless, C1-continuous circular sinusoidal wave path
 * matching GritDigital's signature wavy scroll indicator motif.
 * Starts at 12 o'clock and sweeps clockwise so pathLength fills cleanly.
 */
function buildCircularWavePath({
  cx = 32,
  cy = 32,
  radius = 25.5,
  amplitude = 2.4,
  waves = 10,
}) {
  const segments = waves * 4;
  const step = (Math.PI * 2) / segments;

  const sample = (t) => {
    const theta = t - Math.PI / 2;
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);
    const r = radius + amplitude * Math.sin(waves * t);
    const dr = amplitude * waves * Math.cos(waves * t);

    return {
      x: cx + r * cosT,
      y: cy + r * sinT,
      dx: dr * cosT - r * sinT,
      dy: dr * sinT + r * cosT,
    };
  };

  const fmt = (n) => n.toFixed(2);
  const start = sample(0);
  const parts = [`M ${fmt(start.x)} ${fmt(start.y)}`];

  for (let i = 0; i < segments; i++) {
    const p0 = sample(i * step);
    const p1 = sample((i + 1) * step);
    const c1x = p0.x + (step / 3) * p0.dx;
    const c1y = p0.y + (step / 3) * p0.dy;
    const c2x = p1.x - (step / 3) * p1.dx;
    const c2y = p1.y - (step / 3) * p1.dy;
    parts.push(
      `C ${fmt(c1x)} ${fmt(c1y)}, ${fmt(c2x)} ${fmt(c2y)}, ${fmt(p1.x)} ${fmt(p1.y)}`
    );
  }

  return parts.join(' ');
}

const WAVY_RING_PATH = buildCircularWavePath({
  cx: 32,
  cy: 32,
  radius: 25.5,
  amplitude: 2.4,
  waves: 10,
});

export default function BackToTopButton() {
  const [visible, setVisible] = useState(
    () => typeof window !== 'undefined' && window.scrollY > SHOW_THRESHOLD_PX
  );
  const { scrollY, scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.3,
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const shouldShow = latest > SHOW_THRESHOLD_PX;
    setVisible((prev) => (prev !== shouldShow ? shouldShow : prev));
  });

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="back-to-top"
          type="button"
          onClick={handleScrollToTop}
          aria-label="Scroll back to top"
          title="Back to top"
          initial={{ opacity: 0, y: 18, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.85 }}
          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.92 }}
          className="group fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex h-12 w-12 sm:h-[54px] sm:w-[54px] items-center justify-center rounded-full bg-white/95 dark:bg-[#0B1F33]/95 text-[#0B1F33] dark:text-white shadow-[0_12px_28px_-8px_rgba(11,31,51,0.28)] dark:shadow-[0_14px_32px_-8px_rgba(0,0,0,0.65)] ring-1 ring-[#0B1F33]/10 dark:ring-white/15 backdrop-blur-md transition-colors duration-200 hover:bg-[#0B1F33] hover:text-white dark:hover:bg-[#102A45] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F0E6] dark:focus-visible:ring-offset-[#06111D] cursor-pointer"
        >
          {/* Live Wavy Orange Scroll Progress Ring */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            viewBox="0 0 64 64"
            fill="none"
          >
            {/* Subtle Wavy Base Track */}
            <path
              d={WAVY_RING_PATH}
              stroke="currentColor"
              strokeOpacity="0.16"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            {/* Active Scroll-Synced Wavy Orange Ring */}
            <motion.path
              d={WAVY_RING_PATH}
              stroke="#F97316"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ pathLength: smoothProgress }}
            />
          </svg>

          {/* Dual-Arrow Upward Relay Icon */}
          <span
            aria-hidden="true"
            className="relative flex h-5 w-5 items-center justify-center overflow-hidden"
          >
            <svg
              className="h-4 w-4 sm:h-[18px] sm:w-[18px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 19V5" />
              <path d="M5 12l7-7 7 7" />
            </svg>
            <svg
              className="absolute h-4 w-4 sm:h-[18px] sm:w-[18px] translate-y-6 text-[#F97316] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 19V5" />
              <path d="M5 12l7-7 7 7" />
            </svg>
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
