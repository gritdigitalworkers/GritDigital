import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const REVEAL_EASE = [0.22, 1, 0.36, 1];

const SPDO_PREVIEW_MODULES = [
  {
    index: '01',
    tag: 'Module 01',
    title: 'Strategy & Discovery',
    description:
      'Dedicated SPDO planning modules and structured workflows currently under active development inside the SPDO workspace.',
    meta: 'Architecture Ready',
    status: 'Coming Soon',
  },
  {
    index: '02',
    tag: 'Module 02',
    title: 'Execution & Delivery',
    description:
      'Modular SPDO components designed for scalable operations, real-time visibility, and frictionless client collaboration.',
    meta: 'In Development',
    status: 'Coming Soon',
  },
  {
    index: '03',
    tag: 'Module 03',
    title: 'Automation & Insights',
    description:
      'AI-powered reporting, workflow orchestration, and performance tracking tailored specifically for the SPDO portal.',
    meta: 'Launching Next',
    status: 'Coming Soon',
  },
];

export default function SpdoComingSoon({ onBookAudit }) {
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notified, setNotified] = useState(false);

  const handleNotifySubmit = (e) => {
    e.preventDefault();
    if (!notifyEmail.trim()) return;
    setNotified(true);
    setNotifyEmail('');
  };

  return (
    <section
      aria-labelledby="spdo-heading"
      className="relative overflow-hidden bg-[#FAF7F2] dark:bg-[#06111D] pt-24 pb-16 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28 transition-colors duration-300"
    >
      {/* Subtle Architectural Grid & Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.14]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(11, 31, 51, 0.14) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[360px] w-[680px] -translate-x-1/2 rounded-full bg-[#F97316]/[0.09] dark:bg-[#F97316]/[0.12] blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Back Pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: REVEAL_EASE }}
          className="mb-8 flex justify-center sm:justify-start"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#0B1F33]/12 dark:border-white/12 bg-white/90 dark:bg-[#0D2136] px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0B1F33] dark:text-slate-100 shadow-2xs transition hover:border-[#F97316] hover:text-[#F97316]"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Home</span>
          </Link>
        </motion.div>

        {/* Hero Centerpiece Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: REVEAL_EASE }}
          className="relative overflow-hidden rounded-[28px] sm:rounded-[34px] border border-[#0B1F33]/10 dark:border-white/10 bg-white dark:bg-[#0A1A2C] px-5 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16 shadow-[0_24px_60px_-24px_rgba(11,31,51,0.12)] dark:shadow-[0_28px_70px_-24px_rgba(0,0,0,0.65)]"
        >
          {/* Top Brand Accent Hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-[#F97316] to-transparent"
          />

          <div className="mx-auto max-w-3xl text-center">
            {/* Live Coming Soon Status Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#F97316]/25 bg-[#F97316]/[0.08] dark:bg-[#F97316]/15 px-4 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F97316] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F97316]" />
              </span>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
                Coming Soon
              </span>
            </div>

            <h1
              id="spdo-heading"
              className="mt-5 font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B1F33] dark:text-white"
            >
              <span className="text-[#F97316]">SPDO</span> Experience
              <span className="block mt-1.5 text-xl sm:text-2xl lg:text-[1.75rem] font-semibold tracking-tight text-[#173B57] dark:text-slate-300">
                Dedicated Portal &amp; Modules · Launching Soon
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm sm:text-base lg:text-[17px] leading-relaxed text-[#334155] dark:text-slate-300">
              We are preparing the dedicated SPDO experience with custom modules, intelligent automation, and modern design engineered by Grit Digital.
            </p>

            {/* Notify Me Form */}
            <form
              onSubmit={handleNotifySubmit}
              className="mx-auto mt-8 flex max-w-md flex-col gap-2.5 sm:flex-row sm:items-center"
            >
              <input
                type="email"
                required
                aria-label="Work email for SPDO launch notification"
                placeholder="Enter your email for launch updates"
                value={notifyEmail}
                onChange={(e) => {
                  setNotifyEmail(e.target.value);
                  if (notified) setNotified(false);
                }}
                className="h-12 flex-1 rounded-full border border-[#0B1F33]/15 dark:border-white/15 bg-[#FAF7F2] dark:bg-[#0D2136] px-5 text-sm text-[#0B1F33] dark:text-white placeholder:text-slate-400 focus:border-[#F97316] focus:bg-white dark:focus:bg-[#102945] focus:outline-none focus:ring-2 focus:ring-[#F97316]/20 transition"
              />
              <button
                type="submit"
                className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F97316] to-[#EA580C] px-6 font-display text-sm font-semibold text-white shadow-md shadow-[#F97316]/20 transition hover:brightness-105 active:scale-[0.98] cursor-pointer"
              >
                <span>{notified ? '✓ Added to Waitlist' : 'Notify Me'}</span>
              </button>
            </form>

            {notified && (
              <p className="mt-3 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                You&apos;re on the list — we&apos;ll notify you as soon as SPDO launches.
              </p>
            )}
          </div>

          {/* Upcoming SPDO Modules Preview Grid */}
          <div className="mt-12 sm:mt-14 pt-10 border-t border-[#0B1F33]/10 dark:border-white/10">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#F97316]" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#0B1F33] dark:text-slate-200">
                  Preview · SPDO Workspace Roadmap
                </span>
              </div>
              <span className="font-mono text-[11px] text-[#64748B] dark:text-slate-400">
                03 Core Modules Preparing for Release
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
              {SPDO_PREVIEW_MODULES.map((item, idx) => (
                <motion.div
                  key={item.index}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.1 + idx * 0.08,
                    ease: REVEAL_EASE,
                  }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#0B1F33]/10 dark:border-white/10 bg-[#FAF7F2]/75 dark:bg-[#0D2136]/80 p-5 sm:p-6 transition-all duration-300 hover:border-[#F97316]/45 hover:bg-white dark:hover:bg-[#102945] hover:shadow-[0_14px_30px_-14px_rgba(11,31,51,0.16)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[#F97316]">
                        {item.index}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F97316]/25 bg-[#F97316]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#F97316]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                        {item.status}
                      </span>
                    </div>

                    <p className="mt-4 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#64748B] dark:text-slate-400">
                      {item.tag}
                    </p>
                    <h2 className="mt-1 font-display text-lg font-bold tracking-tight text-[#0B1F33] dark:text-white">
                      {item.title}
                    </h2>
                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#475569] dark:text-slate-300">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#0B1F33]/8 dark:border-white/10 pt-3.5">
                    <span className="font-mono text-[11px] font-medium text-[#173B57] dark:text-slate-300">
                      {item.meta}
                    </span>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                      Soon
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom Direct Consultation CTA */}
          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#0B1F33]/10 dark:border-white/10 bg-[#0B1F33] dark:bg-[#071422] px-6 py-5 text-center sm:flex-row sm:text-left">
            <div>
              <p className="font-display text-base sm:text-lg font-bold text-white">
                Want to collaborate with us on SPDO or a custom solution?
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-300">
                Talk directly with the Grit Digital engineering team today.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onBookAudit?.()}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#F97316] px-5 py-2.5 font-display text-sm font-semibold text-white transition hover:bg-[#EA580C] active:scale-[0.98] cursor-pointer"
            >
              <span>Book Free AI Audit</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
