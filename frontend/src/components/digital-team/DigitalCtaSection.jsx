import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AGENCY_INFO } from '../../data/agencyData';
import { SocialIcon } from '../Icons';

export default function DigitalCtaSection({ onBookAudit }) {
  const whatsappUrl = `https://wa.me/${AGENCY_INFO.whatsappRaw}?text=${encodeURIComponent(
    'Hello Grit Digital! I visited your Digital Growth & Web page and would like to discuss SEO, Paid Ads, Creative, or Website services.'
  )}`;

  return (
    <section
      aria-labelledby="digital-cta-heading"
      className="relative py-14 sm:py-20 bg-[#FAF7F2] dark:bg-[#06111D] border-t border-[#173B57]/12 dark:border-white/10 transition-colors duration-300"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[28px] sm:rounded-[34px] border border-[#173B57]/40 bg-[#0B1F33] px-6 py-10 sm:px-10 sm:py-14 lg:px-14 text-white shadow-[0_28px_70px_-24px_rgba(11,31,51,0.45)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-[0.12]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-[#F97316]/25 blur-[95px]"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" />
                <span>GRIT DIGITAL · AI, MARKETING &amp; WEB</span>
              </span>
              <h2
                id="digital-cta-heading"
                className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight text-white"
              >
                Let&apos;s build smarter systems for{' '}
                <span className="text-[#F97316]">your business.</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Tell us what you want to achieve and we will recommend the right mix of AI automation, SEO &amp; AI search visibility, paid ads, and high-converting web development.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onBookAudit?.('Web, E-commerce & Maintenance')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:brightness-105 px-6 py-3.5 font-display text-sm font-bold text-white shadow-lg shadow-[#F97316]/30 transition active:scale-[0.98] cursor-pointer"
              >
                <span>Get in Touch Today</span>
                <span aria-hidden="true">→</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 px-6 py-3.5 font-display text-sm font-bold text-white transition"
              >
                <SocialIcon platform="whatsapp" className="h-4 w-4 text-[#25D366]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="relative z-10 mt-8 pt-5 border-t border-white/12 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
            <span>Looking for AI Agents, Voice Bots, Chatbots &amp; RAG Systems?</span>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 font-display font-bold text-[#F97316] hover:text-[#FDBA74] transition-colors"
            >
              <span>View Core AI Services on Home</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
