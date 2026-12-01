import { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
} from 'framer-motion';
import { PROCESS_STEPS } from '../data/agencyData';
import { SECTION_REVEAL } from '../data/motionVariants';

const AUTO_CYCLE_MS = 4600;

const STAGE_DETAILS = [
  {
    phase: 'PHASE 01 · DISCOVER',
    deliverables: ['Workflow Mapping', 'Tool Audit', 'High-ROI Use Cases'],
    statusLabel: 'DISCOVERY SCAN ACTIVE',
  },
  {
    phase: 'PHASE 02 · DESIGN',
    deliverables: ['AI Solution Blueprint', 'Human Hand-Off Rules', 'Itemized Scope'],
    statusLabel: 'ARCHITECTURE READY',
  },
  {
    phase: 'PHASE 03 · BUILD',
    deliverables: ['Agent Configuration', 'CRM & API Sync', 'Real-Data Testing'],
    statusLabel: 'AI PIPELINE LIVE',
  },
  {
    phase: 'PHASE 04 · LAUNCH & IMPROVE',
    deliverables: ['Smooth Go-Live', 'Live Monitoring', 'Ongoing Refinement'],
    statusLabel: 'AI ENGINE ACTIVE',
  },
];

/**
 * 01: 360° Rotating AI Audit Radar Scanner
 */
function DiscoveryRadarVisual({ reducedMotion }) {
  return (
    <svg viewBox="0 0 220 220" className="w-full h-full" aria-hidden="true">
      <defs>
        <radialGradient id="radarSweepGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F97316" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="radarBeam" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F97316" stopOpacity="0" />
          <stop offset="100%" stopColor="#F97316" stopOpacity="0.7" />
        </linearGradient>
      </defs>

      {/* Concentric Radar Rings */}
      {[32, 60, 88].map((r, i) => (
        <circle
          key={r}
          cx="110"
          cy="110"
          r={r}
          fill="none"
          stroke={i === 2 ? 'rgba(250,247,242,0.16)' : 'rgba(249,115,22,0.22)'}
          strokeWidth="1"
          strokeDasharray={i === 1 ? '4 5' : undefined}
        />
      ))}

      {/* Crosshair Axes */}
      <line x1="110" y1="16" x2="110" y2="204" stroke="rgba(250,247,242,0.08)" strokeWidth="1" />
      <line x1="16" y1="110" x2="204" y2="110" stroke="rgba(250,247,242,0.08)" strokeWidth="1" />

      {/* Rotating Radar Sweep Wedge */}
      <motion.g
        style={{ transformOrigin: '110px 110px' }}
        animate={reducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
      >
        <path
          d="M110 110 L110 22 A88 88 0 0 1 186 66 Z"
          fill="url(#radarSweepGrad)"
        />
        <line
          x1="110"
          y1="110"
          x2="110"
          y2="22"
          stroke="#F97316"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </motion.g>

      {/* Detected Opportunity Blips */}
      {[
        { cx: 148, cy: 66, delay: 0.4, label: 'AI' },
        { cx: 74, cy: 144, delay: 1.8, label: 'OPS' },
        { cx: 158, cy: 138, delay: 3.1, label: 'ROI' },
      ].map((blip) => (
        <g key={blip.label}>
          {!reducedMotion && (
            <motion.circle
              cx={blip.cx}
              cy={blip.cy}
              r="5"
              fill="none"
              stroke="#F97316"
              strokeWidth="1.5"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: [0.6, 2.5], opacity: [0.95, 0] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                delay: blip.delay,
                ease: 'easeOut',
              }}
              style={{ transformOrigin: `${blip.cx}px ${blip.cy}px` }}
            />
          )}
          <circle cx={blip.cx} cy={blip.cy} r="4" fill="#FAF7F2" stroke="#F97316" strokeWidth="2" />
          <text
            x={blip.cx + 9}
            y={blip.cy + 3}
            fill="#FAF7F2"
            fontSize="8.5"
            fontFamily="monospace"
            fontWeight="700"
            opacity="0.85"
          >
            {blip.label}
          </text>
        </g>
      ))}

      {/* Core Hub */}
      <circle cx="110" cy="110" r="8" fill="#0B1F33" stroke="#F97316" strokeWidth="2.5" />
      <circle cx="110" cy="110" r="3" fill="#FAF7F2" />
    </svg>
  );
}

/**
 * 02: Floating 3D Isometric System Architecture Layers
 */
function ArchitectureStackVisual({ reducedMotion }) {
  const layers = [
    { yOffset: 0, label: 'UI / UX', stroke: '#F97316', fill: 'rgba(249,115,22,0.16)', delay: 0 },
    { yOffset: 42, label: 'API MESH', stroke: 'rgba(250,247,242,0.55)', fill: 'rgba(250,247,242,0.09)', delay: 0.35 },
    { yOffset: 84, label: 'VECTOR DB', stroke: 'rgba(249,115,22,0.5)', fill: 'rgba(23,59,87,0.45)', delay: 0.7 },
  ];

  return (
    <svg viewBox="0 0 220 220" className="w-full h-full" aria-hidden="true">
      {/* Vertical Signal Conduit Lines */}
      {[82, 110, 138].map((x, idx) => (
        <g key={x}>
          <line
            x1={x}
            y1="52"
            x2={x}
            y2="178"
            stroke="rgba(250,247,242,0.14)"
            strokeWidth="1.2"
            strokeDasharray="3 4"
          />
          {!reducedMotion && (
            <motion.circle
              cx={x}
              r="3"
              fill={idx === 1 ? '#F97316' : '#FAF7F2'}
              animate={{ cy: [176, 56], opacity: [0, 1, 1, 0] }}
              transition={{
                duration: 2.1,
                repeat: Infinity,
                delay: idx * 0.6,
                ease: 'easeInOut',
              }}
            />
          )}
        </g>
      ))}

      {/* 3 Breathing Isometric Planes */}
      {layers.map((layer, idx) => (
        <motion.g
          key={layer.label}
          animate={
            reducedMotion
              ? undefined
              : { y: [0, -7, 0] }
          }
          transition={{
            duration: 3.2,
            repeat: Infinity,
            delay: layer.delay,
            ease: 'easeInOut',
          }}
        >
          <polygon
            points={`110,${34 + layer.yOffset} 182,${62 + layer.yOffset} 110,${90 + layer.yOffset} 38,${62 + layer.yOffset}`}
            fill={layer.fill}
            stroke={layer.stroke}
            strokeWidth={idx === 0 ? '2' : '1.4'}
          />
          {/* Subtle inner wireframe detail on top plane */}
          {idx === 0 && (
            <>
              <line x1="86" y1="58" x2="122" y2="44" stroke="#FAF7F2" strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />
              <line x1="96" y1="68" x2="138" y2="52" stroke="#F97316" strokeWidth="1.8" strokeLinecap="round" />
            </>
          )}
          <text
            x="110"
            y={66 + layer.yOffset}
            textAnchor="middle"
            fill="#FAF7F2"
            fontSize="8.5"
            fontFamily="monospace"
            fontWeight="700"
            letterSpacing="1"
            opacity={idx === 0 ? '0' : '0.85'}
          >
            {layer.label}
          </text>
        </motion.g>
      ))}
    </svg>
  );
}

/**
 * 03: Live Firing AI Neural Network & Code Pipeline
 */
function NeuralTrainingVisual({ reducedMotion }) {
  const inputs = [
    { x: 38, y: 60 },
    { x: 38, y: 110 },
    { x: 38, y: 160 },
  ];
  const hidden = [
    { x: 110, y: 46 },
    { x: 110, y: 88 },
    { x: 110, y: 132 },
    { x: 110, y: 174 },
  ];
  const outputs = [
    { x: 182, y: 82 },
    { x: 182, y: 138 },
  ];

  const activePaths = [
    { d: 'M38 60 C74 60, 74 46, 110 46', delay: 0 },
    { d: 'M38 110 C74 110, 74 88, 110 88', delay: 0.45 },
    { d: 'M38 160 C74 160, 74 132, 110 132', delay: 0.9 },
    { d: 'M110 46 C146 46, 146 82, 182 82', delay: 0.35 },
    { d: 'M110 88 C146 88, 146 82, 182 82', delay: 0.8 },
    { d: 'M110 132 C146 132, 146 138, 182 138', delay: 1.25 },
    { d: 'M110 174 C146 174, 146 138, 182 138', delay: 1.6 },
  ];

  return (
    <svg viewBox="0 0 220 220" className="w-full h-full" aria-hidden="true">
      {/* Static Faint Neural Mesh */}
      {inputs.map((a, i) =>
        hidden.map((b, j) => (
          <path
            key={`ih-${i}-${j}`}
            d={`M${a.x} ${a.y} C74 ${a.y}, 74 ${b.y}, ${b.x} ${b.y}`}
            fill="none"
            stroke="rgba(250,247,242,0.1)"
            strokeWidth="1"
          />
        ))
      )}
      {hidden.map((a, i) =>
        outputs.map((b, j) => (
          <path
            key={`ho-${i}-${j}`}
            d={`M${a.x} ${a.y} C146 ${a.y}, 146 ${b.y}, ${b.x} ${b.y}`}
            fill="none"
            stroke="rgba(250,247,242,0.1)"
            strokeWidth="1"
          />
        ))
      )}

      {/* Animated Firing Synapses */}
      {activePaths.map((syn, idx) => (
        <motion.path
          key={idx}
          d={syn.d}
          fill="none"
          stroke={idx % 2 === 0 ? '#F97316' : '#FAF7F2'}
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0.25, pathOffset: 0, opacity: 0 }}
          animate={
            reducedMotion
              ? { pathLength: 1, opacity: 0.65 }
              : {
                  pathOffset: [0, 1],
                  opacity: [0, 0.95, 0.95, 0],
                }
          }
          transition={{
            duration: 1.8,
            repeat: Infinity,
            delay: syn.delay,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Layer Nodes */}
      {inputs.map((n, i) => (
        <circle key={`in-${i}`} cx={n.x} cy={n.y} r="6" fill="#0B1F33" stroke="#FAF7F2" strokeWidth="2" />
      ))}

      {hidden.map((n, i) => (
        <motion.circle
          key={`hid-${i}`}
          cx={n.x}
          cy={n.y}
          r="7"
          fill="#0B1F33"
          stroke="#F97316"
          strokeWidth="2.2"
          animate={
            reducedMotion
              ? undefined
              : { scale: [1, 1.22, 1] }
          }
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.35,
            ease: 'easeInOut',
          }}
          style={{ transformOrigin: `${n.x}px ${n.y}px` }}
        />
      ))}

      {outputs.map((n, i) => (
        <g key={`out-${i}`}>
          <circle cx={n.x} cy={n.y} r="9" fill="rgba(249,115,22,0.22)" />
          <circle cx={n.x} cy={n.y} r="5.5" fill="#F97316" stroke="#FAF7F2" strokeWidth="1.8" />
        </g>
      ))}
    </svg>
  );
}

/**
 * 04: Exponential Launch, Technical SEO & Growth Trajectory
 */
function ScaleTrajectoryVisual({ reducedMotion }) {
  return (
    <svg viewBox="0 0 220 220" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="scaleAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F97316" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Architectural Grid Lines */}
      {[56, 98, 140, 182].map((y) => (
        <line
          key={y}
          x1="24"
          y1={y}
          x2="196"
          y2={y}
          stroke="rgba(250,247,242,0.09)"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
      ))}

      {/* Rising Telemetry Bars */}
      {[
        { x: 34, h: 24, delay: 0.1 },
        { x: 64, h: 42, delay: 0.2 },
        { x: 94, h: 64, delay: 0.3 },
        { x: 124, h: 92, delay: 0.4 },
        { x: 154, h: 122, delay: 0.5 },
      ].map((bar, idx) => (
        <motion.rect
          key={bar.x}
          x={bar.x}
          y={182 - bar.h}
          width="16"
          height={bar.h}
          rx="4"
          fill={idx === 4 ? 'rgba(249,115,22,0.32)' : 'rgba(250,247,242,0.08)'}
          stroke={idx === 4 ? 'rgba(249,115,22,0.65)' : 'rgba(250,247,242,0.15)'}
          strokeWidth="1"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.65, delay: bar.delay, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: `${bar.x + 8}px 182px` }}
        />
      ))}

      {/* Glowing Area Fill under Curve */}
      <motion.path
        d="M28 172 C72 164, 118 128, 186 44 L186 182 L28 182 Z"
        fill="url(#scaleAreaGrad)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.25 }}
      />

      {/* Exponential Growth Curve Drawing Itself */}
      <motion.path
        d="M28 172 C72 164, 118 128, 186 44"
        fill="none"
        stroke="#F97316"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Pulsing Peak Launch Beacon */}
      {!reducedMotion && (
        <motion.circle
          cx="186"
          cy="44"
          r="8"
          fill="none"
          stroke="#F97316"
          strokeWidth="2"
          animate={{ scale: [0.8, 2.3], opacity: [0.9, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
          style={{ transformOrigin: '186px 44px' }}
        />
      )}
      <circle cx="186" cy="44" r="6" fill="#FAF7F2" stroke="#F97316" strokeWidth="3" />

      {/* Live Peak Tag */}
      <g transform="translate(132, 22)">
        <rect width="58" height="19" rx="9.5" fill="#F97316" />
        <text
          x="29"
          y="12.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="8.5"
          fontFamily="monospace"
          fontWeight="800"
        >
          99.9% UP
        </text>
      </g>
    </svg>
  );
}

function StageVisualCanvas({ index, reducedMotion }) {
  if (index === 0) return <DiscoveryRadarVisual reducedMotion={reducedMotion} />;
  if (index === 1) return <ArchitectureStackVisual reducedMotion={reducedMotion} />;
  if (index === 2) return <NeuralTrainingVisual reducedMotion={reducedMotion} />;
  return <ScaleTrajectoryVisual reducedMotion={reducedMotion} />;
}

export default function ProcessSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.2 });
  const reducedMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isHoveringDeck, setIsHoveringDeck] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);

  const isPaused = isHoveringDeck || isUserPaused || Boolean(reducedMotion);

  // Smooth autonomous stage progression when visible and not hovered
  useEffect(() => {
    if (!isInView || isPaused) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, AUTO_CYCLE_MS);

    return () => window.clearInterval(timer);
  }, [isInView, isPaused]);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative scroll-mt-16 py-16 sm:py-24 lg:py-28 bg-[#FAF7F2] dark:bg-[#081523] text-[#0B1F33] dark:text-slate-100 border-t border-[#173B57]/15 dark:border-white/10 overflow-hidden transition-colors duration-300"
    >
      {/* Subtle Architectural Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-light-grid opacity-45"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 lg:pr-14 xl:pr-12">
        {/* Section Header */}
        <motion.div
          {...SECTION_REVEAL}
          className="mx-auto max-w-3xl text-center space-y-3.5"
        >
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" />
            <span>4-STEP ENGINEERING PROCESS</span>
          </div>
          <h2 className="font-display text-[1.9rem] leading-[1.15] font-extrabold text-[#0B1F33] dark:text-white sm:text-4xl lg:text-5xl">
            How We Turn Ideas Into{' '}
            <span className="text-[#F97316]">Scalable Systems</span>
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-[#173B57] dark:text-slate-300 leading-relaxed">
            A disciplined four-stage engineering cadence from AI audit and architecture to zero-downtime deployment.
          </p>
        </motion.div>

        {/* ============================================================
            DESKTOP (lg+): FLUID HORIZONTAL EXPANDING KINETIC DECK
            3 Crisp Architectural Blades + 1 Expanded Deep Navy Stage
           ============================================================ */}
        <div
          onMouseEnter={() => setIsHoveringDeck(true)}
          onMouseLeave={() => setIsHoveringDeck(false)}
          className="hidden lg:flex mt-12 xl:mt-14 h-[430px] xl:h-[450px] gap-4 items-stretch"
        >
          {PROCESS_STEPS.map((item, idx) => {
            const isActive = activeIndex === idx;
            const detail = STAGE_DETAILS[idx];

            return (
              <motion.article
                key={item.step}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                animate={{
                  flexGrow: isActive ? 3.8 : 1,
                }}
                transition={{
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ flexBasis: 0 }}
                className={`group relative overflow-hidden rounded-3xl border cursor-pointer transition-colors duration-500 ${
                  isActive
                    ? 'bg-[#0B1F33] border-[#F97316]/60 text-white shadow-[0_30px_70px_-20px_rgba(11,31,51,0.45)]'
                    : 'bg-white dark:bg-[#0D2136] border-[#173B57]/15 dark:border-white/12 text-[#0B1F33] dark:text-slate-100 hover:border-[#F97316]/50 hover:shadow-[0_18px_40px_-18px_rgba(249,115,22,0.22)]'
                }`}
              >
                {/* EXPANDED DEEP NAVY STAGE VIEW */}
                <AnimatePresence mode="wait">
                  {isActive ? (
                    <motion.div
                      key={`expanded-${item.step}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.32 }}
                      className="relative h-full w-full p-6 xl:p-8 flex items-center justify-between gap-4 xl:gap-6"
                    >
                      {/* Ambient Deep Navy Blueprint Grid & Orange Glow */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-15"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-[#F97316]/20 blur-3xl"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-24 -left-16 h-60 w-60 rounded-full bg-[#173B57]/60 blur-3xl"
                      />

                      {/* Off-White Diagonal Sweep Sheen on Open */}
                      {!reducedMotion && (
                        <motion.span
                          aria-hidden="true"
                          initial={{ x: '-130%' }}
                          animate={{ x: '260%' }}
                          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-[#FAF7F2]/12 to-transparent"
                        />
                      )}

                      {/* Left Column: Stage Details & Deliverables */}
                      <div className="relative z-10 flex h-full flex-1 min-w-0 flex-col justify-between">
                        <div className="space-y-4">
                          {/* Badge + Live Phase Chip */}
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.35, delay: 0.08 }}
                            className="flex items-center gap-3"
                          >
                            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F97316] to-[#EA580C] font-display text-base font-extrabold text-white shadow-lg shadow-[#F97316]/35">
                              {item.step}
                            </span>
                            <div className="space-y-0.5">
                              <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#F97316]">
                                {detail.phase}
                              </span>
                              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#FAF7F2]/75">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" />
                                {detail.statusLabel}
                              </span>
                            </div>
                          </motion.div>

                          {/* Title */}
                          <motion.h3
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.38, delay: 0.14 }}
                            className="font-display text-2xl xl:text-[1.75rem] font-extrabold leading-tight tracking-tight text-white"
                          >
                            {item.title}
                          </motion.h3>

                          {/* Description */}
                          <motion.p
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.38, delay: 0.2 }}
                            className="text-sm xl:text-[15px] text-[#CBD5E1] leading-relaxed"
                          >
                            {item.description}
                          </motion.p>

                          {/* Deliverable Chips */}
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.38, delay: 0.26 }}
                            className="flex flex-wrap gap-2 pt-1"
                          >
                            {detail.deliverables.map((chip) => (
                              <span
                                key={chip}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.07] px-3 py-1.5 font-mono text-[10.5px] font-semibold text-[#FAF7F2]"
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                                {chip}
                              </span>
                            ))}
                          </motion.div>
                        </div>

                        {/* Live Bottom Auto-Progress Track */}
                        <div className="pt-4 space-y-2">
                          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#FAF7F2]/65">
                            <span>Milestone {item.step} of 04</span>
                            <span className="text-[#F97316] font-bold">
                              {isPaused ? 'Interactive Lock' : 'Auto-Flow Active'}
                            </span>
                          </div>
                          <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                            <motion.span
                              key={`bar-${idx}-${isPaused ? 'paused' : 'run'}`}
                              initial={{ scaleX: isPaused ? 1 : 0 }}
                              animate={{ scaleX: 1 }}
                              transition={
                                isPaused
                                  ? { duration: 0.35 }
                                  : { duration: AUTO_CYCLE_MS / 1000, ease: 'linear' }
                              }
                              style={{ originX: 0 }}
                              className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F97316] via-[#FB923C] to-[#FAF7F2]"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Right Column: Live Animated Blueprint SVG Canvas */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.88, rotate: -3 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                        className="relative z-10 shrink-0 w-[168px] h-[168px] xl:w-[220px] xl:h-[220px] rounded-2xl border border-white/12 bg-[#102944]/75 p-2.5 xl:p-3 shadow-inner backdrop-blur-sm flex items-center justify-center"
                      >
                        <StageVisualCanvas index={idx} reducedMotion={Boolean(reducedMotion)} />
                      </motion.div>
                    </motion.div>
                  ) : (
                    /* COLLAPSED CRISP WHITE ARCHITECTURAL BLADE VIEW */
                    <motion.div
                      key={`collapsed-${item.step}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="relative h-full w-full p-5 xl:p-6 flex flex-col justify-between overflow-hidden"
                    >
                      {/* Off-White / Soft Sheen */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#FAF7F2]/90 dark:via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                      />

                      {/* Top Badge + Step Label */}
                      <div className="relative z-10 space-y-5">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F97316] to-[#EA580C] font-display text-sm font-extrabold text-white shadow-md shadow-[#F97316]/25 transition-transform duration-300 group-hover:scale-110">
                            {item.step}
                          </span>
                          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#173B57]/60 dark:text-slate-400">
                            0{idx + 1}/04
                          </span>
                        </div>

                        <div className="space-y-2">
                          <span className="block font-mono text-[9.5px] font-bold uppercase tracking-[0.15em] text-[#F97316]">
                            {detail.phase.split(' · ')[1]}
                          </span>
                          <h3 className="font-display text-base xl:text-[17px] font-extrabold leading-snug text-[#0B1F33] dark:text-white transition-colors group-hover:text-[#F97316]">
                            {item.title}
                          </h3>
                        </div>
                      </div>

                      {/* Giant Architectural Watermark Numeral */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none select-none font-display text-[5.5rem] xl:text-[6.5rem] leading-none font-black tracking-tighter text-[#0B1F33]/[0.045] dark:text-white/[0.06] transition-all duration-300 group-hover:text-[#F97316]/[0.11] group-hover:-translate-y-1.5"
                      >
                        {item.step}
                      </span>

                      {/* Bottom Expand Cue */}
                      <div className="relative z-10 pt-3 border-t border-[#173B57]/12 dark:border-white/10 flex items-center justify-between">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#173B57]/70 dark:text-slate-300 group-hover:text-[#0B1F33] dark:group-hover:text-white">
                          Explore
                        </span>
                        <span
                          aria-hidden="true"
                          className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FAF7F2] dark:bg-white/10 text-xs font-bold text-[#F97316] transition-all duration-300 group-hover:bg-[#F97316] group-hover:text-white group-hover:translate-x-0.5"
                        >
                          →
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>

        {/* ============================================================
            MOBILE & TABLET (< lg): FLUID VERTICAL EXPANDING ACCORDION
           ============================================================ */}
        <div className="lg:hidden mt-10 space-y-3.5">
          {PROCESS_STEPS.map((item, idx) => {
            const isActive = activeIndex === idx;
            const detail = STAGE_DETAILS[idx];

            return (
              <motion.article
                key={item.step}
                layout
                onClick={() => setActiveIndex(idx)}
                className={`relative overflow-hidden rounded-2xl border cursor-pointer transition-colors duration-300 ${
                  isActive
                    ? 'bg-[#0B1F33] border-[#F97316]/60 text-white shadow-xl'
                    : 'bg-white dark:bg-[#0D2136] border-[#173B57]/15 dark:border-white/12 text-[#0B1F33] dark:text-slate-100'
                }`}
              >
                <div className="p-5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#F97316] to-[#EA580C] font-display text-sm font-extrabold text-white shadow-md">
                      {item.step}
                    </span>
                    <div className="min-w-0">
                      <span className="block font-mono text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#F97316]">
                        {detail.phase}
                      </span>
                      <h3
                        className={`font-display text-base sm:text-lg font-extrabold truncate ${
                          isActive ? 'text-white' : 'text-[#0B1F33] dark:text-white'
                        }`}
                      >
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <motion.span
                    animate={{ rotate: isActive ? 90 : 0 }}
                    transition={{ duration: 0.25 }}
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      isActive
                        ? 'bg-[#F97316] text-white'
                        : 'bg-[#FAF7F2] dark:bg-white/10 text-[#0B1F33] dark:text-white'
                    }`}
                  >
                    →
                  </motion.span>
                </div>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-6 pt-1 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center border-t border-white/10">
                        <div className="sm:col-span-7 space-y-3.5 pt-3">
                          <p className="text-sm text-[#CBD5E1] leading-relaxed">
                            {item.description}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {detail.deliverables.map((chip) => (
                              <span
                                key={chip}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.07] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#FAF7F2]"
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                                {chip}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="sm:col-span-5 flex justify-center">
                          <div className="w-40 h-40 rounded-2xl border border-white/12 bg-[#102944]/75 p-2.5">
                            <StageVisualCanvas index={idx} reducedMotion={Boolean(reducedMotion)} />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>

        {/* ============================================================
            KINETIC BOTTOM STAGE RAIL (Interactive Step Switcher + Play/Pause)
           ============================================================ */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#173B57]/15 dark:border-white/12 bg-white/90 dark:bg-[#0D2136]/95 px-4 py-3 sm:px-6 shadow-xs backdrop-blur-sm">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {PROCESS_STEPS.map((s, idx) => {
              const selected = activeIndex === idx;
              return (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    selected
                      ? 'text-white'
                      : 'text-[#173B57] dark:text-slate-300 hover:text-[#0B1F33] dark:hover:text-white'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="processRailActiveBg"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#0B1F33] dark:bg-[#F97316] shadow-sm"
                    />
                  )}
                  <span
                    className={`relative z-10 font-mono text-[10.5px] font-extrabold ${
                      selected ? 'text-[#F97316] dark:text-white' : 'text-[#F97316]/80'
                    }`}
                  >
                    {s.step}
                  </span>
                  <span className="relative z-10 hidden sm:inline">
                    {s.title.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setIsUserPaused((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#173B57]/15 dark:border-white/12 bg-[#FAF7F2] dark:bg-white/[0.06] px-3.5 py-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#0B1F33] dark:text-slate-100 transition hover:border-[#F97316] hover:text-[#F97316] cursor-pointer"
          >
            <span
              className={`h-2 w-2 rounded-full ${
                isUserPaused ? 'bg-[#173B57]/40' : 'bg-[#F97316] animate-pulse'
              }`}
            />
            <span>{isUserPaused ? 'Resume Auto-Play' : 'Pause Auto-Play'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
