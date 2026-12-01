import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from 'framer-motion';
import { CORE_SERVICES_BENTO } from '../data/agencyData';
import { SECTION_REVEAL } from '../data/motionVariants';
import { DynamicIcon } from './Icons';

const BENTO_FILTERS = ['All', 'Agents & Voice', 'Chat & Knowledge', 'Sales & Strategy'];

function BentoServiceCard({
  service,
  idx,
  isHovered,
  isHighlighted,
  onHoverStart,
  onHoverEnd,
  onSelectService,
  reducedMotion,
  isSwipeMode = false,
}) {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(150);
  const mouseY = useMotionValue(110);

  const warmPointerGlow = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, rgba(249, 115, 22, 0.09), transparent 72%)`;

  const handleMouseMove = (e) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const indexNum = String(idx + 1).padStart(2, '0');
  const active = isHovered || isHighlighted;

  return (
    <motion.div
      layout
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.34,
        delay: reducedMotion ? 0 : Math.min(idx * 0.04, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`relative h-full ${
        isSwipeMode
          ? 'min-w-[82vw] max-w-[310px] shrink-0 snap-center sm:min-w-0 sm:max-w-none sm:shrink'
          : 'w-full'
      }`}
    >
      <motion.article
        ref={cardRef}
        id={`service-${service.id}`}
        onMouseEnter={onHoverStart}
        onMouseMove={handleMouseMove}
        onMouseLeave={onHoverEnd}
        onClick={() => onSelectService(service.formService || service.title)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectService(service.formService || service.title);
          }
        }}
        animate={{ y: active && !reducedMotion ? -5 : 0 }}
        whileTap={reducedMotion ? undefined : { scale: 0.99 }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        className={`group scroll-mt-24 relative flex h-full flex-col justify-between overflow-hidden rounded-[20px] sm:rounded-[22px] border p-4.5 sm:p-5.5 lg:p-6 cursor-pointer transition-all duration-300 ${
          active
            ? 'border-[#F97316]/60 bg-white dark:bg-[#122A44] shadow-[0_20px_44px_-16px_rgba(249,115,22,0.22)] dark:shadow-[0_20px_48px_-16px_rgba(249,115,22,0.28)]'
            : 'border-[#0B1F33]/[0.09] dark:border-white/10 bg-[#FAF7F2]/75 dark:bg-[#0E2238]/90 hover:bg-white dark:hover:bg-[#122A44] hover:border-[#F97316]/45 shadow-[0_8px_24px_-14px_rgba(11,31,51,0.08)] dark:shadow-[0_12px_28px_-14px_rgba(0,0,0,0.45)]'
        }`}
      >
        {/* Top Kinetic Orange Accent Hairline */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left bg-gradient-to-r from-[#F97316] via-[#FB923C] to-[#EA580C] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
          }`}
        />

        {/* Cursor-Tracking Subtle Warm Glow */}
        {!reducedMotion && (
          <motion.span
            aria-hidden="true"
            style={{ background: warmPointerGlow }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}

        {/* Architectural Background Watermark Index */}
        <span
          aria-hidden="true"
          className={`pointer-events-none select-none absolute -right-2 -bottom-3 font-display text-[4.5rem] font-black leading-none tracking-tighter transition-colors duration-300 ${
            active
              ? 'text-[#F97316]/[0.08] dark:text-[#F97316]/[0.12]'
              : 'text-[#0B1F33]/[0.03] dark:text-white/[0.04]'
          }`}
        >
          {indexNum}
        </span>

        {/* Upper Content Block */}
        <div className="relative z-10 flex flex-col">
          {/* Header Row: Sculpted Icon Tile + Badge & Index */}
          <div className="mb-4 flex items-center justify-between gap-2">
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-all duration-300 ${
                active
                  ? 'scale-[1.06] border-transparent bg-gradient-to-br from-[#F97316] to-[#EA580C] text-white shadow-[0_8px_20px_-4px_rgba(249,115,22,0.45)]'
                  : 'border-[#0B1F33]/10 dark:border-white/12 bg-white dark:bg-[#091829] text-[#F97316] shadow-2xs'
              }`}
            >
              <DynamicIcon name={service.icon} className="h-5 w-5" />
            </span>

            <div className="flex items-center gap-1.5">
              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${
                  active
                    ? 'border-[#F97316]/35 bg-[#F97316]/10 text-[#EA580C] dark:text-[#FDBA74]'
                    : 'border-[#0B1F33]/10 dark:border-white/12 bg-white dark:bg-white/[0.06] text-[#173B57] dark:text-slate-300'
                }`}
              >
                {service.badge || 'PRO'}
              </span>
              <span
                className={`font-mono text-[10.5px] font-bold tracking-wider transition-colors duration-300 ${
                  active
                    ? 'text-[#F97316]'
                    : 'text-[#173B57]/45 dark:text-slate-400'
                }`}
              >
                {indexNum}
              </span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-display text-[16px] sm:text-[17.5px] font-bold tracking-tight text-[#0B1F33] dark:text-white leading-[1.3] transition-colors duration-200 group-hover:text-[#F97316]">
            {service.title}
          </h3>

          {/* Description */}
          <p className="mt-2 text-[12.5px] sm:text-[13.5px] leading-relaxed text-[#173B57] dark:text-slate-300">
            {service.description}
          </p>

          {/* Concise Deliverable Highlights */}
          {Array.isArray(service.bullets) && service.bullets.length > 0 && (
            <ul className="mt-3.5 space-y-1.5 border-t border-[#0B1F33]/[0.07] dark:border-white/10 pt-3">
              {service.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2 text-[11.5px] sm:text-[12px] leading-snug text-[#173B57]/90 dark:text-slate-300"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Bottom Tag & Dual-Arrow Action Footer */}
        <div className="relative z-10 mt-4 sm:mt-5 pt-3.5 border-t border-[#0B1F33]/[0.08] dark:border-white/10 flex items-center justify-between gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-white/[0.07] border border-[#0B1F33]/10 dark:border-white/10 px-2.5 py-1 text-[9.5px] sm:text-[10px] font-mono font-medium text-[#0B1F33] dark:text-slate-200 min-w-0 shadow-2xs">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]" />
            <span className="truncate">{service.tag}</span>
          </span>

          <span
            aria-hidden="true"
            className={`relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border transition-all duration-300 ${
              active
                ? 'border-[#F97316] bg-[#F97316] text-white shadow-sm shadow-[#F97316]/35'
                : 'border-[#0B1F33]/12 dark:border-white/15 bg-white dark:bg-white/[0.07] text-[#0B1F33] dark:text-white group-hover:border-[#F97316] group-hover:bg-[#F97316] group-hover:text-white'
            }`}
          >
            <svg
              className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-5 group-hover:-translate-y-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
            <svg
              className="absolute h-3.5 w-3.5 -translate-x-5 translate-y-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </span>
        </div>
      </motion.article>
    </motion.div>
  );
}

export default function ServicesSection({ onSelectService, highlightedServiceId = null }) {
  const reducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState('All');
  const [hoveredId, setHoveredId] = useState(null);
  const [mobileLayout, setMobileLayout] = useState('grid'); // 'grid' | 'swipe'

  const filteredServices = CORE_SERVICES_BENTO.filter(
    (s) => activeFilter === 'All' || s.category === activeFilter
  );

  // Adaptive symmetrical grid columns for 6 core AI services (3x2 desktop) and 2-card filtered tabs
  const desktopGridCols =
    filteredServices.length === 2
      ? 'sm:grid-cols-2 lg:grid-cols-2 max-w-4xl mx-auto'
      : 'sm:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      id="ai-solutions"
      className="relative scroll-mt-16 py-14 sm:py-20 lg:py-26 bg-[#FAF7F2] dark:bg-[#06111D] text-[#0B1F33] dark:text-slate-100 border-t border-[#173B57]/12 dark:border-white/10 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 lg:pr-14 xl:pr-12">
        {/* Section Header */}
        <motion.div
          {...SECTION_REVEAL}
          className="mx-auto max-w-3xl text-center space-y-3 sm:space-y-4"
        >
          <div className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" />
            <span>CORE AI SERVICES</span>
          </div>
          <h2 className="font-display text-[1.85rem] leading-[1.14] font-extrabold text-[#0B1F33] dark:text-white sm:text-4xl lg:text-5xl">
            AI Systems That Save Time &amp;{' '}
            <span className="text-[#F97316]">Capture Revenue.</span>
          </h2>
          <p className="text-[13.5px] sm:text-base lg:text-lg text-[#173B57] dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Our core offer: practical AI agents, voice assistants, messaging bots, private knowledge systems, and CRM automation built around your workflows.
          </p>
        </motion.div>

        {/* Clean Pure-White Modern Studio Board (Matches Page Light Theme + Full Dark Mode) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-8 sm:mt-12 overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] border border-[#0B1F33]/10 dark:border-white/12 bg-white dark:bg-[#0A1A2C] p-4 sm:p-6 lg:p-8 shadow-[0_24px_70px_-28px_rgba(11,31,51,0.12)] dark:shadow-[0_32px_80px_-24px_rgba(0,0,0,0.65)] transition-colors duration-300"
        >
          {/* Subtle Architectural Grid & Warm Ambient Wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-light-grid opacity-50"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -right-24 h-72 w-72 rounded-full bg-[#F97316]/[0.07] blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-[#173B57]/[0.05] dark:bg-[#173B57]/30 blur-[90px]"
          />

          {/* Top Command Bar: Title + Mobile View Toggle + Filter Pills */}
          <div className="relative z-10 mb-5 sm:mb-7 pb-4 border-b border-[#0B1F33]/10 dark:border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-3.5">
            <div className="flex items-center justify-between sm:justify-start gap-2.5">
              <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F97316] opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#F97316]" />
                </span>
                <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[#0B1F33] dark:text-white truncate">
                  AI SERVICE MATRIX
                </span>
                <span className="inline-flex items-center rounded-full border border-[#0B1F33]/10 dark:border-white/12 bg-[#FAF7F2] dark:bg-white/[0.07] px-2.5 py-0.5 font-mono text-[9.5px] sm:text-[10px] font-semibold text-[#173B57] dark:text-slate-200 shrink-0">
                  {filteredServices.length} AI Solutions
                </span>
              </div>

              {/* Mobile View Toggle Switch (Grid vs Swipe) */}
              <div className="flex sm:hidden items-center rounded-lg border border-[#0B1F33]/10 dark:border-white/15 bg-[#FAF7F2] dark:bg-[#0F243A] p-0.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setMobileLayout('grid')}
                  aria-label="Grid layout"
                  className={`rounded-md px-2 py-1 text-[10px] font-mono font-semibold transition-colors cursor-pointer ${
                    mobileLayout === 'grid'
                      ? 'bg-[#0B1F33] dark:bg-[#F97316] text-white shadow-2xs'
                      : 'text-[#173B57] dark:text-slate-300'
                  }`}
                >
                  ▦ Grid
                </button>
                <button
                  type="button"
                  onClick={() => setMobileLayout('swipe')}
                  aria-label="Swipe layout"
                  className={`rounded-md px-2 py-1 text-[10px] font-mono font-semibold transition-colors cursor-pointer ${
                    mobileLayout === 'swipe'
                      ? 'bg-[#0B1F33] dark:bg-[#F97316] text-white shadow-2xs'
                      : 'text-[#173B57] dark:text-slate-300'
                  }`}
                >
                  ↔ Swipe
                </button>
              </div>
            </div>

            {/* Interactive Filter Tabs (Scrollable Cleanly on Mobile) */}
            <div
              role="tablist"
              aria-label="Filter core capabilities"
              className="inline-flex overflow-x-auto no-scrollbar items-center gap-1 rounded-full border border-[#0B1F33]/10 dark:border-white/12 bg-[#FAF7F2] dark:bg-[#0F243A] p-1 self-stretch sm:self-start md:self-auto"
            >
              {BENTO_FILTERS.map((filter) => {
                const isSelected = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(filter)}
                    className={`relative shrink-0 flex-1 sm:flex-initial rounded-full px-3.5 py-1.5 font-mono text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-wider transition-colors cursor-pointer text-center ${
                      isSelected
                        ? 'text-white'
                        : 'text-[#173B57] dark:text-slate-300 hover:text-[#0B1F33] dark:hover:text-white'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="servicesBentoFilterPill"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#F97316] shadow-xs"
                      />
                    )}
                    <span className="relative z-10 whitespace-nowrap">{filter}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Services Cards Container: Responsive Grid / Mobile Swipe Rail */}
          <div
            onMouseLeave={() => setHoveredId(null)}
            className={`relative z-10 ${
              mobileLayout === 'swipe'
                ? `flex overflow-x-auto snap-x snap-mandatory gap-3.5 pb-2 -mx-1 px-1 no-scrollbar sm:grid ${desktopGridCols} sm:gap-5 sm:overflow-visible`
                : `grid grid-cols-1 ${desktopGridCols} gap-3.5 sm:gap-5 items-stretch`
            }`}
          >
            <AnimatePresence mode="popLayout">
              {filteredServices.map((service) => {
                const originalIdx = CORE_SERVICES_BENTO.findIndex(
                  (item) => item.id === service.id
                );
                const isHighlighted = highlightedServiceId === service.id;

                return (
                  <BentoServiceCard
                    key={service.id}
                    service={service}
                    idx={originalIdx >= 0 ? originalIdx : 0}
                    isHovered={hoveredId === service.id}
                    isHighlighted={isHighlighted}
                    onHoverStart={() => setHoveredId(service.id)}
                    onHoverEnd={() => setHoveredId(null)}
                    onSelectService={onSelectService}
                    reducedMotion={Boolean(reducedMotion)}
                    isSwipeMode={mobileLayout === 'swipe'}
                  />
                );
              })}
            </AnimatePresence>
          </div>

          {/* Mobile Swipe Hint */}
          {mobileLayout === 'swipe' && (
            <div className="flex sm:hidden items-center justify-center gap-1.5 mt-2.5 font-mono text-[9.5px] text-[#173B57]/60 dark:text-slate-400">
              <span>← Swipe cards horizontally →</span>
            </div>
          )}

          {/* Clean Bottom Utility Bar */}
          <div className="relative z-10 mt-6 sm:mt-7 pt-4 sm:pt-5 border-t border-[#0B1F33]/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
            <p className="text-[12px] sm:text-[13px] text-[#173B57] dark:text-slate-300 leading-relaxed">
              Need SEO, Creative, Paid Ads, or Web &amp; E-Commerce? Explore our dedicated Digital Growth division.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                to="/digital-team"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#0B1F33] dark:bg-[#F97316] hover:bg-[#F97316] dark:hover:bg-[#EA580C] px-5 py-2.5 font-display text-xs font-bold text-white shadow-sm transition-all duration-300 text-center"
              >
                <span>Explore Digital Growth Services</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
