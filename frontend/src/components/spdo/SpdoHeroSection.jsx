import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SPDO_PROFILE, SPDO_HERO_STATS } from '../../data/spdoData';

const REVEAL_EASE = [0.22, 1, 0.36, 1];

export default function SpdoHeroSection({ onPartnerInquiry }) {
  return (
    <section
      id="spdo-hero"
      aria-labelledby="spdo-hero-heading"
      className="relative overflow-hidden bg-hero-light pt-22 pb-14 sm:pt-26 sm:pb-20 lg:pt-28 lg:pb-22 text-[#0B1F33] dark:text-slate-100 transition-colors duration-300"
    >
      {/* Subtle Architectural Grid & Ambient Warm Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-light-grid opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[6%] h-[360px] w-[360px] rounded-full bg-[#F97316]/[0.12] blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[4%] h-[300px] w-[300px] rounded-full bg-[#173B57]/[0.08] dark:bg-[#173B57]/35 blur-[95px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Back Pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: REVEAL_EASE }}
          className="mb-6 flex flex-wrap items-center justify-between gap-3"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#0B1F33]/12 dark:border-white/15 bg-white/90 dark:bg-[#0D2136] px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0B1F33] dark:text-slate-100 shadow-2xs transition hover:border-[#F97316] hover:text-[#F97316]"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Home</span>
          </Link>

          <a
            href={SPDO_PROFILE.website}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#F97316]/30 bg-[#F97316]/10 px-3.5 py-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#EA580C] dark:text-[#FDBA74] transition hover:bg-[#F97316] hover:text-white"
          >
            <span>{SPDO_PROFILE.websiteDisplay}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Partnership Headline, Authentic Overview, CTAs & Institutional Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: REVEAL_EASE }}
            className="lg:col-span-7 space-y-5 text-left"
          >
            <div className="inline-flex items-center gap-2 font-mono text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" />
              <span>GRIT DIGITAL × SPDO · DEVELOPMENT SECTOR</span>
            </div>

            <h1
              id="spdo-hero-heading"
              className="font-display text-[2rem] leading-[1.09] sm:text-[2.75rem] lg:text-[3.2rem] xl:text-[3.5rem] font-extrabold tracking-[-0.03em] text-[#0B1F33] dark:text-white"
            >
              Shelter &amp; Peace Development Organization{' '}
              <span className="relative inline-block text-[#F97316] pb-1.5">
                (SPDO)
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 bottom-0 h-[3.5px] sm:h-[4px] w-full rounded-full bg-[#F97316]"
                />
              </span>
            </h1>

            <p className="max-w-2xl text-[14.5px] sm:text-base lg:text-[17px] leading-[1.68] text-[#173B57] dark:text-slate-300">
              Partnering with <strong className="font-semibold text-[#0B1F33] dark:text-white">Grit Digital</strong> as our dedicated <strong className="font-semibold text-[#0B1F33] dark:text-white">Development Sector</strong> wing — combining SPDO&apos;s grassroots community mandate since 2010 in Multan &amp; South Punjab with modern AI, data, and digital transformation systems.
            </p>

            {/* Legal & Sector Badges */}
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              {SPDO_PROFILE.registrations.map((reg) => (
                <span
                  key={reg}
                  className="inline-flex items-center gap-2 rounded-full border border-[#0B1F33]/14 dark:border-white/15 bg-white/90 dark:bg-[#0D2238]/85 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#0B1F33] dark:text-slate-100 shadow-2xs"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                  />
                  <span>{reg}</span>
                </span>
              ))}
            </div>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() =>
                  onPartnerInquiry?.('SPDO Development Sector Partnership')
                }
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:opacity-95 px-6 sm:px-7 py-3.5 font-display text-sm sm:text-[15px] font-bold text-white shadow-lg shadow-[#F97316]/25 transition-all duration-200 cursor-pointer text-center"
              >
                <span>Collaborate on a Project</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </button>

              <a
                href={SPDO_PROFILE.website}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#173B57]/20 dark:border-white/20 bg-white/90 dark:bg-[#0D2238]/90 hover:border-[#0B1F33] hover:bg-[#0B1F33] hover:text-white dark:hover:border-[#F97316] dark:hover:bg-[#F97316] dark:hover:text-white px-6 sm:px-7 py-3.5 font-display text-sm sm:text-[15px] font-bold text-[#0B1F33] dark:text-white shadow-xs transition-all duration-200 text-center"
              >
                <span>Visit Official SPDO Site</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            {/* 4 Verified Institutional Facts */}
            <div className="pt-4 border-t border-[#173B57]/15 dark:border-white/12 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
              {SPDO_HERO_STATS.map((stat) => (
                <div key={stat.label} className="space-y-0.5">
                  <div className="font-display text-lg sm:text-xl lg:text-[22px] font-extrabold text-[#0B1F33] dark:text-white tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-[11px] font-semibold text-[#173B57] dark:text-slate-400 leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Official Vision, Mission & Institutional Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12, ease: REVEAL_EASE }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-[26px] border border-[#0B1F33]/10 dark:border-white/12 bg-white dark:bg-[#0A1A2C] p-5 sm:p-6 shadow-[0_26px_70px_-24px_rgba(11,31,51,0.16)] dark:shadow-[0_30px_75px_-24px_rgba(0,0,0,0.65)] space-y-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#F97316] via-[#FB923C] to-[#EA580C]"
              />

              {/* Institutional Header */}
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0B1F33]/10 dark:border-white/10">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#F97316]" />
                  <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#0B1F33] dark:text-white">
                    INSTITUTIONAL MANDATE
                  </span>
                </div>
                <span className="rounded-full bg-[#FAF7F2] dark:bg-white/[0.08] border border-[#0B1F33]/10 dark:border-white/12 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold text-[#173B57] dark:text-slate-300">
                  Est. {SPDO_PROFILE.established}
                </span>
              </div>

              {/* Vision Block */}
              <div className="rounded-2xl border border-[#0B1F33]/[0.08] dark:border-white/10 bg-[#FAF7F2]/80 dark:bg-[#0E2238]/90 p-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#F97316]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                  <span>Our Vision</span>
                </span>
                <p className="mt-1.5 text-[13.5px] sm:text-sm leading-relaxed text-[#0B1F33] dark:text-slate-100 font-medium">
                  &ldquo;{SPDO_PROFILE.vision}&rdquo;
                </p>
              </div>

              {/* Mission Block */}
              <div className="rounded-2xl border border-[#0B1F33]/[0.08] dark:border-white/10 bg-[#FAF7F2]/80 dark:bg-[#0E2238]/90 p-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#F97316]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                  <span>Our Mission</span>
                </span>
                <p className="mt-1.5 text-[13.5px] sm:text-sm leading-relaxed text-[#173B57] dark:text-slate-300">
                  {SPDO_PROFILE.mission}
                </p>
              </div>

              {/* Compact Origin & Governance Strip */}
              <div className="rounded-2xl bg-[#0B1F33] dark:bg-[#071422] p-4 text-white">
                <span className="block font-mono text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#F97316]">
                  {SPDO_PROFILE.status}
                </span>
                <p className="mt-1 text-xs sm:text-[13px] text-slate-200 leading-relaxed">
                  {SPDO_PROFILE.foundersNote} — headquartered in Multan, working across South Punjab with communities, civil society, and district institutions.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
