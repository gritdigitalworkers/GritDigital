import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SPDO_THEMATIC_SECTORS } from '../../data/spdoData';
import { SECTION_REVEAL } from '../../data/motionVariants';
import { DynamicIcon } from '../Icons';

const SECTOR_FILTERS = [
  'All Sectors',
  'Humanitarian & WASH',
  'Rights & Governance',
  'Livelihoods & Social',
];

export default function SpdoSectorsSection({ onSelectSector }) {
  const [activeFilter, setActiveFilter] = useState('All Sectors');

  const filteredSectors = SPDO_THEMATIC_SECTORS.filter(
    (sector) =>
      activeFilter === 'All Sectors' || sector.category === activeFilter
  );

  const gridCols =
    filteredSectors.length === 2
      ? 'sm:grid-cols-2 lg:grid-cols-2 max-w-4xl mx-auto'
      : 'sm:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      id="spdo-sectors"
      aria-labelledby="spdo-sectors-heading"
      className="relative scroll-mt-16 py-16 sm:py-22 lg:py-26 bg-[#FAF7F2] dark:bg-[#06111D] text-[#0B1F33] dark:text-slate-100 border-t border-[#173B57]/12 dark:border-white/10 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          {...SECTION_REVEAL}
          className="mx-auto max-w-3xl text-center space-y-3 sm:space-y-4"
        >
          <div className="inline-flex items-center gap-2 font-mono text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" />
            <span>THEMATIC DEVELOPMENT SECTORS</span>
          </div>
          <h2
            id="spdo-sectors-heading"
            className="font-display text-[1.85rem] leading-[1.14] font-extrabold text-[#0B1F33] dark:text-white sm:text-4xl lg:text-5xl"
          >
            Multi-Sector Programs for{' '}
            <span className="text-[#F97316]">Sustainable Impact</span>
          </h2>
          <p className="text-[13.5px] sm:text-base lg:text-lg text-[#173B57] dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Six core grassroots pillars led by SPDO across Multan and South Punjab — empowering women, youth, and underserved communities with measurable outcomes.
          </p>
        </motion.div>

        {/* Crisp Pure-White Modern Studio Board */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-9 sm:mt-12 overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] border border-[#0B1F33]/10 dark:border-white/12 bg-white dark:bg-[#0A1A2C] p-4 sm:p-6 lg:p-8 shadow-[0_24px_70px_-28px_rgba(11,31,51,0.12)] dark:shadow-[0_32px_80px_-24px_rgba(0,0,0,0.65)]"
        >
          {/* Command Filter Bar */}
          <div className="mb-6 pb-4 border-b border-[#0B1F33]/10 dark:border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F97316] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#F97316]" />
              </span>
              <span className="font-mono text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[#0B1F33] dark:text-white">
                SPDO SECTOR MATRIX
              </span>
              <span className="inline-flex items-center rounded-full border border-[#0B1F33]/10 dark:border-white/12 bg-[#FAF7F2] dark:bg-white/[0.07] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#173B57] dark:text-slate-200">
                {filteredSectors.length} Programs
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Filter SPDO development sectors"
              className="inline-flex overflow-x-auto no-scrollbar items-center gap-1 rounded-full border border-[#0B1F33]/10 dark:border-white/12 bg-[#FAF7F2] dark:bg-[#0F243A] p-1 self-stretch sm:self-start lg:self-auto"
            >
              {SECTOR_FILTERS.map((filter) => {
                const isSelected = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(filter)}
                    className={`relative shrink-0 rounded-full px-3.5 py-1.5 font-mono text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-wider transition-colors cursor-pointer text-center ${
                      isSelected
                        ? 'text-white'
                        : 'text-[#173B57] dark:text-slate-300 hover:text-[#0B1F33] dark:hover:text-white'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="spdoSectorFilterPill"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#F97316] shadow-xs"
                      />
                    )}
                    <span className="relative z-10 whitespace-nowrap">
                      {filter}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3x2 Responsive Sector Cards */}
          <div className={`grid grid-cols-1 ${gridCols} gap-4 sm:gap-5 items-stretch`}>
            <AnimatePresence mode="popLayout">
              {filteredSectors.map((sector) => (
                <motion.article
                  layout
                  key={sector.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[22px] border border-[#0B1F33]/[0.09] dark:border-white/10 bg-[#FAF7F2]/75 dark:bg-[#0E2238]/90 p-5 sm:p-6 transition-all duration-300 hover:border-[#F97316]/55 hover:bg-white dark:hover:bg-[#122A44] hover:shadow-[0_20px_44px_-18px_rgba(11,31,51,0.16)]"
                >
                  {/* Top Orange Accent Hairline */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#F97316] via-[#FB923C] to-[#EA580C] transition-transform duration-400 group-hover:scale-x-100"
                  />

                  {/* Subtle Watermark Numeral */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -right-2 -bottom-4 font-display text-[4.75rem] font-black leading-none tracking-tighter text-[#0B1F33]/[0.03] dark:text-white/[0.04] transition-colors group-hover:text-[#F97316]/[0.08]"
                  >
                    {sector.number}
                  </span>

                  <div className="relative z-10">
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#0B1F33]/10 dark:border-white/12 bg-white dark:bg-[#091829] text-[#F97316] shadow-2xs transition-all duration-300 group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-[#F97316] group-hover:to-[#EA580C] group-hover:text-white">
                        <DynamicIcon name={sector.icon} className="h-5 w-5" />
                      </span>

                      <div className="flex items-center gap-1.5">
                        <span className="rounded-full border border-[#F97316]/30 bg-[#F97316]/10 px-2.5 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#EA580C] dark:text-[#FDBA74]">
                          {sector.badge}
                        </span>
                        <span className="font-mono text-xs font-bold text-[#173B57]/50 dark:text-slate-400">
                          {sector.number}
                        </span>
                      </div>
                    </div>

                    <h3 className="font-display text-[17px] sm:text-lg font-extrabold tracking-tight text-[#0B1F33] dark:text-white leading-snug transition-colors group-hover:text-[#F97316]">
                      {sector.title}
                    </h3>

                    <p className="mt-2 text-[13px] sm:text-[13.5px] leading-relaxed text-[#173B57] dark:text-slate-300">
                      {sector.summary}
                    </p>

                    <ul className="mt-3.5 space-y-1.5 border-t border-[#0B1F33]/[0.07] dark:border-white/10 pt-3">
                      {sector.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 text-[12px] sm:text-[12.5px] leading-snug text-[#173B57]/90 dark:text-slate-300"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 mt-5 pt-3.5 border-t border-[#0B1F33]/[0.08] dark:border-white/10 flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1">
                      {sector.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[#0B1F33]/10 dark:border-white/12 bg-white dark:bg-white/[0.06] px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#0B1F33] dark:text-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectSector?.(`SPDO · ${sector.title}`)}
                      className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#0B1F33] dark:bg-[#F97316] hover:bg-[#F97316] dark:hover:bg-[#EA580C] px-3 py-1.5 font-display text-[11px] font-bold text-white transition-colors cursor-pointer"
                    >
                      <span>Partner</span>
                      <span aria-hidden="true">↗</span>
                    </button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
