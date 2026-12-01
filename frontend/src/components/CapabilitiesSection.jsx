import { motion } from 'framer-motion';
import { DETAILED_CAPABILITIES } from '../data/agencyData';
import { SECTION_REVEAL, STAGGER_CONTAINER, STAGGER_ITEM } from '../data/motionVariants';
import ServiceRowMockup from './ServiceRowMockup';
import { DynamicIcon } from './Icons';

export default function CapabilitiesSection({ onSelectService }) {
  return (
    <section
      id="capabilities"
      className="relative scroll-mt-16 py-16 sm:py-24 lg:py-28 bg-[#FAF7F2] dark:bg-[#081523] text-[#0B1F33] dark:text-slate-100 border-t border-[#173B57]/15 dark:border-white/10 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 lg:pr-14 xl:pr-12">
        {/* Section Heading */}
        <motion.div
          {...SECTION_REVEAL}
          className="mx-auto max-w-3xl text-center space-y-3.5"
        >
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
            <span>INDUSTRY AI SOLUTIONS</span>
          </div>
          <h2 className="font-display text-[1.9rem] leading-[1.15] font-extrabold text-[#0B1F33] dark:text-white sm:text-4xl lg:text-5xl">
            Ready-to-Adapt AI Systems for{' '}
            <span className="text-[#F97316]">Real Operations</span>
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-[#173B57] dark:text-slate-300 leading-relaxed">
            Built around the everyday bottlenecks each sector faces most — from 24/7 AI receptionists and lead qualification to private RAG knowledge and CRM workflows.
          </p>
        </motion.div>

        {/* 6 Staggered Clean Editorial Rows */}
        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-10 sm:mt-14"
        >
          {DETAILED_CAPABILITIES.map((cap, index) => {
            const indexNumber = String(index + 1).padStart(2, '0');

            return (
              <motion.article
                key={cap.id}
                variants={STAGGER_ITEM}
                className={`service-row-card group relative overflow-hidden border-t border-[#173B57]/15 dark:border-white/10 px-3 py-7 sm:px-6 sm:py-9 lg:px-8 lg:py-10 ${
                  index === DETAILED_CAPABILITIES.length - 1 ? 'border-b border-[#173B57]/15 dark:border-white/10' : ''
                }`}
              >
                {/* Pure Off-White / Soft Navy Sweep on Hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-[#FAF7F2] via-white to-transparent dark:from-white/[0.04] dark:via-white/[0.07] dark:to-transparent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />
                <span
                  aria-hidden="true"
                  className="service-white-sweep pointer-events-none absolute inset-y-0 left-0 w-2/5 bg-gradient-to-r from-transparent via-[#FAF7F2] dark:via-white/10 to-transparent"
                />

                <div className="relative z-10 grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-7 lg:gap-10">
                  {/* Left: Minimal UI/Icon Visual Card */}
                  <div className="md:col-span-4 lg:col-span-3">
                    <div className="w-full max-w-[340px] md:max-w-none rounded-2xl border border-[#173B57]/15 dark:border-white/12 bg-white dark:bg-[#0D2136] p-2.5 shadow-sm transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
                      <ServiceRowMockup serviceId={cap.mockupId} />
                    </div>
                  </div>

                  {/* Center: Category Badge, Title & Description */}
                  <div className="md:col-span-8 lg:col-span-5 space-y-2 sm:space-y-2.5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 dark:bg-[#F97316]/15 border border-orange-200 dark:border-[#F97316]/35 text-[#F97316] transition-transform duration-200 group-hover:scale-105">
                        <DynamicIcon name={cap.icon} className="h-4 w-4" />
                      </span>
                      <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F97316]">
                        <span>{indexNumber}</span>
                        <span>·</span>
                        <span>{cap.category}</span>
                      </div>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl lg:text-[26px] font-extrabold tracking-tight text-[#0B1F33] dark:text-white transition-colors duration-200 group-hover:text-[#F97316]">
                      {cap.title}
                    </h3>

                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#173B57] dark:text-slate-300">
                      {cap.description}
                    </p>
                  </div>

                  {/* Right: 3 Tech/Deliverable Pills + Tactile CTA */}
                  <div className="md:col-span-12 lg:col-span-4 flex flex-col justify-between space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {cap.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-xl border border-[#173B57]/15 dark:border-white/12 bg-white dark:bg-[#0D2136] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#0B1F33] dark:text-slate-200 shadow-2xs transition-colors group-hover:bg-orange-50/70 dark:group-hover:border-[#F97316]/40 dark:group-hover:bg-[#132B45]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        onClick={() => onSelectService(cap.formService || cap.title)}
                        className="group/btn inline-flex items-center gap-2 font-display text-xs sm:text-[13.5px] font-bold text-[#F97316] hover:text-[#EA580C] cursor-pointer transition-colors py-1"
                      >
                        <span>Discuss This Capability</span>
                        <span
                          aria-hidden="true"
                          className="inline-block transition-transform duration-200 group-hover/btn:translate-x-1"
                        >
                          →
                        </span>
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
