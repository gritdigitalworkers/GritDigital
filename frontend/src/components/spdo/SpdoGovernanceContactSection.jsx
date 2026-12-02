import { motion } from 'framer-motion';
import { AGENCY_INFO } from '../../data/agencyData';
import { SPDO_PROFILE } from '../../data/spdoData';
import { SocialIcon } from '../Icons';

export default function SpdoGovernanceContactSection({ onPartnerInquiry }) {
  const gritWhatsappUrl = `https://wa.me/${AGENCY_INFO.whatsappRaw}?text=${encodeURIComponent(
    'Hello Grit Digital! I visited the SPDO Development Sector page and would like to discuss a development or CSR collaboration.'
  )}`;

  return (
    <section
      id="spdo-contact"
      aria-labelledby="spdo-contact-heading"
      className="relative scroll-mt-16 py-16 sm:py-20 bg-[#FAF7F2] dark:bg-[#06111D] text-[#0B1F33] dark:text-slate-100 border-t border-[#173B57]/12 dark:border-white/10 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Official SPDO Head Office & Registration Details */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col justify-between rounded-[26px] border border-[#0B1F33]/10 dark:border-white/12 bg-white dark:bg-[#0A1A2C] p-6 sm:p-7 shadow-[0_20px_50px_-24px_rgba(11,31,51,0.12)] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)]"
          >
            <div className="space-y-4">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#F97316]">
                  OFFICIAL SPDO OFFICE
                </span>
                <h2
                  id="spdo-contact-heading"
                  className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-[#0B1F33] dark:text-white"
                >
                  {SPDO_PROFILE.fullName}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#173B57] dark:text-slate-300">
                  Chairperson-led independent non-profit registered in Punjab, Pakistan.
                </p>
              </div>

              <div className="space-y-2.5 text-sm">
                <div className="rounded-xl border border-[#0B1F33]/[0.08] dark:border-white/10 bg-[#FAF7F2]/75 dark:bg-[#0E2238]/90 p-3.5">
                  <span className="block font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#173B57]/70 dark:text-slate-400">
                    Head Office Address
                  </span>
                  <span className="mt-0.5 block font-semibold text-[#0B1F33] dark:text-white">
                    {SPDO_PROFILE.headquarters}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={`tel:${SPDO_PROFILE.phoneRaw}`}
                    className="rounded-xl border border-[#0B1F33]/[0.08] dark:border-white/10 bg-[#FAF7F2]/75 dark:bg-[#0E2238]/90 p-3.5 transition hover:border-[#F97316]/50"
                  >
                    <span className="block font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#173B57]/70 dark:text-slate-400">
                      Phone
                    </span>
                    <span className="mt-0.5 block font-semibold text-[#0B1F33] dark:text-white">
                      {SPDO_PROFILE.phoneDisplay}
                    </span>
                  </a>

                  <a
                    href={`mailto:${SPDO_PROFILE.email}`}
                    className="rounded-xl border border-[#0B1F33]/[0.08] dark:border-white/10 bg-[#FAF7F2]/75 dark:bg-[#0E2238]/90 p-3.5 transition hover:border-[#F97316]/50 min-w-0"
                  >
                    <span className="block font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#173B57]/70 dark:text-slate-400">
                      Official Email
                    </span>
                    <span className="mt-0.5 block font-semibold text-[#0B1F33] dark:text-white truncate">
                      {SPDO_PROFILE.email}
                    </span>
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#0B1F33]/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-mono text-[10.5px] font-semibold text-[#173B57] dark:text-slate-300">
                Registered · Est. {SPDO_PROFILE.established}
              </span>
              <a
                href={SPDO_PROFILE.website}
                target="_blank"
                rel="noreferrer"
                className="font-display font-bold text-[#F97316] hover:text-[#EA580C] transition-colors"
              >
                {SPDO_PROFILE.websiteDisplay} ↗
              </a>
            </div>
          </motion.div>

          {/* Right: Executive Development Sector Partnership CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 relative overflow-hidden rounded-[26px] border border-[#173B57]/40 bg-[#0B1F33] p-6 sm:p-8 lg:p-10 text-white shadow-[0_28px_70px_-24px_rgba(11,31,51,0.45)] flex flex-col justify-between"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-[0.12]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-20 h-64 w-64 rounded-full bg-[#F97316]/25 blur-[90px]"
            />

            <div className="relative z-10 space-y-4">
              <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" />
                <span>DEVELOPMENT SECTOR PARTNERSHIPS</span>
              </span>

              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight text-white">
                Partner With{' '}
                <span className="text-[#F97316]">Grit Digital × SPDO</span> for
                High-Impact Social Projects.
              </h3>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                Whether you represent an international NGO, donor agency, corporate CSR program, or public-sector initiative — we combine verified grassroots field delivery in South Punjab with modern AI, web, and M&amp;E reporting systems.
              </p>
            </div>

            <div className="relative z-10 mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onPartnerInquiry?.('SPDO Development Sector Partnership')
                }
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:brightness-105 px-6 py-3.5 font-display text-sm font-bold text-white shadow-lg shadow-[#F97316]/30 transition active:scale-[0.98] cursor-pointer"
              >
                <span>Start a Development Inquiry</span>
                <span aria-hidden="true">→</span>
              </button>

              <a
                href={gritWhatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 px-5 py-3.5 font-display text-sm font-bold text-white transition"
              >
                <SocialIcon
                  platform="whatsapp"
                  className="h-4 w-4 text-[#25D366]"
                />
                <span>WhatsApp Team</span>
              </a>

              <a
                href={SPDO_PROFILE.website}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white/15 px-5 py-3.5 font-display text-sm font-semibold text-slate-200 transition"
              >
                <span>Visit SPDO Site</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
