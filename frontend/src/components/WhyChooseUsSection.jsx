import { useState, useEffect, useRef } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
} from 'framer-motion';
import { WHY_US_STATS, WHY_CHOOSE_US } from '../data/agencyData';
import { SECTION_REVEAL, STAGGER_CONTAINER, STAGGER_ITEM } from '../data/motionVariants';
import { AnimatedStatValue } from './MotionPrimitives';
import { DynamicIcon } from './Icons';

const CYCLE_MS = 3800;

const PILLAR_HIGHLIGHTS = [
  'Business-Goal Driven',
  'Human-in-the-Loop',
  'CRM · WhatsApp · n8n',
  'Privacy & Governance',
];

export default function WhyChooseUsSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.2 });
  const reducedMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const focusedIndex = hoveredIndex !== null ? hoveredIndex : activeIndex;
  const isPaused = hoveredIndex !== null || Boolean(reducedMotion);

  useEffect(() => {
    if (!isInView || isPaused) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % WHY_CHOOSE_US.length);
    }, CYCLE_MS);

    return () => window.clearInterval(timer);
  }, [isInView, isPaused]);

  return (
    <section
      ref={sectionRef}
      id="why-us"
      className="relative scroll-mt-16 overflow-hidden py-16 sm:py-24 lg:py-28 bg-[#FAF7F2] dark:bg-[#081523] text-[#0B1F33] dark:text-slate-100 border-t border-[#173B57]/12 dark:border-white/10 transition-colors duration-300"
    >
      {/* Clean Subtle Architectural Grid & Warm Ambient Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-light-grid opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 h-80 w-80 rounded-full bg-[#F97316]/[0.06] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-1/4 h-80 w-80 rounded-full bg-[#173B57]/[0.05] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 lg:pr-14 xl:pr-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* LEFT ANCHOR (5 cols): Sculpted Deep Navy Executive Command Card */}
          <motion.div
            {...SECTION_REVEAL}
            className="lg:col-span-5 relative overflow-hidden rounded-[2rem] border border-[#173B57]/40 bg-[#0B1F33] p-7 sm:p-9 lg:p-10 text-white shadow-[0_28px_70px_-22px_rgba(11,31,51,0.34)] flex flex-col justify-between"
          >
            {/* Subtle Architectural Grid & Soft Warm Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-[0.13]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-20 h-64 w-64 rounded-full bg-[#F97316]/18 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#173B57]/55 blur-3xl"
            />

            <div className="relative z-10 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.07] px-3.5 py-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#F97316]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" />
                <span>WHY GRIT DIGITAL</span>
              </div>

              <h2 className="font-display text-[2rem] leading-[1.12] font-extrabold text-white sm:text-4xl xl:text-[2.6rem] tracking-tight">
                Build Smarter.
                <br />
                Automate Faster.
                <br />
                <span className="text-[#F97316]">Scale Globally.</span>
              </h2>

              <p className="text-sm sm:text-[15.5px] text-[#CBD5E1] leading-relaxed">
                AI solutions shaped around your business goals — not tool-first sales pitches. We build reliable agents, voice assistants, and workflows with human oversight wherever accuracy matters.
              </p>
            </div>

            {/* Clean Swiss-Precision 3-Column Glass KPI Bar + CTA */}
            <div className="relative z-10 mt-8 space-y-5">
              <div className="grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/12 bg-white/[0.06] backdrop-blur-md">
                {WHY_US_STATS.map((stat) => (
                  <div key={stat.label} className="px-3 py-4 sm:px-4 text-center">
                    <div className="font-display text-lg sm:text-[1.4rem] font-extrabold text-white tabular-nums tracking-tight">
                      <AnimatedStatValue value={stat.value} />
                    </div>
                    <div className="mt-1 font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#CBD5E1]/85 leading-tight">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="#contact"
                className="group inline-flex w-full items-center justify-between rounded-2xl bg-[#F97316] hover:bg-[#EA580C] px-5 py-3.5 font-display text-sm font-bold text-white shadow-lg shadow-[#F97316]/25 transition-all duration-300"
              >
                <span>Book Your Free Strategy Audit</span>
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-xs transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </div>
          </motion.div>

          {/* RIGHT STAGE (7 cols): 2x2 Crisp Pure-White Interactive Feature Cards */}
          <motion.div
            variants={STAGGER_CONTAINER}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            onMouseLeave={() => setHoveredIndex(null)}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch"
          >
            {WHY_CHOOSE_US.map((feature, idx) => {
              const isFocused = focusedIndex === idx;
              const numLabel = String(idx + 1).padStart(2, '0');
              const badgeText = PILLAR_HIGHLIGHTS[idx] || 'Enterprise Standard';

              return (
                <motion.article
                  key={feature.title}
                  variants={STAGGER_ITEM}
                  onMouseEnter={() => {
                    setHoveredIndex(idx);
                    setActiveIndex(idx);
                  }}
                  animate={reducedMotion ? undefined : { y: isFocused ? -5 : 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] border bg-white dark:bg-[#0D2136] p-6 sm:p-7 cursor-pointer transition-shadow duration-400 ${
                    isFocused
                      ? 'border-[#F97316]/55 shadow-[0_24px_54px_-18px_rgba(249,115,22,0.2)]'
                      : 'border-[#173B57]/12 dark:border-white/12 shadow-[0_14px_36px_-18px_rgba(11,31,51,0.09)] dark:shadow-[0_14px_36px_-18px_rgba(0,0,0,0.45)] hover:border-[#F97316]/40'
                  }`}
                >
                  {/* Shared Gliding Spotlight Halo Frame */}
                  {isFocused && (
                    <motion.span
                      layoutId="whyUsSpotlightFrame"
                      transition={{ type: 'spring', stiffness: 340, damping: 32 }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-[#F97316]/45 bg-gradient-to-br from-[#F97316]/[0.04] via-transparent to-[#FAF7F2]/70 dark:to-[#F97316]/[0.06]"
                    />
                  )}

                  {/* Soft Diagonal Light Sweep on Hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-[#FAF7F2]/90 dark:via-white/10 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[130%]"
                  />

                  {/* Top Row: Morphing Icon Emblem + Editorial Watermark Numeral */}
                  <div className="relative z-10">
                    <div className="mb-5 flex items-start justify-between gap-3">
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl border transition-all duration-300 ${
                          isFocused
                            ? 'scale-105 border-transparent bg-gradient-to-br from-[#F97316] to-[#EA580C] text-white shadow-md shadow-[#F97316]/30'
                            : 'border-[#173B57]/12 dark:border-white/12 bg-[#FAF7F2] dark:bg-white/[0.06] text-[#0B1F33] dark:text-slate-100'
                        }`}
                      >
                        <DynamicIcon name={feature.icon} className="h-5 w-5" />
                      </span>

                      <span
                        aria-hidden="true"
                        className={`font-display text-3xl font-extrabold tracking-tight leading-none transition-colors duration-300 select-none ${
                          isFocused ? 'text-[#F97316]/25' : 'text-[#0B1F33]/[0.07] dark:text-white/[0.08]'
                        }`}
                      >
                        {numLabel}
                      </span>
                    </div>

                    <h3
                      className={`font-display text-lg sm:text-[19px] font-extrabold tracking-tight leading-snug transition-colors duration-300 ${
                        isFocused ? 'text-[#F97316]' : 'text-[#0B1F33] dark:text-white'
                      }`}
                    >
                      {feature.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-[#173B57] dark:text-slate-300 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  {/* Clean Bottom Highlight Pill + Smooth Sweeping Progress Line */}
                  <div className="relative z-10 mt-6 pt-4 border-t border-[#173B57]/10 dark:border-white/10 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.13em] text-[#173B57]/80 dark:text-slate-300">
                        <span
                          className={`h-1.5 w-1.5 rounded-full transition-colors ${
                            isFocused ? 'bg-[#F97316]' : 'bg-[#173B57]/30 dark:bg-white/30'
                          }`}
                        />
                        {badgeText}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`text-xs font-bold transition-all duration-300 ${
                          isFocused
                            ? 'text-[#F97316] translate-x-0.5'
                            : 'text-[#173B57]/35 dark:text-white/30'
                        }`}
                      >
                        ✦
                      </span>
                    </div>

                    {/* Sweeping Active Hairline */}
                    <div className="relative h-[2.5px] w-full overflow-hidden rounded-full bg-[#173B57]/[0.08] dark:bg-white/10">
                      {isFocused ? (
                        <motion.span
                          key={`why-bar-${idx}-${isPaused ? 'hold' : 'run'}`}
                          initial={{ scaleX: isPaused ? 1 : 0 }}
                          animate={{ scaleX: 1 }}
                          transition={
                            isPaused
                              ? { duration: 0.3 }
                              : { duration: CYCLE_MS / 1000, ease: 'linear' }
                          }
                          style={{ originX: 0 }}
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F97316] to-[#EA580C]"
                        />
                      ) : null}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
