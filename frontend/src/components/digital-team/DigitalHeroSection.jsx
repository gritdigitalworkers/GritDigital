import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  DIGITAL_HERO_PILLARS,
  DIGITAL_HERO_STATS,
  DIGITAL_SERVICES_TIERS,
} from '../../data/digitalTeamData';
import { DynamicIcon } from '../Icons';

const REVEAL_EASE = [0.22, 1, 0.36, 1];

export default function DigitalHeroSection({ onBookAudit }) {
  return (
    <section
      id="digital-hero"
      aria-labelledby="digital-hero-heading"
      className="relative overflow-hidden bg-hero-light pt-22 pb-14 sm:pt-26 sm:pb-20 lg:pt-28 lg:pb-22 text-[#0B1F33] dark:text-slate-100 transition-colors duration-300"
    >
      {/* Subtle Architectural Grid & Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-light-grid opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[8%] h-[360px] w-[360px] rounded-full bg-[#F97316]/[0.12] blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[4%] h-[300px] w-[300px] rounded-full bg-[#173B57]/[0.08] dark:bg-[#173B57]/35 blur-[95px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Back to AI Home Pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: REVEAL_EASE }}
          className="mb-6"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#0B1F33]/12 dark:border-white/15 bg-white/90 dark:bg-[#0D2136] px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0B1F33] dark:text-slate-100 shadow-2xs transition hover:border-[#F97316] hover:text-[#F97316]"
          >
            <span aria-hidden="true">←</span>
            <span>Back to AI Home</span>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Headline, Copy, Pillars, CTAs & Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: REVEAL_EASE }}
            className="lg:col-span-7 space-y-5 text-left"
          >
            <div className="inline-flex items-center gap-2 font-mono text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" />
              <span>OUR DIGITAL TEAM · GROWTH, CREATIVE &amp; WEB</span>
            </div>

            <h1
              id="digital-hero-heading"
              className="font-display text-[2rem] leading-[1.09] sm:text-[2.85rem] lg:text-[3.35rem] xl:text-[3.65rem] font-extrabold tracking-[-0.03em] text-[#0B1F33] dark:text-white"
            >
              Digital Growth Systems Built to{' '}
              <span className="relative inline-block text-[#F97316] pb-1.5">
                Rank, Convert &amp; Scale.
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 bottom-0 h-[3.5px] sm:h-[4px] w-full rounded-full bg-[#F97316]"
                />
              </span>
            </h1>

            <p className="max-w-2xl text-[14.5px] sm:text-base lg:text-[17px] leading-[1.68] text-[#173B57] dark:text-slate-300">
              The growth engine behind your brand — uniting SEO &amp; AI search visibility, human-reviewed creative production, Meta &amp; Google performance ads, and high-speed websites under one roof.
            </p>

            {/* 3 Digital Focus Chips */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 pt-0.5">
              {DIGITAL_HERO_PILLARS.map((pillar) => (
                <a
                  key={pillar.label}
                  href={pillar.href}
                  className="inline-flex items-center gap-2 rounded-full border border-[#0B1F33]/14 dark:border-white/15 bg-white/90 dark:bg-[#0D2238]/85 px-3.5 py-1.5 font-display text-xs sm:text-[13px] font-semibold text-[#0B1F33] dark:text-slate-100 shadow-2xs transition-all duration-200 hover:border-[#F97316] hover:text-[#F97316] hover:-translate-y-0.5"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#F97316]"
                  />
                  <span>{pillar.label}</span>
                </a>
              ))}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href="#digital-services"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:opacity-95 px-6 sm:px-7 py-3.5 font-display text-sm sm:text-[15px] font-bold text-white shadow-lg shadow-[#F97316]/25 transition-all duration-200 cursor-pointer text-center"
              >
                <span>Explore Digital Services</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>

              <a
                href="#digital-team-roster"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#173B57]/20 dark:border-white/20 bg-white/90 dark:bg-[#0D2238]/90 hover:border-[#0B1F33] hover:bg-[#0B1F33] hover:text-white dark:hover:border-[#F97316] dark:hover:bg-[#F97316] dark:hover:text-white px-6 sm:px-7 py-3.5 font-display text-sm sm:text-[15px] font-bold text-[#0B1F33] dark:text-white shadow-xs transition-all duration-200 cursor-pointer text-center"
              >
                <span>Meet Our Digital Team</span>
              </a>
            </div>

            {/* 3 Trust Metrics */}
            <div className="max-w-xl pt-4 border-t border-[#173B57]/15 dark:border-white/12 grid grid-cols-3 gap-3 sm:gap-6">
              {DIGITAL_HERO_STATS.map((stat) => (
                <div key={stat.label} className="space-y-0.5">
                  <div className="font-display text-xl sm:text-2xl lg:text-[30px] font-extrabold text-[#0B1F33] dark:text-white tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-[10.5px] sm:text-xs font-semibold text-[#173B57] dark:text-slate-400 leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Interactive Digital Architecture Overview Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12, ease: REVEAL_EASE }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-[26px] border border-[#0B1F33]/10 dark:border-white/12 bg-white dark:bg-[#0A1A2C] p-5 sm:p-6 shadow-[0_26px_70px_-24px_rgba(11,31,51,0.16)] dark:shadow-[0_30px_75px_-24px_rgba(0,0,0,0.65)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#F97316] via-[#FB923C] to-[#EA580C]"
              />

              <div className="mb-4 flex items-center justify-between gap-2 pb-3 border-b border-[#0B1F33]/10 dark:border-white/10">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#F97316]" />
                  <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#0B1F33] dark:text-white">
                    DIGITAL GROWTH STACK
                  </span>
                </div>
                <span className="rounded-full bg-[#FAF7F2] dark:bg-white/[0.08] border border-[#0B1F33]/10 dark:border-white/12 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold text-[#173B57] dark:text-slate-300">
                  Tier 2 &amp; Tier 3
                </span>
              </div>

              <div className="space-y-2.5">
                {DIGITAL_SERVICES_TIERS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-[#0B1F33]/[0.08] dark:border-white/10 bg-[#FAF7F2]/75 dark:bg-[#0E2238]/90 p-3.5 transition-all duration-200 hover:border-[#F97316]/50 hover:bg-white dark:hover:bg-[#122B46] hover:shadow-sm"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#0B1F33]/10 dark:border-white/12 bg-white dark:bg-[#091829] text-[#F97316] transition-colors duration-200 group-hover:border-transparent group-hover:bg-[#F97316] group-hover:text-white">
                        <DynamicIcon name={item.icon} className="h-4.5 w-4.5" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-[10px] font-bold text-[#F97316]">
                            {item.number}
                          </span>
                          <span className="font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#173B57]/70 dark:text-slate-400">
                            {item.tierLabel}
                          </span>
                        </div>
                        <p className="font-display text-sm font-bold text-[#0B1F33] dark:text-white truncate transition-colors group-hover:text-[#F97316]">
                          {item.title}
                        </p>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#0B1F33]/10 dark:border-white/15 bg-white dark:bg-white/[0.07] text-xs font-bold text-[#0B1F33] dark:text-white transition-all group-hover:border-[#F97316] group-hover:bg-[#F97316] group-hover:text-white"
                    >
                      ↗
                    </span>
                  </a>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onBookAudit?.('SEO & AI Search Visibility')}
                className="mt-4 inline-flex w-full items-center justify-between rounded-xl bg-[#0B1F33] dark:bg-[#F97316] hover:bg-[#F97316] dark:hover:bg-[#EA580C] px-4 py-3 font-display text-xs sm:text-[13px] font-bold text-white transition-colors duration-200 cursor-pointer"
              >
                <span>Request a Custom Digital Growth Plan</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
