import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from 'framer-motion';
import { CORE_SERVICES_BENTO } from '../data/agencyData';
import { SECTION_REVEAL, STAGGER_CONTAINER, STAGGER_ITEM } from '../data/motionVariants';
import { DynamicIcon } from './Icons';

const BENTO_FILTERS = ['All', 'AI First', 'Engineering', 'Growth'];

function BentoServiceCard({
  service,
  idx,
  isHovered,
  isHighlighted,
  isDimmed,
  onHoverStart,
  onHoverEnd,
  onSelectService,
  reducedMotion,
  isSwipeMode = false,
}) {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(150);
  const mouseY = useMotionValue(110);

  // Clean Off-White Radial Light Sheen following pointer smoothly
  const offWhitePointerGlow = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, rgba(250, 247, 242, 0.14), transparent 72%)`;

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
      variants={STAGGER_ITEM}
      className={`relative h-full ${
        isSwipeMode ? 'min-w-[84vw] max-w-[320px] shrink-0 snap-center sm:min-w-0 sm:max-w-none sm:shrink' : 'w-full'
      }`}
    >
      <motion.article
        ref={cardRef}
        id={`service-${service.id}`}
        onMouseEnter={onHoverStart}
        onMouseMove={handleMouseMove}
        onMouseLeave={onHoverEnd}
        onClick={() => onSelectService(service.formService || service.title)}
        animate={{
          y: active && !reducedMotion ? -5 : 0,
          opacity: isDimmed && !isHovered ? 0.35 : 1,
          scale: isDimmed && !isHovered ? 0.98 : 1,
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        className={`group scroll-mt-24 relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-4 sm:p-6 cursor-pointer transition-all duration-300 ${
          active
            ? 'border-[#F97316]/60 bg-gradient-to-b from-[#163859] via-[#102B47] to-[#0B1F33] shadow-[0_18px_45px_-12px_rgba(249,115,22,0.28)]'
            : 'border-white/[0.12] bg-gradient-to-b from-[#13324F]/95 via-[#0E273F]/95 to-[#091C2E]/95 hover:border-[#F97316]/45 hover:shadow-[0_14px_38px_-10px_rgba(0,0,0,0.5)]'
        }`}
      >
        {/* Subtle Top Neon Accent Edge Highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#F97316]/50 to-transparent opacity-80 group-hover:opacity-100 transition-opacity"
        />

        {/* Shared Gliding Focus Halo */}
        {isHovered && (
          <motion.span
            layoutId="servicesBentoHoverHalo"
            transition={{ type: 'spring', stiffness: 340, damping: 32 }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-[#F97316]/40 bg-gradient-to-br from-[#F97316]/[0.08] via-transparent to-transparent"
          />
        )}

        {/* Cursor-Tracking Light Sheen */}
        {!reducedMotion && (
          <motion.span
            aria-hidden="true"
            style={{ background: offWhitePointerGlow }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}

        {/* Upper Content Block */}
        <div className="relative z-10 flex flex-col">
          {/* Header Row: Glowing Icon Badge + Pill & Number */}
          <div className="mb-3.5 sm:mb-4 flex items-center justify-between gap-2">
            <span
              className={`flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${
                active
                  ? 'scale-[1.05] border-transparent bg-gradient-to-br from-[#F97316] to-[#EA580C] text-white shadow-[0_8px_20px_-4px_rgba(249,115,22,0.6)]'
                  : 'border-[#F97316]/30 bg-gradient-to-br from-[#F97316]/18 via-[#F97316]/8 to-[#173B57]/30 text-[#F97316] shadow-[0_0_15px_rgba(249,115,22,0.14)]'
              }`}
            >
              <DynamicIcon name={service.icon} className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
            </span>

            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[9px] sm:text-[9.5px] font-bold uppercase tracking-[0.14em] transition-colors duration-300 ${
                  active
                    ? 'border-[#F97316]/50 bg-[#F97316]/20 text-[#F97316]'
                    : 'border-white/12 bg-white/[0.05] text-[#CBD5E1]'
                }`}
              >
                {service.badge || 'PRO'}
              </span>
              <span
                className={`font-mono text-[11px] sm:text-xs font-bold tracking-wider transition-colors duration-300 ${
                  active ? 'text-[#F97316]' : 'text-white/40'
                }`}
              >
                {indexNum}
              </span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-display text-[15.5px] sm:text-[17.5px] font-bold tracking-tight text-white leading-[1.3] transition-colors duration-300 group-hover:text-[#F97316] sm:min-h-[3.1rem]">
            {service.title}
          </h3>

          {/* Description */}
          <p className="mt-1.5 sm:mt-2 text-[12.5px] sm:text-[13.5px] leading-relaxed text-[#CBD5E1]/90 sm:min-h-[4.15rem]">
            {service.description}
          </p>
        </div>

        {/* Bottom Tag & Action Footer */}
        <div className="relative z-10 mt-4 sm:mt-5 pt-3.5 sm:pt-4 border-t border-white/10 flex items-center justify-between gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] border border-white/10 px-2.5 py-1 text-[9.5px] sm:text-[10px] font-mono font-medium text-[#FAF7F2]/90 min-w-0">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316] animate-pulse" />
            <span className="truncate">{service.tag}</span>
          </span>

          <span
            aria-hidden="true"
            className={`flex h-7 w-7 sm:h-7.5 sm:w-7.5 shrink-0 items-center justify-center rounded-full border text-xs font-bold transition-all duration-300 ${
              active
                ? 'border-[#F97316] bg-[#F97316] text-white translate-x-0.5 shadow-sm shadow-[#F97316]/40'
                : 'border-[#F97316]/30 bg-[#F97316]/10 text-[#F97316] group-hover:bg-[#F97316] group-hover:text-white'
            }`}
          >
            →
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

  return (
    <section
      id="ai-solutions"
      className="relative scroll-mt-16 py-12 sm:py-20 lg:py-28 bg-[#F5F0E6] dark:bg-[#06111D] text-[#0B1F33] dark:text-slate-100 border-t border-[#173B57]/15 dark:border-white/10 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          {...SECTION_REVEAL}
          className="mx-auto max-w-3xl text-center space-y-3 sm:space-y-4"
        >
          <div className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" />
            <span>OUR CORE EXPERTISE</span>
          </div>
          <h2 className="font-display text-[1.85rem] leading-[1.14] font-extrabold text-[#0B1F33] dark:text-white sm:text-4xl lg:text-5xl">
            AI Solutions First.{' '}
            <span className="text-[#F97316]">Full-Stack Growth Below.</span>
          </h2>
          <p className="text-[13.5px] sm:text-base lg:text-lg text-[#173B57] dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
            We combine cutting-edge artificial intelligence with rock-solid software engineering and organic search dominance.
          </p>
        </motion.div>

        {/* Precision Deep Navy Bento Container (#0B1F33) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-8 sm:mt-14 overflow-hidden rounded-2xl sm:rounded-[2rem] border border-[#173B57]/45 dark:border-white/12 bg-[#0B1F33] dark:bg-[#0A1A2C] p-3.5 sm:p-8 lg:p-10 text-white shadow-[0_32px_80px_-24px_rgba(11,31,51,0.42)] dark:shadow-[0_32px_80px_-24px_rgba(0,0,0,0.65)]"
        >
          {/* Architectural Background Grid & Ambient Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-[0.12]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-36 -right-24 h-80 w-80 rounded-full bg-[#173B57]/70 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-36 -left-24 h-80 w-80 rounded-full bg-[#F97316]/[0.08] blur-[110px]"
          />

          {/* Top Command Header: Filters + Mobile View Toggle */}
          <div className="relative z-10 mb-5 sm:mb-7 pb-4 sm:pb-5 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center justify-between sm:justify-start gap-3">
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F97316] opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#F97316]" />
                </span>
                <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[#FAF7F2]">
                  CAPABILITY MATRIX
                </span>
                <span className="inline-flex items-center rounded-full border border-white/12 bg-[#173B57]/60 px-2 py-0.5 font-mono text-[9px] sm:text-[10px] font-semibold text-[#FAF7F2]/80">
                  {filteredServices.length} Solutions
                </span>
              </div>

              {/* Mobile View Toggle Switch (Grid vs Swipe) */}
              <div className="flex sm:hidden items-center rounded-lg border border-white/15 bg-[#112A45] p-0.5">
                <button
                  type="button"
                  onClick={() => setMobileLayout('grid')}
                  aria-label="Grid layout"
                  className={`rounded-md px-2 py-1 text-[10px] font-mono font-bold transition-colors ${
                    mobileLayout === 'grid'
                      ? 'bg-[#F97316] text-white shadow-xs'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  ▦ Grid
                </button>
                <button
                  type="button"
                  onClick={() => setMobileLayout('swipe')}
                  aria-label="Swipe layout"
                  className={`rounded-md px-2 py-1 text-[10px] font-mono font-bold transition-colors ${
                    mobileLayout === 'swipe'
                      ? 'bg-[#F97316] text-white shadow-xs'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  ↔ Swipe
                </button>
              </div>
            </div>

            {/* Interactive Spotlight Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter core capabilities"
              className="inline-flex overflow-x-auto no-scrollbar items-center gap-1 rounded-xl border border-white/12 bg-[#112A45] p-1 self-stretch sm:self-start md:self-auto"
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
                    className={`relative shrink-0 rounded-lg px-3 py-1.5 font-mono text-[10px] sm:text-[10.5px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      isSelected
                        ? 'text-white'
                        : 'text-[#CBD5E1]/75 hover:text-[#FAF7F2]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="servicesBentoFilterPill"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        className="absolute inset-0 rounded-lg bg-[#F97316] shadow-sm shadow-[#F97316]/30"
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Services Cards Container: Responsive Grid / Mobile Swipe Rail */}
          <motion.div
            variants={STAGGER_CONTAINER}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            onMouseLeave={() => setHoveredId(null)}
            className={`relative z-10 ${
              mobileLayout === 'swipe'
                ? 'flex overflow-x-auto snap-x snap-mandatory gap-3 pb-3 -mx-1 px-1 no-scrollbar sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-5 sm:overflow-visible'
                : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 items-stretch'
            }`}
          >
            {CORE_SERVICES_BENTO.map((service, idx) => {
              const isHighlighted = highlightedServiceId === service.id;
              const isDimmed =
                activeFilter !== 'All' && service.category !== activeFilter;

              return (
                <BentoServiceCard
                  key={service.id}
                  service={service}
                  idx={idx}
                  isHovered={hoveredId === service.id}
                  isHighlighted={isHighlighted}
                  isDimmed={isDimmed}
                  onHoverStart={() => setHoveredId(service.id)}
                  onHoverEnd={() => setHoveredId(null)}
                  onSelectService={onSelectService}
                  reducedMotion={Boolean(reducedMotion)}
                  isSwipeMode={mobileLayout === 'swipe'}
                />
              );
            })}
          </motion.div>

          {/* Mobile Swipe Hint */}
          {mobileLayout === 'swipe' && (
            <div className="flex sm:hidden items-center justify-center gap-1.5 mt-2 font-mono text-[9.5px] text-white/50">
              <span>← Swipe cards horizontally →</span>
            </div>
          )}

          {/* Clean Bottom Utility Bar */}
          <div className="relative z-10 mt-6 sm:mt-7 pt-4 sm:pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
            <p className="text-[11.5px] sm:text-[13px] text-[#CBD5E1] leading-relaxed">
              Select any capability above to pre-fill your strategy audit — or browse our complete service catalog.
            </p>

            <Link
              to="/services"
              className="group shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#F97316] hover:bg-[#EA580C] px-5 py-2.5 font-display text-xs font-bold text-white shadow-md shadow-[#F97316]/25 transition-all duration-300 text-center"
            >
              <span>Explore All 20+ Services</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
