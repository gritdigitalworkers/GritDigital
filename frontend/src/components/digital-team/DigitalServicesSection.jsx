import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DIGITAL_SERVICES_TIERS } from '../../data/digitalTeamData';
import { SECTION_REVEAL } from '../../data/motionVariants';
import { DynamicIcon } from '../Icons';

const SERVICE_FILTERS = [
  { id: 'All', label: 'All Digital Services' },
  { id: 'Tier 2', label: 'Tier 2 · Growth' },
  { id: 'Tier 3', label: 'Tier 3 · Ads & Web' },
];

export default function DigitalServicesSection({ onSelectService }) {
  const [activeTier, setActiveTier] = useState('All');

  const filteredServices = DIGITAL_SERVICES_TIERS.filter(
    (service) => activeTier === 'All' || service.tier === activeTier
  );

  return (
    <section
      id="digital-services"
      aria-labelledby="digital-services-heading"
      className="relative scroll-mt-16 py-16 sm:py-22 lg:py-26 bg-[#FAF7F2] dark:bg-[#06111D] text-[#0B1F33] dark:text-slate-100 border-t border-[#173B57]/12 dark:border-white/10 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          {...SECTION_REVEAL}
          className="mx-auto max-w-3xl text-center space-y-3 sm:space-y-4"
        >
          <div className="inline-flex items-center gap-2 font-mono text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" />
            <span>TIER 2 &amp; TIER 3 · DIGITAL SERVICES</span>
          </div>
          <h2
            id="digital-services-heading"
            className="font-display text-[1.85rem] leading-[1.14] font-extrabold text-[#0B1F33] dark:text-white sm:text-4xl lg:text-5xl"
          >
            AI-Powered Growth &amp;{' '}
            <span className="text-[#F97316]">Supporting Web Systems</span>
          </h2>
          <p className="text-[13.5px] sm:text-base lg:text-lg text-[#173B57] dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
            The digital foundation your AI systems and campaigns run on — from Google &amp; AI search visibility and brand creative to Meta/Google Ads and high-speed websites.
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
          {/* Top Command Filter Bar */}
          <div className="mb-6 pb-4 border-b border-[#0B1F33]/10 dark:border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-3.5">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F97316] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#F97316]" />
              </span>
              <span className="font-mono text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[#0B1F33] dark:text-white">
                DIGITAL CAPABILITY MATRIX
              </span>
              <span className="inline-flex items-center rounded-full border border-[#0B1F33]/10 dark:border-white/12 bg-[#FAF7F2] dark:bg-white/[0.07] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#173B57] dark:text-slate-200">
                {filteredServices.length} Services
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Filter digital services by tier"
              className="inline-flex overflow-x-auto no-scrollbar items-center gap-1 rounded-full border border-[#0B1F33]/10 dark:border-white/12 bg-[#FAF7F2] dark:bg-[#0F243A] p-1 self-stretch sm:self-start md:self-auto"
            >
              {SERVICE_FILTERS.map((tab) => {
                const isSelected = activeTier === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTier(tab.id)}
                    className={`relative shrink-0 flex-1 sm:flex-initial rounded-full px-3.5 py-1.5 font-mono text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-wider transition-colors cursor-pointer text-center ${
                      isSelected
                        ? 'text-white'
                        : 'text-[#173B57] dark:text-slate-300 hover:text-[#0B1F33] dark:hover:text-white'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="digitalTierFilterPill"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#F97316] shadow-xs"
                      />
                    )}
                    <span className="relative z-10 whitespace-nowrap">
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2x2 Responsive Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-stretch">
            <AnimatePresence mode="popLayout">
              {filteredServices.map((service) => (
                <motion.article
                  layout
                  key={service.id}
                  id={service.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className="group scroll-mt-24 relative flex flex-col justify-between overflow-hidden rounded-[22px] border border-[#0B1F33]/[0.09] dark:border-white/10 bg-[#FAF7F2]/75 dark:bg-[#0E2238]/90 p-5 sm:p-6 lg:p-7 transition-all duration-300 hover:border-[#F97316]/55 hover:bg-white dark:hover:bg-[#122A44] hover:shadow-[0_22px_46px_-18px_rgba(11,31,51,0.16)]"
                >
                  {/* Top Orange Accent Hairline */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#F97316] via-[#FB923C] to-[#EA580C] transition-transform duration-400 group-hover:scale-x-100"
                  />

                  {/* Subtle Watermark Number */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -right-2 -bottom-4 font-display text-[5rem] font-black leading-none tracking-tighter text-[#0B1F33]/[0.03] dark:text-white/[0.04] transition-colors group-hover:text-[#F97316]/[0.08]"
                  >
                    {service.number}
                  </span>

                  <div className="relative z-10">
                    {/* Header Row */}
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#0B1F33]/10 dark:border-white/12 bg-white dark:bg-[#091829] text-[#F97316] shadow-2xs transition-all duration-300 group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-[#F97316] group-hover:to-[#EA580C] group-hover:text-white">
                        <DynamicIcon name={service.icon} className="h-5 w-5" />
                      </span>

                      <div className="flex items-center gap-1.5">
                        <span className="rounded-full border border-[#F97316]/30 bg-[#F97316]/10 px-2.5 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#EA580C] dark:text-[#FDBA74]">
                          {service.tier} · {service.badge}
                        </span>
                        <span className="font-mono text-xs font-bold text-[#173B57]/55 dark:text-slate-400">
                          {service.number}
                        </span>
                      </div>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#0B1F33] dark:text-white transition-colors group-hover:text-[#F97316]">
                      {service.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#173B57] dark:text-slate-300">
                      {service.summary}
                    </p>

                    {/* Full Deliverable Bullets */}
                    <ul className="mt-4 space-y-2 border-t border-[#0B1F33]/[0.08] dark:border-white/10 pt-4">
                      {service.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-[13px] leading-snug text-[#173B57] dark:text-slate-200"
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

                  {/* Bottom Tags + Action */}
                  <div className="relative z-10 mt-6 pt-4 border-t border-[#0B1F33]/[0.08] dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-[#0B1F33]/10 dark:border-white/12 bg-white dark:bg-white/[0.06] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#0B1F33] dark:text-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectService?.(service.formService)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1F33] dark:bg-[#F97316] hover:bg-[#F97316] dark:hover:bg-[#EA580C] px-4 py-2 font-display text-xs font-bold text-white transition-colors cursor-pointer"
                    >
                      <span>Start Project</span>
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
