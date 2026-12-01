import { motion } from 'framer-motion';
import { SECTION_REVEAL } from '../../data/motionVariants';

const PENDING_DIGITAL_TEAM_SLOTS = [
  {
    index: '01',
    department: 'SEO & AI Search',
    role: 'SEO & GEO Strategist',
    note: 'Profile pending — photo & details will be added soon.',
  },
  {
    index: '02',
    department: 'Content & Creative',
    role: 'Creative & Brand Lead',
    note: 'Profile pending — photo & details will be added soon.',
  },
  {
    index: '03',
    department: 'Paid Acquisition',
    role: 'Performance Ads Specialist',
    note: 'Profile pending — photo & details will be added soon.',
  },
  {
    index: '04',
    department: 'Web & E-Commerce',
    role: 'Web & Store Engineer',
    note: 'Profile pending — photo & details will be added soon.',
  },
];

export default function DigitalTeamMembersSection() {
  return (
    <section
      id="digital-team-roster"
      aria-labelledby="digital-team-roster-heading"
      className="relative scroll-mt-16 py-16 sm:py-22 lg:py-26 bg-gradient-to-b from-[#FFFFFF] via-[#FAF7F2] to-[#F5F0E6] dark:from-[#06111D] dark:via-[#081523] dark:to-[#06111D] text-[#0B1F33] dark:text-slate-100 border-t border-[#173B57]/12 dark:border-white/10 transition-colors duration-300"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-light-grid opacity-45"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Pending Status Pill */}
        <motion.div
          {...SECTION_REVEAL}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 font-mono text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" />
              <span>OUR DIGITAL TEAM</span>
            </div>
            <h2
              id="digital-team-roster-heading"
              className="font-display text-[1.9rem] leading-[1.12] font-extrabold tracking-tight text-[#0B1F33] dark:text-white sm:text-4xl lg:text-[2.85rem]"
            >
              Digital Growth Team{' '}
              <span className="text-[#F97316]">Profiles Pending</span>
            </h2>
            <p className="text-sm sm:text-base text-[#173B57] dark:text-slate-300 leading-relaxed">
              Our dedicated SEO, Creative, Paid Ads, and Web &amp; E-Commerce specialists are being updated here shortly.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 self-start lg:self-end rounded-full border border-[#F97316]/30 bg-[#F97316]/10 dark:bg-[#F97316]/15 px-4 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F97316] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F97316]" />
            </span>
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#EA580C] dark:text-[#FDBA74]">
              Team Roster · Pending
            </span>
          </div>
        </motion.div>

        {/* 4 Architectural Pending Specialist Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {PENDING_DIGITAL_TEAM_SLOTS.map((slot, idx) => (
            <motion.article
              key={slot.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex flex-col overflow-hidden rounded-[22px] border border-dashed border-[#0B1F33]/18 dark:border-white/18 bg-white/90 dark:bg-[#0D2136]/90 p-2.5 shadow-[0_14px_34px_-18px_rgba(11,31,51,0.09)] dark:shadow-[0_18px_38px_-18px_rgba(0,0,0,0.45)] transition-all duration-300 hover:border-[#F97316]/55"
            >
              {/* Architectural Pending Portrait Placeholder */}
              <div className="relative flex aspect-[4/4.2] w-full flex-col items-center justify-center overflow-hidden rounded-[16px] bg-gradient-to-br from-[#0B1F33] via-[#102A44] to-[#173B57] text-center p-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-[0.14]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[#F97316]/25 blur-2xl"
                />

                <span className="pointer-events-none absolute top-2.5 right-2.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-white/90 backdrop-blur-md">
                  {slot.index}
                </span>

                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F97316]/40 bg-[#F97316]/15 text-[#F97316] shadow-inner">
                  <svg
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>

                <span className="relative z-10 mt-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#F97316]/35 bg-[#F97316]/15 px-3 py-1 font-mono text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#FDBA74]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                  <span>Pending</span>
                </span>
              </div>

              {/* Slot Metadata Footer */}
              <div className="flex flex-1 flex-col justify-between px-2.5 pt-3.5 pb-2.5">
                <div>
                  <span className="inline-block font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#F97316]">
                    {slot.department}
                  </span>
                  <h3 className="mt-1 font-display text-base font-extrabold tracking-tight text-[#0B1F33] dark:text-white leading-snug">
                    {slot.role}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#173B57]/80 dark:text-slate-300">
                    {slot.note}
                  </p>
                </div>

                <div className="mt-3.5 pt-3 border-t border-[#0B1F33]/[0.08] dark:border-white/10 flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-wider text-[#173B57]/65 dark:text-slate-400">
                  <span>Slot {slot.index}</span>
                  <span className="text-[#F97316]">Coming Soon</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
