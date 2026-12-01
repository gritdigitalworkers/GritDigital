import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { TEAM_MEMBERS } from '../data/agencyData';
import { SECTION_REVEAL } from '../data/motionVariants';

/**
 * Renders either a calibrated studio portrait photo or an intentional
 * architectural placeholder canvas for ready-to-fill team slots (07, 08).
 */
function PortraitVisual({
  member,
  indexLabel,
  compact = false,
  className = '',
  imgClassName = '',
}) {
  const [failedSrc, setFailedSrc] = useState(null);
  const showPhoto = Boolean(member.image) && failedSrc !== member.image;

  if (showPhoto) {
    return (
      <img
        key={member.image}
        src={member.image}
        alt={`${member.name} — ${member.role}`}
        loading="lazy"
        onError={() => setFailedSrc(member.image)}
        style={{ objectPosition: member.objectPosition || '50% 18%' }}
        className={`h-full w-full object-cover ${imgClassName} ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0B1F33] via-[#112B44] to-[#173B57] text-white ${className}`}
    >
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.16) 1px, transparent 1px)',
          backgroundSize: compact ? '16px 16px' : '26px 26px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[#F97316]/25 blur-2xl"
      />

      {/* Clean studio silhouette emblem */}
      <div
        className={`relative z-10 flex items-center justify-center rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-xs ${
          compact ? 'h-10 w-10' : 'h-20 w-20 sm:h-24 sm:w-24'
        }`}
      >
        <span
          aria-hidden="true"
          className={`absolute inset-1 rounded-full border border-dashed border-[#F97316]/55`}
        />
        <svg
          className={`text-white/80 ${compact ? 'h-5 w-5' : 'h-9 w-9 sm:h-11 sm:w-11'}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      </div>

      {!compact && (
        <div className="relative z-10 mt-3.5 text-center px-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F97316]/40 bg-[#F97316]/15 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#FDBA74]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
            <span>Slot {indexLabel} Ready</span>
          </span>
        </div>
      )}
    </div>
  );
}

/**
 * Symmetrical 4x2 Grid Portrait Card — clicks straight into Spotlight mode.
 */
function StudioGridCard({ member, index, isActive, onInspect, reducedMotion }) {
  const indexLabel = String(index + 1).padStart(2, '0');
  const skills = (member.skills || []).slice(0, 2);

  return (
    <motion.article
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: reducedMotion ? 0 : index * 0.045,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={reducedMotion ? undefined : { y: -5 }}
      onClick={() => onInspect(index)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onInspect(index);
        }
      }}
      aria-label={`Inspect profile of ${member.name}, ${member.role}`}
      className={`group relative flex h-full flex-col rounded-[22px] border bg-white dark:bg-[#0D2136] p-2 sm:p-2.5 transition-all duration-300 cursor-pointer ${
        isActive
          ? 'border-[#F97316]/75 shadow-[0_18px_40px_-18px_rgba(249,115,22,0.28)]'
          : 'border-[#0B1F33]/10 dark:border-white/12 shadow-[0_14px_34px_-18px_rgba(11,31,51,0.12)] dark:shadow-[0_18px_38px_-18px_rgba(0,0,0,0.5)] hover:border-[#F97316]/55 hover:shadow-[0_22px_46px_-18px_rgba(11,31,51,0.18)]'
      }`}
    >
      {/* Portrait Container */}
      <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-[16px] bg-[#EFE8DA] dark:bg-[#081523]">
        <PortraitVisual
          member={member}
          indexLabel={indexLabel}
          imgClassName="transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />

        {/* Subtle Silk Sweep on Hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full"
        />

        {/* Corner Viewfinder Brackets on Hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 opacity-0 scale-95 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100"
        >
          <span className="absolute top-0 left-0 h-3 w-3 rounded-tl border-t-2 border-l-2 border-[#F97316]" />
          <span className="absolute top-0 right-0 h-3 w-3 rounded-tr border-t-2 border-r-2 border-[#F97316]" />
          <span className="absolute bottom-0 left-0 h-3 w-3 rounded-bl border-b-2 border-l-2 border-[#F97316]" />
          <span className="absolute bottom-0 right-0 h-3 w-3 rounded-br border-b-2 border-r-2 border-[#F97316]" />
        </div>

        {/* Top-Right Studio Index Badge */}
        <span
          className={`pointer-events-none absolute top-2.5 right-2.5 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider backdrop-blur-md transition-colors duration-300 ${
            isActive
              ? 'bg-[#F97316] text-white'
              : 'bg-white/85 text-[#0B1F33] border border-[#0B1F33]/10 group-hover:bg-[#0B1F33] group-hover:text-white'
          }`}
        >
          {indexLabel}
        </span>

        {/* Slide-Up Frosted Expertise Strip on Hover (Desktop) */}
        {skills.length > 0 && (
          <div className="pointer-events-none absolute inset-x-2 bottom-2 hidden sm:flex flex-wrap items-center gap-1 rounded-xl bg-[#0B1F33]/82 px-2.5 py-1.5 backdrop-blur-md translate-y-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md bg-white/12 px-1.5 py-0.5 font-mono text-[9px] font-medium text-white/95 truncate"
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Crisp Typography Footer */}
      <div className="flex flex-1 flex-col justify-between px-2 pt-3 pb-2">
        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <span className="inline-block font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#F97316] truncate">
              {member.department || 'Core Studio'}
            </span>
            <span className="font-mono text-[9.5px] font-medium text-[#173B57]/50 dark:text-slate-400 transition-colors group-hover:text-[#F97316]">
              View ↗
            </span>
          </div>

          <h3 className="font-display text-[15px] sm:text-base font-bold tracking-tight text-[#0B1F33] dark:text-white leading-snug truncate transition-colors duration-200 group-hover:text-[#F97316]">
            {member.name}
          </h3>

          <p className="mt-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[#173B57]/75 dark:text-slate-300 leading-snug truncate">
            {member.role}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

export default function TeamSection() {
  const reducedMotion = useReducedMotion();
  const [viewMode, setViewMode] = useState('spotlight'); // 'spotlight' | 'grid'
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalMembers = TEAM_MEMBERS.length;
  const activeMember = TEAM_MEMBERS[activeIndex] || TEAM_MEMBERS[0];
  const activeLabel = String(activeIndex + 1).padStart(2, '0');
  const totalLabel = String(totalMembers).padStart(2, '0');

  // Auto-cycle Spotlight smoothly; pauses on hover, reduced motion, or Grid view
  useEffect(() => {
    if (reducedMotion || viewMode !== 'spotlight' || isPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalMembers);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [reducedMotion, viewMode, isPaused, totalMembers]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalMembers) % totalMembers);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalMembers);
  };

  const handleInspectFromGrid = (idx) => {
    setActiveIndex(idx);
    setViewMode('spotlight');
  };

  return (
    <section
      id="team"
      aria-labelledby="team-section-heading"
      className="relative scroll-mt-16 overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#FAF7F2] to-[#F5F0E6] dark:from-[#06111D] dark:via-[#081523] dark:to-[#06111D] py-16 sm:py-22 lg:py-26 text-[#0B1F33] dark:text-slate-100 border-t border-[#173B57]/12 dark:border-white/10 transition-colors duration-300"
    >
      {/* Subtle Architectural Grid & Warm Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-light-grid opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-[620px] rounded-full bg-[#F97316]/[0.06] dark:bg-[#F97316]/[0.09] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 lg:pr-14">
        {/* TOP HEADER + INTERACTIVE VIEW SWITCHER BAR */}
        <motion.div
          {...SECTION_REVEAL}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-8"
        >
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0B1F33]/10 dark:border-white/15 bg-white/90 dark:bg-[#0D2136] px-3 py-1 shadow-2xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0B1F33] dark:text-slate-100">
                MEET THE TEAM · {totalLabel} CORE SPECIALISTS
              </span>
            </div>

            <h2
              id="team-section-heading"
              className="font-display text-[1.95rem] leading-[1.12] font-bold tracking-tight text-[#0B1F33] dark:text-white sm:text-4xl lg:text-[2.85rem]"
            >
              The Minds Behind{' '}
              <span className="text-[#F97316]">Grit Digital</span>
            </h2>

            <p className="text-sm sm:text-base text-[#173B57] dark:text-slate-300 leading-relaxed">
              Dedicated AI architects, full-stack engineers, product designers,
              and technical growth leaders — built as one unified 8-member
              studio roster.
            </p>
          </div>

          {/* Animated View Mode Segmented Control */}
          <div className="flex items-center gap-3 self-start lg:self-end">
            <div
              role="tablist"
              aria-label="Team showcase view mode"
              className="inline-flex items-center rounded-full border border-[#0B1F33]/12 dark:border-white/15 bg-white dark:bg-[#0D2136] p-1 shadow-2xs"
            >
              {[
                {
                  id: 'spotlight',
                  label: 'Spotlight Deck',
                  icon: (
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="2" y="4" width="20" height="12" rx="2" />
                      <path d="M6 20h12" />
                    </svg>
                  ),
                },
                {
                  id: 'grid',
                  label: `All ${totalMembers} Grid`,
                  icon: (
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="3" y="3" width="7" height="7" rx="1" />
                      <rect x="14" y="3" width="7" height="7" rx="1" />
                      <rect x="3" y="14" width="7" height="7" rx="1" />
                      <rect x="14" y="14" width="7" height="7" rx="1" />
                    </svg>
                  ),
                },
              ].map((tab) => {
                const isSelected = viewMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setViewMode(tab.id)}
                    className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? 'text-white'
                        : 'text-[#0B1F33]/75 dark:text-slate-300 hover:text-[#0B1F33] dark:hover:text-white'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="teamViewModePill"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 32,
                        }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-[#0B1F33] dark:bg-[#F97316]"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap">
                      {tab.icon}
                      <span>{tab.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* MAIN INTERACTIVE SHOWCASE */}
        <div className="mt-8 sm:mt-10">
          <AnimatePresence mode="wait">
            {viewMode === 'spotlight' ? (
              <motion.div
                key="spotlight-view"
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                className="space-y-4 sm:space-y-5"
              >
                {/* 1. FEATURED SPOTLIGHT STAGE */}
                <div className="relative overflow-hidden rounded-[1.5rem] sm:rounded-[1.85rem] border border-[#0B1F33]/10 dark:border-white/12 bg-white dark:bg-[#0B1D30] shadow-[0_24px_60px_-26px_rgba(11,31,51,0.14)] dark:shadow-[0_28px_70px_-24px_rgba(0,0,0,0.65)]">
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    {/* Left Portrait Stage (5 cols) */}
                    <div className="lg:col-span-5 relative bg-[#F5F0E6]/80 dark:bg-[#081626] border-b lg:border-b-0 lg:border-r border-[#0B1F33]/10 dark:border-white/10 p-4 sm:p-5 lg:p-6 flex items-center justify-center">
                      <div className="relative w-full max-w-[300px] sm:max-w-[320px] lg:max-w-none aspect-[4/4.25] overflow-hidden rounded-2xl border border-[#0B1F33]/10 dark:border-white/12 bg-[#EFE8DA] dark:bg-[#0B1F33] shadow-sm">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={activeMember.id || activeIndex}
                            initial={
                              reducedMotion
                                ? { opacity: 1 }
                                : { opacity: 0, scale: 1.04 }
                            }
                            animate={{ opacity: 1, scale: 1 }}
                            exit={
                              reducedMotion
                                ? { opacity: 0 }
                                : { opacity: 0, scale: 0.98 }
                            }
                            transition={{
                              duration: 0.36,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="h-full w-full"
                          >
                            <PortraitVisual
                              member={activeMember}
                              indexLabel={activeLabel}
                            />
                          </motion.div>
                        </AnimatePresence>

                        {/* Studio Viewfinder Brackets */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-3"
                        >
                          <span className="absolute top-0 left-0 h-3.5 w-3.5 rounded-tl border-t-2 border-l-2 border-[#F97316]" />
                          <span className="absolute top-0 right-0 h-3.5 w-3.5 rounded-tr border-t-2 border-r-2 border-[#F97316]" />
                          <span className="absolute bottom-0 left-0 h-3.5 w-3.5 rounded-bl border-b-2 border-l-2 border-[#F97316]" />
                          <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-br border-b-2 border-r-2 border-[#F97316]" />
                        </div>

                        {/* Top-Left Studio ID Pill */}
                        <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-[#0B1F33]/85 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-white backdrop-blur-md">
                          ID // {activeLabel}
                        </span>
                      </div>
                    </div>

                    {/* Right Dossier Details Panel (7 cols) */}
                    <div className="lg:col-span-7 p-5 sm:p-7 lg:p-8 flex flex-col justify-between gap-6">
                      {/* Top Bar: Counter + 8-Dot Stepper + Prev/Next Controls */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#0B1F33]/10 dark:border-white/10">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs font-bold tracking-wider text-[#0B1F33] dark:text-white tabular-nums">
                            {activeLabel}{' '}
                            <span className="text-[#173B57]/45 dark:text-slate-400">
                              / {totalLabel}
                            </span>
                          </span>

                          {/* Clickable 8-Member Micro Progress Dots */}
                          <div
                            className="flex items-center gap-1.5"
                            aria-label="Select team member"
                          >
                            {TEAM_MEMBERS.map((m, idx) => {
                              const selected = idx === activeIndex;
                              return (
                                <button
                                  key={m.id || idx}
                                  type="button"
                                  onClick={() => setActiveIndex(idx)}
                                  aria-label={`Show ${m.name}`}
                                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                                    selected
                                      ? 'w-6 bg-[#F97316]'
                                      : 'w-1.5 bg-[#0B1F33]/20 dark:bg-white/25 hover:bg-[#0B1F33]/45 dark:hover:bg-white/50'
                                  }`}
                                />
                              );
                            })}
                          </div>
                        </div>

                        {/* Prev / Next Navigation Buttons */}
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={handlePrev}
                            aria-label="Previous team member"
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0B1F33]/12 dark:border-white/15 bg-[#FAF7F2] dark:bg-white/[0.06] text-[#0B1F33] dark:text-white transition-all hover:border-[#0B1F33] hover:bg-[#0B1F33] hover:text-white dark:hover:border-[#F97316] dark:hover:bg-[#F97316] cursor-pointer"
                          >
                            <svg
                              className="h-4 w-4"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="m15 18-6-6 6-6" />
                            </svg>
                          </button>
                          <button
                            type="button"
                            onClick={handleNext}
                            aria-label="Next team member"
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0B1F33]/12 dark:border-white/15 bg-[#FAF7F2] dark:bg-white/[0.06] text-[#0B1F33] dark:text-white transition-all hover:border-[#0B1F33] hover:bg-[#0B1F33] hover:text-white dark:hover:border-[#F97316] dark:hover:bg-[#F97316] cursor-pointer"
                          >
                            <svg
                              className="h-4 w-4"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="m9 18 6-6-6-6" />
                            </svg>
                          </button>
                        </div>
                      </div>

                      {/* Middle Animated Member Details */}
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeMember.id || activeIndex}
                          initial={
                            reducedMotion
                              ? { opacity: 1 }
                              : { opacity: 0, y: 10 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          exit={
                            reducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: -8 }
                          }
                          transition={{
                            duration: 0.28,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="space-y-4 my-auto"
                        >
                          <div className="inline-flex items-center gap-2 rounded-full border border-[#0B1F33]/10 dark:border-white/12 bg-[#FAF7F2] dark:bg-white/[0.06] px-3 py-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0B1F33] dark:text-slate-100">
                              {activeMember.department || 'Core Studio'}
                            </span>
                          </div>

                          <div>
                            <h3 className="font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-bold tracking-tight text-[#0B1F33] dark:text-white leading-tight">
                              {activeMember.name}
                            </h3>
                            <p className="mt-1 font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em] text-[#F97316]">
                              {activeMember.role}
                            </p>
                          </div>

                          <p className="text-sm sm:text-[15px] text-[#173B57] dark:text-slate-300 leading-relaxed max-w-xl">
                            {activeMember.bio}
                          </p>

                          {/* Core Expertise Pills */}
                          <div className="pt-1">
                            <span className="mb-2 block font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#173B57]/65 dark:text-slate-400">
                              Core Focus Areas
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {(activeMember.skills || []).map((skill) => (
                                <span
                                  key={skill}
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#0B1F33]/10 dark:border-white/12 bg-[#FAF7F2] dark:bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-[#0B1F33] dark:text-slate-200"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="h-1.5 w-1.5 rounded-full bg-[#F97316]"
                                  />
                                  <span>{skill}</span>
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      </AnimatePresence>

                      {/* Bottom Footer Bar */}
                      <div className="pt-4 border-t border-[#0B1F33]/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-wider text-[#173B57]/75 dark:text-slate-300">
                          <span className="h-2 w-2 rounded-full bg-emerald-500" />
                          <span>Grit Digital · Verified Roster</span>
                        </span>

                        <button
                          type="button"
                          onClick={() => setViewMode('grid')}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#0B1F33]/12 dark:border-white/15 bg-[#FAF7F2] dark:bg-white/[0.06] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0B1F33] dark:text-white transition-colors hover:bg-[#0B1F33] hover:text-white dark:hover:bg-[#F97316] dark:hover:border-[#F97316] cursor-pointer"
                        >
                          <span>View All {totalMembers} Grid</span>
                          <span aria-hidden="true">↗</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. ALL-8 INTERACTIVE PORTRAIT DOCK (4x2 on Mobile, Full 8-Across on Desktop — Zero Gaps!) */}
                <div
                  role="listbox"
                  aria-label="All 8 team members selector"
                  className="grid grid-cols-4 md:grid-cols-8 gap-2 sm:gap-2.5 lg:gap-3"
                >
                  {TEAM_MEMBERS.map((member, idx) => {
                    const isSelected = idx === activeIndex;
                    const idxLabel = String(idx + 1).padStart(2, '0');
                    const shortName =
                      member.shortName ||
                      (member.name.startsWith('Team Member')
                        ? `Slot ${idxLabel}`
                        : member.name.split(' ')[0]);

                    return (
                      <button
                        key={member.id || idx}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => setActiveIndex(idx)}
                        className={`group relative flex flex-col rounded-2xl border bg-white dark:bg-[#0D2136] p-1.5 transition-all duration-300 text-left cursor-pointer ${
                          isSelected
                            ? 'border-[#F97316] ring-2 ring-[#F97316]/25 -translate-y-1 shadow-[0_14px_28px_-14px_rgba(249,115,22,0.4)]'
                            : 'border-[#0B1F33]/10 dark:border-white/12 opacity-80 hover:opacity-100 hover:-translate-y-0.5 hover:border-[#0B1F33]/25 dark:hover:border-white/30 shadow-2xs'
                        }`}
                      >
                        <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xl bg-[#EFE8DA] dark:bg-[#081523]">
                          <PortraitVisual
                            member={member}
                            indexLabel={idxLabel}
                            compact
                            imgClassName="transition-transform duration-500 group-hover:scale-105"
                          />
                          <span
                            className={`pointer-events-none absolute top-1.5 right-1.5 rounded-full px-1.5 py-0.5 font-mono text-[8.5px] font-bold leading-none backdrop-blur-md ${
                              isSelected
                                ? 'bg-[#F97316] text-white'
                                : 'bg-[#0B1F33]/75 text-white'
                            }`}
                          >
                            {idxLabel}
                          </span>
                        </div>

                        <div className="px-1 pt-1.5 pb-0.5 text-center">
                          <span
                            className={`block text-[10.5px] sm:text-[11px] font-semibold truncate transition-colors ${
                              isSelected
                                ? 'text-[#F97316]'
                                : 'text-[#0B1F33] dark:text-slate-200'
                            }`}
                          >
                            {shortName}
                          </span>
                        </div>

                        {/* Active bottom accent bar */}
                        {isSelected && (
                          <motion.span
                            layoutId="activeTeamDockBar"
                            transition={{
                              type: 'spring',
                              stiffness: 420,
                              damping: 32,
                            }}
                            aria-hidden="true"
                            className="mx-auto mt-0.5 h-[2.5px] w-7 rounded-full bg-[#F97316]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              /* MODE 2: MATHEMATICALLY SYMMETRICAL 4x2 STUDIO GRID (Zero Orphan Cards!) */
              <motion.div
                key="grid-view"
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6 items-stretch"
              >
                {TEAM_MEMBERS.map((member, index) => (
                  <StudioGridCard
                    key={member.id || index}
                    member={member}
                    index={index}
                    isActive={index === activeIndex}
                    onInspect={handleInspectFromGrid}
                    reducedMotion={Boolean(reducedMotion)}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
