import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  DIGITAL_INDUSTRY_SOLUTIONS,
  DIGITAL_WHY_CHOOSE_POINTS,
  DIGITAL_FAQS,
} from '../../data/digitalTeamData';
import { SECTION_REVEAL } from '../../data/motionVariants';
import { DynamicIcon } from '../Icons';

export default function DigitalIndustriesSection() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section
      id="digital-solutions"
      aria-labelledby="digital-industries-heading"
      className="relative py-16 sm:py-22 lg:py-26 bg-[#F5F0E6] dark:bg-[#081523] text-[#0B1F33] dark:text-slate-100 border-t border-[#173B57]/12 dark:border-white/10 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        {/* PART 1: Industry Solutions */}
        <div>
          <motion.div
            {...SECTION_REVEAL}
            className="mx-auto max-w-3xl text-center space-y-3"
          >
            <div className="inline-flex items-center gap-2 font-mono text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
              <span>INDUSTRY SOLUTIONS</span>
            </div>
            <h2
              id="digital-industries-heading"
              className="font-display text-[1.85rem] leading-[1.14] font-extrabold text-[#0B1F33] dark:text-white sm:text-4xl lg:text-5xl"
            >
              Tailored Digital Packages for{' '}
              <span className="text-[#F97316]">Key Sectors</span>
            </h2>
            <p className="text-sm sm:text-base text-[#173B57] dark:text-slate-300 leading-relaxed">
              Ready-to-adapt websites, search visibility, ad funnels, and automation aligned to the growth bottlenecks each industry faces most.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {DIGITAL_INDUSTRY_SOLUTIONS.map((sector, idx) => (
              <motion.article
                key={sector.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.42, delay: idx * 0.06 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[22px] border border-[#0B1F33]/10 dark:border-white/12 bg-white dark:bg-[#0D2136] p-5 sm:p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/50 hover:shadow-[0_20px_44px_-18px_rgba(11,31,51,0.16)]"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF7F2] dark:bg-white/[0.07] border border-[#0B1F33]/10 dark:border-white/12 text-[#F97316] transition-colors group-hover:bg-[#F97316] group-hover:text-white group-hover:border-transparent">
                      <DynamicIcon name={sector.icon} className="h-4.5 w-4.5" />
                    </span>
                    <span className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#F97316]">
                      {sector.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-extrabold text-[#0B1F33] dark:text-white group-hover:text-[#F97316] transition-colors">
                    {sector.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#173B57] dark:text-slate-300">
                    {sector.description}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-[#0B1F33]/[0.08] dark:border-white/10 flex flex-wrap gap-1.5">
                  {sector.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[#FAF7F2] dark:bg-white/[0.06] border border-[#0B1F33]/10 dark:border-white/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0B1F33] dark:text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* PART 2: Why Choose Grit Digital + Interactive FAQ Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Why Choose Grit Digital (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                <span>WHY GRIT DIGITAL</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1F33] dark:text-white tracking-tight">
                Marketing, Web &amp; AI{' '}
                <span className="text-[#F97316]">Working Together</span>
              </h3>
            </div>

            <div className="space-y-3">
              {DIGITAL_WHY_CHOOSE_POINTS.map((point) => (
                <div
                  key={point.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-[#0B1F33]/10 dark:border-white/12 bg-white dark:bg-[#0D2136] p-4 shadow-2xs"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F97316]/12 text-[#F97316]">
                    <DynamicIcon name={point.icon} className="h-4 w-4" />
                  </span>
                  <div>
                    <h4 className="font-display text-[15px] font-bold text-[#0B1F33] dark:text-white">
                      {point.title}
                    </h4>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#173B57] dark:text-slate-300">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Frequently Asked Questions (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                <span>FREQUENTLY ASKED QUESTIONS</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1F33] dark:text-white tracking-tight">
                Clear Answers Before{' '}
                <span className="text-[#F97316]">We Start</span>
              </h3>
            </div>

            <div className="space-y-2.5">
              {DIGITAL_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className={`overflow-hidden rounded-2xl border transition-colors ${
                      isOpen
                        ? 'border-[#F97316]/50 bg-white dark:bg-[#0D2136] shadow-sm'
                        : 'border-[#0B1F33]/10 dark:border-white/12 bg-white/85 dark:bg-[#0D2136]/80 hover:border-[#F97316]/35'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                    >
                      <span className="font-display text-sm sm:text-[15px] font-bold text-[#0B1F33] dark:text-white">
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm font-bold transition-all duration-200 ${
                          isOpen
                            ? 'rotate-45 border-[#F97316] bg-[#F97316] text-white'
                            : 'border-[#0B1F33]/15 dark:border-white/15 text-[#0B1F33] dark:text-white'
                        }`}
                      >
                        +
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: 'easeOut' }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-4 text-[13.5px] sm:text-sm leading-relaxed text-[#173B57] dark:text-slate-300 border-t border-[#0B1F33]/[0.07] dark:border-white/10 pt-3">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
