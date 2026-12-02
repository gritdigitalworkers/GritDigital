import { motion } from 'framer-motion';
import {
  SPDO_GRIT_COLLABORATION,
  SPDO_FIELD_INITIATIVES,
  SPDO_STAKEHOLDER_NETWORK,
} from '../../data/spdoData';
import { SECTION_REVEAL } from '../../data/motionVariants';
import { DynamicIcon } from '../Icons';

export default function SpdoPartnershipSection() {
  return (
    <section
      id="spdo-partnership"
      aria-labelledby="spdo-partnership-heading"
      className="relative scroll-mt-16 py-16 sm:py-22 lg:py-26 bg-[#F5F0E6] dark:bg-[#081523] text-[#0B1F33] dark:text-slate-100 border-t border-[#173B57]/12 dark:border-white/10 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        {/* PART 1: How SPDO & Grit Digital Work Together */}
        <div>
          <motion.div
            {...SECTION_REVEAL}
            className="mx-auto max-w-3xl text-center space-y-3"
          >
            <div className="inline-flex items-center gap-2 font-mono text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
              <span>STRATEGIC COLLABORATION</span>
            </div>
            <h2
              id="spdo-partnership-heading"
              className="font-display text-[1.85rem] leading-[1.14] font-extrabold text-[#0B1F33] dark:text-white sm:text-4xl lg:text-5xl"
            >
              How <span className="text-[#F97316]">SPDO &amp; Grit Digital</span>{' '}
              Deliver Together
            </h2>
            <p className="text-sm sm:text-base text-[#173B57] dark:text-slate-300 leading-relaxed">
              Uniting SPDO&apos;s grassroots development execution with Grit Digital&apos;s AI engineering, digital M&amp;E systems, and growth infrastructure for donor-funded, CSR, and public-impact programs.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-stretch">
            {SPDO_GRIT_COLLABORATION.map((item, idx) => (
              <motion.article
                key={item.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.42, delay: idx * 0.06 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[22px] border border-[#0B1F33]/10 dark:border-white/12 bg-white dark:bg-[#0D2136] p-5 sm:p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/50 hover:shadow-[0_20px_44px_-18px_rgba(11,31,51,0.16)]"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF7F2] dark:bg-white/[0.07] border border-[#0B1F33]/10 dark:border-white/12 text-[#F97316] transition-colors group-hover:bg-[#F97316] group-hover:text-white group-hover:border-transparent">
                      <DynamicIcon name={item.icon} className="h-4.5 w-4.5" />
                    </span>
                    <span className="font-mono text-xs font-bold text-[#F97316]">
                      {item.index}
                    </span>
                  </div>

                  <span className="inline-block rounded-full border border-[#F97316]/25 bg-[#F97316]/10 px-2.5 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#EA580C] dark:text-[#FDBA74]">
                    {item.badge}
                  </span>

                  <h3 className="mt-3 font-display text-[17px] font-extrabold text-[#0B1F33] dark:text-white leading-snug group-hover:text-[#F97316] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#173B57] dark:text-slate-300">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* PART 2: Key Grassroots Field Initiatives + Institutional Linkages */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                <span>ON-GROUND INITIATIVES · SOUTH PUNJAB</span>
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1F33] dark:text-white tracking-tight">
                Key Community Programs &amp;{' '}
                <span className="text-[#F97316]">Field Operations</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SPDO_FIELD_INITIATIVES.map((init) => (
                <div
                  key={init.title}
                  className="rounded-2xl border border-[#0B1F33]/10 dark:border-white/12 bg-white dark:bg-[#0D2136] p-5 shadow-2xs transition hover:border-[#F97316]/45"
                >
                  <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.15em] text-[#F97316]">
                    {init.tag}
                  </span>
                  <h4 className="mt-1.5 font-display text-base font-extrabold text-[#0B1F33] dark:text-white">
                    {init.title}
                  </h4>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#173B57] dark:text-slate-300">
                    {init.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Institutional & Stakeholder Coordination Card */}
          <div className="lg:col-span-5">
            <div className="rounded-[26px] border border-[#0B1F33]/10 dark:border-white/12 bg-white dark:bg-[#0A1A2C] p-6 sm:p-7 shadow-[0_20px_50px_-24px_rgba(11,31,51,0.14)] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)]">
              <span className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#F97316]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                <span>INSTITUTIONAL COORDINATION</span>
              </span>
              <h3 className="mt-2 font-display text-xl sm:text-2xl font-extrabold text-[#0B1F33] dark:text-white leading-snug">
                Trusted Network Across Government &amp; Civil Society
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#173B57] dark:text-slate-300">
                SPDO coordinates closely with local institutions and grassroots networks to ensure projects remain transparent, compliant, and community-owned.
              </p>

              <ul className="mt-5 space-y-2.5">
                {SPDO_STAKEHOLDER_NETWORK.map((partner) => (
                  <li
                    key={partner}
                    className="flex items-center gap-3 rounded-xl border border-[#0B1F33]/[0.08] dark:border-white/10 bg-[#FAF7F2]/80 dark:bg-[#0E2238]/90 px-3.5 py-2.5 text-sm font-semibold text-[#0B1F33] dark:text-slate-100"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F97316]/15 text-[#F97316] text-xs font-bold"
                    >
                      ✓
                    </span>
                    <span>{partner}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
