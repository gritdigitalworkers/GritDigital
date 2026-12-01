import { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  useReducedMotion,
} from 'framer-motion';
import { SECTION_REVEAL, STAGGER_CONTAINER, STAGGER_ITEM } from '../data/motionVariants';
import { PortfolioCardVisual } from './PortfolioMockup';

/**
 * Extracts crisp badge metric highlight (e.g. "+68%", "40 hrs/week", "3.2x")
 */
function splitMetric(metric = '') {
  const parts = metric.trim().split(' ');
  if (parts.length <= 1) return { stat: metric, rest: '' };
  if (parts[1]?.toLowerCase().includes('hrs')) {
    return { stat: `${parts[0]} ${parts[1]}`, rest: parts.slice(2).join(' ') };
  }
  return { stat: parts[0], rest: parts.slice(1).join(' ') };
}

function CompactCaseStudyCard({
  project,
  index,
  isSingleFeatured,
  onSelectProject,
  reducedMotion,
}) {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(160);
  const mouseY = useMotionValue(90);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 280, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 280, damping: 24 });

  const offWhiteGlow = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, rgba(250, 247, 242, 0.14), transparent 70%)`;

  const handleMouseMove = (e) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
    const normX = x / rect.width - 0.5;
    const normY = y / rect.height - 0.5;
    rawRotateY.set(normX * 6);
    rawRotateX.set(-normY * 5);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const indexNumber = String(index + 1).padStart(2, '0');
  const { stat, rest } = splitMetric(project.metric);

  return (
    <motion.div
      variants={STAGGER_ITEM}
      style={{ perspective: 950 }}
      className="h-full"
    >
      <motion.article
        ref={cardRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => onSelectProject(project)}
        style={
          reducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        animate={reducedMotion ? undefined : { y: isHovered ? -6 : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        className={`group relative flex h-full overflow-hidden rounded-[22px] border bg-white dark:bg-[#0D2136] cursor-pointer transition-all duration-400 ${
          isSingleFeatured
            ? 'flex-col lg:flex-row items-stretch'
            : 'flex-col justify-between'
        } ${
          isHovered
            ? 'border-[#F97316]/65 shadow-[0_26px_56px_-18px_rgba(249,115,22,0.22)]'
            : 'border-[#173B57]/13 dark:border-white/12 shadow-[0_14px_38px_-18px_rgba(11,31,51,0.11)] dark:shadow-[0_18px_42px_-18px_rgba(0,0,0,0.5)]'
        }`}
      >
        {/* Crisp Top Animated Accent Hairline (Cleanly Clipped Inside Rounded Card) */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 left-0 right-0 z-30 h-[3px] origin-left bg-gradient-to-r from-[#F97316] via-[#FB923C] to-[#EA580C] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isHovered ? 'scale-x-100' : 'scale-x-0'
          }`}
        />

        {/* TOP / LEFT: Compact Deep Navy Live Product Stage */}
        <div
          className={`relative overflow-hidden bg-[#0B1F33] p-4 ${
            isSingleFeatured ? 'lg:w-[48%] flex flex-col justify-center p-5' : ''
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-[0.14]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#F97316]/20 blur-2xl"
          />

          {/* Cursor-Tracking Off-White Spotlight on Dark Stage */}
          {!reducedMotion && (
            <motion.span
              aria-hidden="true"
              style={{ background: offWhiteGlow }}
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
          )}

          {/* Diagonal Off-White Glass Sheen Sweep */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-[#FAF7F2]/16 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[130%]"
          />

          {/* Minimal Stage Index Row */}
          <div className="relative z-10 mb-3 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#FAF7F2]/80">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
              CASE {indexNumber}
            </span>
            <span className="font-mono text-[9.5px] font-semibold text-[#94A3B8] truncate">
              {project.client}
            </span>
          </div>

          {/* Crisp Compact 1:1 Client Product UI */}
          <div className="relative z-10 transition-transform duration-300 group-hover:-translate-y-0.5">
            <PortfolioCardVisual projectId={project.id} />
          </div>
        </div>

        {/* BOTTOM / RIGHT: Compact Editorial Body with Floating Impact Pill */}
        <div
          className={`relative flex flex-1 flex-col justify-between p-5 ${
            isSingleFeatured ? 'lg:p-6 justify-center' : ''
          }`}
        >
          {/* Floating Overlapping Hero Metric Pill (Bridges Dark Preview & Card Surface) */}
          {!isSingleFeatured && (
            <div className="relative z-20 -mt-9 mb-3 inline-flex self-start items-baseline gap-2 rounded-xl border border-orange-200/80 dark:border-[#F97316]/40 bg-white dark:bg-[#091829] px-3.5 py-1.5 shadow-[0_10px_24px_-8px_rgba(11,31,51,0.18)]">
              <span className="font-display text-base font-extrabold tracking-tight text-[#F97316]">
                {stat}
              </span>
              {rest && (
                <span className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#0B1F33] dark:text-slate-200">
                  {rest}
                </span>
              )}
            </div>
          )}

          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200/80 dark:border-[#F97316]/35 bg-orange-50/80 dark:bg-[#F97316]/15 px-2.5 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#EA580C] dark:text-[#FDBA74]">
                {project.category}
              </span>

              {isSingleFeatured && (
                <span className="font-display text-sm font-extrabold text-[#F97316]">
                  {project.metric}
                </span>
              )}
            </div>

            <h3 className="font-display text-[17.5px] xl:text-[18.5px] font-extrabold tracking-tight text-[#0B1F33] dark:text-white leading-snug transition-colors duration-200 group-hover:text-[#F97316]">
              {project.title}
            </h3>

            <p className="text-[13px] text-[#173B57] dark:text-slate-300 leading-relaxed line-clamp-2">
              {project.summary}
            </p>
          </div>

          {/* Sleek Compact Footer: 2 Micro-Tags + Tactile Action Pill */}
          <div className="mt-4 pt-3.5 border-t border-[#173B57]/10 dark:border-white/10 flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5 min-w-0">
              {project.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[#173B57]/12 dark:border-white/12 bg-[#FAF7F2] dark:bg-white/[0.06] px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#0B1F33] dark:text-slate-200 truncate"
                >
                  {tag}
                </span>
              ))}
            </div>

            <span
              className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-display text-[11.5px] font-bold transition-all duration-300 ${
                isHovered
                  ? 'bg-[#F97316] text-white shadow-md shadow-[#F97316]/30'
                  : 'bg-[#0B1F33] dark:bg-white/12 text-white'
              }`}
            >
              <span>Case Study</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              >
                →
              </span>
            </span>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export default function PortfolioSection({
  portfolioFilter,
  setPortfolioFilter,
  portfolioCategories,
  filteredPortfolio,
  onSelectProject,
}) {
  const reducedMotion = useReducedMotion();
  const isSingle = filteredPortfolio.length === 1;

  return (
    <section
      id="case-studies"
      className="relative scroll-mt-16 py-16 sm:py-22 lg:py-24 bg-[#F5F0E6] dark:bg-[#06111D] text-[#0B1F33] dark:text-slate-100 border-t border-[#173B57]/15 dark:border-white/10 overflow-hidden transition-colors duration-300"
    >
      {/* Subtle Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-light-grid opacity-40"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 lg:pr-14 xl:pr-12">
        {/* Header + Sliding Filter Pills */}
        <motion.div
          {...SECTION_REVEAL}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" />
              <span>AI USE CASES</span>
            </div>
            <h2 className="font-display text-[1.9rem] leading-[1.14] font-extrabold text-[#0B1F33] dark:text-white sm:text-4xl lg:text-5xl">
              AI Systems Built for{' '}
              <span className="text-[#F97316]">Real Impact</span>
            </h2>
            <p className="text-sm sm:text-base text-[#173B57] dark:text-slate-300 leading-relaxed">
              Practical AI voice receptionists, CRM lead follow-up agents, and support assistants solving everyday business bottlenecks.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#173B57]/15 dark:border-white/12 bg-white dark:bg-[#0D2136] p-1.5 shadow-xs self-start lg:self-auto"
            role="tablist"
            aria-label="Filter Case Studies"
          >
            {portfolioCategories.map((category) => {
              const isSelected = portfolioFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setPortfolioFilter(category)}
                  className={`relative px-3.5 py-2 rounded-xl text-xs font-bold transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? 'text-white'
                      : 'text-[#173B57] dark:text-slate-300 hover:text-[#0B1F33] dark:hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="caseStudyFilterPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#F97316] to-[#EA580C] shadow-sm shadow-[#F97316]/25"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {isSelected && (
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    )}
                    <span>{category}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Compact Single-Viewport Grid (3-Col Balanced on All, Centered Compact Split on Filter) */}
        <motion.div
          key={portfolioFilter}
          variants={STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className={`mt-10 sm:mt-12 ${
            isSingle
              ? 'max-w-3xl mx-auto'
              : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 xl:gap-6 items-stretch'
          }`}
        >
          {filteredPortfolio.map((project, index) => (
            <CompactCaseStudyCard
              key={project.id}
              project={project}
              index={index}
              isSingleFeatured={isSingle}
              onSelectProject={onSelectProject}
              reducedMotion={Boolean(reducedMotion)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
