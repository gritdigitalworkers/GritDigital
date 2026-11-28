import { motion } from 'framer-motion';
import { HERO_TRUST_STATS } from '../data/agencyData';
import { HeroNetworkCanvas } from './HeroNetworkCanvas';
import { AnimatedStatValue } from './MotionPrimitives';
import HeroAI3DModel from './HeroAI3DModel';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-hero-light pt-20 pb-12 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-20 text-[#0B1F33]"
    >
      {/* Subtle Architectural Constellation Mesh & 3D Globe */}
      <HeroNetworkCanvas />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Badge, Headline, Subheadline, Primary CTAs, 3 Animated Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-4 sm:space-y-6 text-left"
          >
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#173B57]/20 bg-white/90 backdrop-blur-md px-3.5 py-1.5 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[#0B1F33] shadow-xs">
              <span className="h-2 w-2 rounded-full bg-[#F97316] animate-pulse" />
              <span>ENTERPRISE AI &amp; FULL-STACK ENGINEERING</span>
            </div>

            {/* Exact 3-Part Hierarchy Headline */}
            <h1 className="font-display text-[1.95rem] leading-[1.12] sm:text-[2.75rem] lg:text-[3.25rem] xl:text-[3.75rem] font-extrabold tracking-[-0.03em] text-[#0B1F33]">
              <span className="block">Intelligent</span>
              <span className="relative my-1 inline-block text-[#F97316] pb-1.5">
                AI Chatbots &amp; Custom Software
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 bottom-0 h-[3.5px] sm:h-[4px] w-full rounded-full bg-[#F97316]"
                />
              </span>
              <span className="block text-[#0B1F33]">
                Built for Ambitious Businesses Worldwide.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="max-w-xl text-[14.5px] sm:text-base lg:text-[17px] text-[#173B57] leading-[1.65] font-normal">
              We design and deploy custom AI agents, 24/7 RAG-powered chatbots, scalable full-stack web applications, and technical SEO systems that automate operations and multiply revenue.
            </p>

            {/* Primary Executive CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5 pt-1">
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:opacity-95 px-6 sm:px-7 py-3.5 font-display text-sm sm:text-[15px] font-bold text-white shadow-lg shadow-[#F97316]/30 transition-all duration-200 cursor-pointer text-center"
              >
                <span>Book Free AI Audit</span>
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
                href="#ai-solutions"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#173B57]/20 bg-white/90 hover:border-[#0B1F33] hover:bg-[#0B1F33] hover:text-white px-6 py-3.5 font-display text-sm sm:text-[15px] font-bold text-[#0B1F33] shadow-xs transition-all duration-200 cursor-pointer text-center"
              >
                <span>Explore AI Solutions</span>
              </motion.a>
            </div>

            {/* 3 Animated Trust Metrics Row */}
            <div className="max-w-xl pt-4 border-t border-[#173B57]/15 grid grid-cols-3 gap-2 sm:gap-6">
              {HERO_TRUST_STATS.map((stat) => (
                <div key={stat.label} className="space-y-0.5">
                  <div className="font-display text-xl sm:text-2xl lg:text-[32px] font-extrabold text-[#0B1F33] tracking-tight tabular-nums">
                    <AnimatedStatValue value={stat.value} />
                  </div>
                  <div className="text-[10px] sm:text-xs font-semibold text-[#173B57] leading-snug">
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
