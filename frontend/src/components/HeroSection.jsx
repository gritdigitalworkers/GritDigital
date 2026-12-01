import { motion } from 'framer-motion';
import { HERO_TRUST_STATS } from '../data/agencyData';
import { HeroNetworkCanvas } from './HeroNetworkCanvas';
import { AnimatedStatValue } from './MotionPrimitives';
import HeroAI3DModel from './HeroAI3DModel';

const HERO_PILLARS = [
  { label: 'AI Agents & Automation', href: '#ai-solutions' },
  { label: 'AI Voice & Chatbots', href: '#ai-solutions' },
  { label: 'AI Sales & Knowledge', href: '#capabilities' },
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-hero-light pt-20 pb-12 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-20 text-[#0B1F33] dark:text-slate-100 transition-colors duration-300"
    >
      {/* Subtle Architectural Constellation Mesh */}
      <HeroNetworkCanvas />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Headline, Subheadline, 3 Pillar Chips, Primary CTAs, 3 Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-4 sm:space-y-5 text-left"
          >
            {/* Hero Display Headline */}
            <h1 className="font-display text-[2rem] leading-[1.1] sm:text-[2.8rem] lg:text-[3.25rem] xl:text-[3.65rem] font-extrabold tracking-[-0.03em] text-[#0B1F33] dark:text-white">
              <span className="block">Build Smarter. Work Faster.</span>
              <span className="relative mt-1 inline-block text-[#F97316] pb-1.5">
                Grow Further with AI &amp; Technology.
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 bottom-0 h-[3.5px] sm:h-[4px] w-full rounded-full bg-[#F97316]"
                />
              </span>
            </h1>

            {/* Subheadline */}
            <p className="max-w-xl text-[14.5px] sm:text-base lg:text-[17px] text-[#173B57] dark:text-slate-300 leading-[1.65] font-normal">
              We build practical AI systems that save time, capture revenue, and improve customer response — from autonomous agents and 24/7 voice receptionists to custom RAG assistants and CRM automation.
            </p>

            {/* 3 Core Focus Pills: AI Solutions · Custom Software · Business Automation */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 pt-0.5">
              {HERO_PILLARS.map((pillar) => (
                <a
                  key={pillar.label}
                  href={pillar.href}
                  className="inline-flex items-center gap-2 rounded-full border border-[#0B1F33]/14 dark:border-white/15 bg-white/90 dark:bg-[#0D2238]/85 px-3.5 py-1.5 font-display text-xs sm:text-[13px] font-semibold text-[#0B1F33] dark:text-slate-100 shadow-2xs transition-all duration-200 hover:border-[#F97316] hover:text-[#F97316] dark:hover:border-[#F97316] dark:hover:text-[#F97316] hover:-translate-y-0.5"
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
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5 pt-1.5">
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#ai-solutions"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:opacity-95 px-6 sm:px-7 py-3.5 font-display text-sm sm:text-[15px] font-bold text-white shadow-lg shadow-[#F97316]/30 transition-all duration-200 cursor-pointer text-center"
              >
                <span>Explore Our Services</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#173B57]/20 dark:border-white/20 bg-white/90 dark:bg-[#0D2238]/90 hover:border-[#0B1F33] hover:bg-[#0B1F33] hover:text-white dark:hover:border-[#F97316] dark:hover:bg-[#F97316] dark:hover:text-white px-7 py-3.5 font-display text-sm sm:text-[15px] font-bold text-[#0B1F33] dark:text-white shadow-xs transition-all duration-200 cursor-pointer text-center"
              >
                <span>Let&apos;s Talk</span>
              </motion.a>
            </div>

            {/* 3 Animated Trust Metrics Row */}
            <div className="max-w-xl pt-4 border-t border-[#173B57]/15 dark:border-white/12 grid grid-cols-3 gap-2 sm:gap-6">
              {HERO_TRUST_STATS.map((stat) => (
                <div key={stat.label} className="space-y-0.5">
                  <div className="font-display text-xl sm:text-2xl lg:text-[32px] font-extrabold text-[#0B1F33] dark:text-white tracking-tight tabular-nums">
                    <AnimatedStatValue value={stat.value} />
                  </div>
                  <div className="text-[10px] sm:text-xs font-semibold text-[#173B57] dark:text-slate-400 leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D AI Neural Constellation Sphere */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative flex items-center justify-center w-full mt-4 sm:mt-6 lg:mt-0"
          >
            <HeroAI3DModel />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
