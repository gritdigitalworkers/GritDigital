import { motion } from 'framer-motion';
import { AGENCY_INFO, FORM_PRIMARY_SERVICES } from '../data/agencyData';
import { SECTION_REVEAL } from '../data/motionVariants';
import { SocialIcon } from './Icons';

export default function ContactSection({
  formData,
  setFormData,
  formStatus,
  setFormStatus,
  handleContactSubmit,
  whatsappDirectUrl,
}) {
  return (
    <section
      id="contact"
      className="relative scroll-mt-16 py-12 sm:py-20 lg:py-28 bg-[#F5F0E6] text-[#0B1F33] border-t border-[#173B57]/15"
    >
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        {/* Rich Deep Navy Split CTA Box (#0B1F33) */}
        <motion.div
          {...SECTION_REVEAL}
          className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#173B57]/40 bg-[#0B1F33] p-4.5 sm:p-8 lg:p-14 text-white shadow-[0_20px_60px_-15px_rgba(11,31,51,0.35)]"
        >
          <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-15" />
          <div className="pointer-events-none absolute -top-28 -left-24 h-80 w-80 rounded-full bg-[#F97316]/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -right-24 h-80 w-80 rounded-full bg-[#EA580C]/10 blur-3xl" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: CTA Copy + 3 Contact Badges */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-3 py-1 font-mono text-[9.5px] sm:text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#F97316]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" />
                <span>FREE 30-MINUTE STRATEGY AUDIT</span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.65rem] font-extrabold tracking-tight leading-[1.18] text-white">
                Ready to Automate &amp; Scale Your Business?
              </h2>

              <p className="text-[13.5px] sm:text-base lg:text-[17px] text-[#CBD5E1] leading-relaxed max-w-xl">
                Book a free 30-minute strategy call. We’ll show you exactly how AI chatbots, custom software, and SEO can grow your revenue.
              </p>

              {/* 3 Structured Contact Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-1 gap-2.5 sm:gap-3 pt-1">
                <a
                  href={`mailto:${AGENCY_INFO.email}`}
                  className="group flex items-center gap-3 rounded-xl sm:rounded-2xl border border-white/10 bg-white/[0.05] p-3 sm:p-3.5 transition-colors hover:border-[#F97316] hover:bg-white/[0.09]"
                >
                  <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-white/[0.08] border border-white/15 text-[#F97316]">
                    <svg className="h-4 w-4 sm:h-4.5 sm:w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="block font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#FAF7F2]/65">
                      Email
                    </span>
                    <span className="block font-display text-xs sm:text-[14px] font-bold text-white truncate group-hover:text-[#F97316] transition-colors">
                      {AGENCY_INFO.email}
                    </span>
                  </div>
                </a>

                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-3 rounded-xl sm:rounded-2xl border border-white/10 bg-white/[0.05] p-3 sm:p-3.5 transition-colors hover:border-[#25D366] hover:bg-white/[0.09]"
                >
                  <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-white/[0.08] border border-white/15 text-[#25D366]">
                    <SocialIcon platform="whatsapp" className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="block font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#FAF7F2]/65">
                      WhatsApp
                    </span>
                    <span className="block font-display text-xs sm:text-[14px] font-bold text-white group-hover:text-[#25D366] transition-colors">
                      {AGENCY_INFO.phone}
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-3 rounded-xl sm:rounded-2xl border border-white/10 bg-white/[0.05] p-3 sm:p-3.5">
                  <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-white/[0.08] border border-white/15 text-[#F97316]">
                    <svg className="h-4 w-4 sm:h-4.5 sm:w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="block font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#FAF7F2]/65">
                      Response Time
                    </span>
                    <span className="block font-display text-xs sm:text-[14px] font-bold text-white">
                      {AGENCY_INFO.responseTime}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Crisp White Contact Form Card */}
            <div className="lg:col-span-6 w-full">
              <div className="rounded-xl sm:rounded-3xl border border-[#173B57]/15 bg-white p-4 sm:p-7 lg:p-9 text-[#0B1F33] shadow-xl">
                <div className="mb-4 sm:mb-5">
                  <h3 className="font-display text-lg sm:text-2xl font-extrabold text-[#0B1F33]">
                    Start Your AI &amp; Growth Roadmap
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#64748B]">
                    Share your goals and we will prepare a custom technical scope before our call.
                  </p>
                </div>

                {formStatus.submitted ? (
                  <div className="rounded-xl sm:rounded-2xl border border-[#173B57]/15 bg-[#FAF7F2] p-5 sm:p-7 text-center space-y-3.5">
                    <div className="mx-auto flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#F97316] text-white shadow-lg shadow-[#F97316]/30">
                      <svg className="h-6 w-6 sm:h-7 sm:w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-display text-lg sm:text-xl font-extrabold text-[#0B1F33]">
                        Consultation Request Sent!
                      </h4>
                      <p className="mt-1 text-xs sm:text-sm text-[#475569]">
                        Thank you, <strong>{formData.fullName || 'Partner'}</strong>. Our team received your inquiry for{' '}
                        <strong className="text-[#F97316]">{formData.service}</strong> and will reply within 2 hours.
                      </p>
                    </div>
                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2.5">
                      <a
                        href={whatsappDirectUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F97316] to-[#EA580C] px-5 py-3 text-xs sm:text-sm font-bold text-white hover:opacity-95 transition"
                      >
                        <SocialIcon platform="whatsapp" className="h-4 w-4" />
                        <span>Fast-Track on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          setFormStatus({ submitting: false, submitted: false, error: null })
                        }
                        className="w-full sm:w-auto rounded-xl border border-[#173B57]/20 bg-white px-5 py-3 text-xs font-bold text-[#0B1F33] hover:bg-[#FAF7F2] transition cursor-pointer"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-3 sm:space-y-3.5">
                    <div>
                      <label htmlFor="cta-fullName" className="sr-only">
                        Full Name
                      </label>
                      <input
                        id="cta-fullName"
                        type="text"
                        required
                        placeholder="Full Name"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full rounded-xl border border-[#173B57]/15 bg-[#FAF7F2] px-3.5 py-3 sm:px-4 sm:py-3.5 text-base sm:text-sm text-[#0B1F33] placeholder:text-[#173B57]/60 focus:border-[#F97316] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#F97316]/15 transition"
                      />
                    </div>

                    <div>
                      <label htmlFor="cta-email" className="sr-only">
                        Work Email
                      </label>
                      <input
                        id="cta-email"
                        type="email"
                        required
                        placeholder="Work Email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full rounded-xl border border-[#173B57]/15 bg-[#FAF7F2] px-3.5 py-3 sm:px-4 sm:py-3.5 text-base sm:text-sm text-[#0B1F33] placeholder:text-[#173B57]/60 focus:border-[#F97316] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#F97316]/15 transition"
                      />
                    </div>

                    <div>
                      <label htmlFor="cta-service" className="sr-only">
                        Select Primary Service
                      </label>
                      <select
                        id="cta-service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full rounded-xl border border-[#173B57]/15 bg-[#FAF7F2] px-3.5 py-3 sm:px-4 sm:py-3.5 text-base sm:text-sm text-[#0B1F33] focus:border-[#F97316] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#F97316]/15 transition cursor-pointer"
                      >
                        {FORM_PRIMARY_SERVICES.map((option) => (
                          <option key={option} value={option} className="bg-white text-[#0B1F33]">
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="cta-details" className="sr-only">
                        Tell us about your project
                      </label>
                      <textarea
                        id="cta-details"
                        rows={3}
                        required
                        placeholder="Tell us about your project"
                        value={formData.details}
                        onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                        className="w-full resize-none rounded-xl border border-[#173B57]/15 bg-[#FAF7F2] px-3.5 py-3 sm:px-4 sm:py-3.5 text-base sm:text-sm text-[#0B1F33] placeholder:text-[#173B57]/60 focus:border-[#F97316] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#F97316]/15 transition"
                      />
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={formStatus.submitting}
                      className="group w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#F97316] hover:bg-[#EA580C] px-5 py-3.5 sm:py-4 font-display text-sm sm:text-base font-bold text-white shadow-lg shadow-[#F97316]/25 transition-colors duration-200 disabled:opacity-60 cursor-pointer"
                    >
                      <span>
                        {formStatus.submitting
                          ? 'Scheduling Consultation...'
                          : 'Get Free Consultation'}
                      </span>
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </motion.button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
