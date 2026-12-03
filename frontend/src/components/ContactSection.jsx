import { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from 'framer-motion';
import { AGENCY_INFO, FORM_PRIMARY_SERVICES } from '../data/agencyData';
import { SocialIcon } from './Icons';

const ROTATING_WORDS = [
  'AI Agent.',
  'AI Voice Bot.',
  'Chat Assistant.',
  'RAG Knowledge AI.',
  'CRM Workflow.',
];

const SHORT_SERVICE_LABELS = {
  'AI Agents & Workflow Automation': 'AI Agents & Workflows',
  'AI Voice Agents': 'AI Voice Agents',
  'AI Chatbots & Messaging': 'AI Chatbots',
  'Custom Knowledge Assistant': 'Knowledge AI (RAG)',
  'AI Sales & CRM Automation': 'AI Sales & GHL',
  'AI Consulting & Training': 'AI Consulting',
  'SEO & AI Search Visibility': 'SEO & AI Search',
  'AI Content & Creative Studio': 'Content & Creative',
  'Paid Ads & Performance Marketing': 'Paid Ads',
  'Web, E-commerce & Maintenance': 'Web & E-Commerce',
};

const SERVICE_ICONS = {
  'AI Agents & Workflow Automation': (
    <svg
      className="h-3.5 w-3.5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  ),
  'AI Voice Agents': (
    <svg
      className="h-3.5 w-3.5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
      <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
    </svg>
  ),
  'AI Chatbots & Messaging': (
    <svg
      className="h-3.5 w-3.5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="8" width="18" height="12" rx="3" />
      <path d="M12 2v6" />
      <line x1="9" y1="14" x2="9.01" y2="14" />
      <line x1="15" y1="14" x2="15.01" y2="14" />
    </svg>
  ),
  'Custom Knowledge Assistant': (
    <svg
      className="h-3.5 w-3.5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3l1.912 5.813a2 2 0 001.275 1.275L21 12l-5.813 1.912a2 2 0 00-1.275 1.275L12 21l-1.912-5.813a2 2 0 00-1.275-1.275L3 12l5.813-1.912a2 2 0 001.275-1.275L12 3z" />
    </svg>
  ),
  'AI Sales & CRM Automation': (
    <svg
      className="h-3.5 w-3.5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  ),
  'AI Consulting & Training': (
    <svg
      className="h-3.5 w-3.5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  ),
};

const QUICK_PROMPTS = [
  {
    label: '+ AI Voice Receptionist',
    service: 'AI Voice Agents',
    text: 'We want a 24/7 AI voice agent to answer calls after hours, qualify leads, and book appointments into our calendar and CRM.',
  },
  {
    label: '+ WhatsApp & Web Bot',
    service: 'AI Chatbots & Messaging',
    text: 'We want an AI chatbot across our website, WhatsApp, and Instagram to capture leads, answer FAQs, and hand off to staff cleanly.',
  },
  {
    label: '+ n8n & CRM Workflow',
    service: 'AI Agents & Workflow Automation',
    text: 'We want to automate onboarding, lead follow-up, and reporting workflows with n8n, GoHighLevel, and custom AI agents.',
  },
];

const STRATEGY_CALL_PERKS = [
  'Free AI Audit',
  'System Design',
  'Fixed Pricing',
];

const TEAM_AVATARS = [
  { src: '/team/muntazir.webp', alt: 'Muntazir Mehdi — Founder & Lead AI Architect' },
  { src: '/team/mudasir.webp', alt: 'Mudasir — Senior Full-Stack Engineer' },
  { src: '/team/member-03.webp', alt: 'Muhammad Ahmad — Project Manager' },
  { src: '/team/member-04.webp', alt: 'Muhammad Jawad — AI Automation Engineer' },
];

export default function ContactSection({
  formData,
  setFormData,
  formStatus,
  setFormStatus,
  handleContactSubmit,
  whatsappDirectUrl,
  contactLinks,
}) {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const [wordIndex, setWordIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  // Kinetic rotating word ticker in the oversized headline
  useEffect(() => {
    if (reducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  // Subtle interactive warm orange spotlight following cursor across cream canvas
  const mouseX = useMotionValue(500);
  const mouseY = useMotionValue(260);
  const warmCursorAura = useMotionTemplate`radial-gradient(520px circle at ${mouseX}px ${mouseY}px, rgba(249, 115, 22, 0.12), transparent 70%)`;

  const handleMouseMove = (e) => {
    if (reducedMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleCopyEmail = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(AGENCY_INFO.email).catch(() => { });
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyBrief = () => {
    const text = contactLinks?.plainTextBrief || '';
    if (text && navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => { });
    }
    setCopiedBrief(true);
    window.setTimeout(() => setCopiedBrief(false), 2200);
  };

  const handleQuickPrompt = (prompt) => {
    setFormData((prev) => ({
      ...prev,
      service: prompt.service,
      details: prompt.text,
    }));
  };

  const isNameValid = Boolean(formData.fullName?.trim().length > 1);
  const isEmailValid = Boolean(
    formData.email?.includes('@') && formData.email?.includes('.')
  );
  const isDetailsValid = Boolean(formData.details?.trim().length > 4);
  const completedCount = [isNameValid, isEmailValid, isDetailsValid].filter(
    Boolean
  ).length;

  const serviceOptions = FORM_PRIMARY_SERVICES.includes(formData.service)
    ? FORM_PRIMARY_SERVICES
    : [formData.service, ...FORM_PRIMARY_SERVICES].filter(Boolean);

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-section-heading"
      itemScope
      itemType="https://schema.org/ContactPage"
      onMouseMove={handleMouseMove}
      className="group/contact relative scroll-mt-16 overflow-hidden bg-[#FAF7F2] dark:bg-[#06111D] py-12 sm:py-18 lg:py-22 text-[#0B1F33] dark:text-slate-100 border-t border-[#173B57]/12 dark:border-white/10 transition-colors duration-300"
    >
      {/* Architectural Soft Grid Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-light-grid opacity-60"
      />

      {/* Sculpted Warm Orange Glowing Gradient Aura */}
      <motion.div
        aria-hidden="true"
        animate={
          reducedMotion
            ? undefined
            : {
              scale: [1, 1.08, 1],
              x: [0, 16, 0],
              y: [0, -12, 0],
            }
        }
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 right-[6%] h-[340px] w-[340px] sm:h-[460px] sm:w-[460px] rounded-full bg-gradient-to-br from-[#F97316]/24 via-[#FB923C]/14 to-transparent blur-[90px]"
      />
      <motion.div
        aria-hidden="true"
        animate={
          reducedMotion
            ? undefined
            : {
              scale: [1, 1.1, 1],
              x: [0, -14, 0],
              y: [0, 14, 0],
            }
        }
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1.5,
        }}
        className="pointer-events-none absolute -bottom-28 left-[4%] h-[320px] w-[320px] sm:h-[420px] sm:w-[420px] rounded-full bg-gradient-to-tr from-[#F97316]/18 via-[#F5F0E6] dark:via-[#0B1F33] to-transparent blur-[85px]"
      />

      {/* Interactive Pointer-Tracking Warm Glow */}
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: warmCursorAura }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/contact:opacity-100"
        />
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 lg:pr-12">
        {/* TOP EDITORIAL STAGE: Giant Oversized "Let's Talk." + Kinetic Rotating Word */}
        <div className="mb-8 sm:mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3"
          >
            {/* SEO-Friendly Monumental Display Heading */}
            <h2
              id="contact-section-heading"
              itemProp="name"
              className="font-display text-[2.75rem] sm:text-[4rem] lg:text-[4.65rem] font-extrabold tracking-[-0.045em] leading-[0.95] text-[#0B1F33] dark:text-white"
            >
              Let’s Talk
              <motion.span
                aria-hidden="true"
                animate={reducedMotion ? undefined : { scale: [1, 1.22, 1] }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="inline-block text-[#F97316]"
              >
                .
              </motion.span>
              <span className="sr-only">
                {' '}
                — Book a Free Consultation for Custom AI Chatbots, Autonomous AI
                Agents, Full-Stack SaaS Web Development, and Technical SEO
              </span>
            </h2>

            {/* Kinetic Rotating Capability Line */}
            <p
              itemProp="description"
              className="flex flex-wrap items-center gap-2 sm:gap-2.5 pt-0.5 text-base sm:text-xl lg:text-[1.45rem] font-display font-bold tracking-tight text-[#173B57] dark:text-slate-300"
            >
              <span>Ready to launch your next</span>
              <span
                aria-hidden="true"
                className="relative inline-flex items-center overflow-hidden rounded-xl border border-[#F97316]/30 bg-gradient-to-r from-[#F97316]/12 via-[#F97316]/8 to-white/85 dark:from-[#F97316]/20 dark:via-[#F97316]/10 dark:to-[#0D2136] px-3 py-0.5 text-[#F97316] shadow-2xs"
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ROTATING_WORDS[wordIndex]}
                    initial={
                      reducedMotion
                        ? { opacity: 1 }
                        : { y: 22, opacity: 0, filter: 'blur(4px)' }
                    }
                    animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                    exit={
                      reducedMotion
                        ? { opacity: 0 }
                        : { y: -22, opacity: 0, filter: 'blur(4px)' }
                    }
                    transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block font-bold whitespace-nowrap"
                  >
                    {ROTATING_WORDS[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="sr-only">
                AI Chatbot, Autonomous Agent, SaaS Platform, Technical SEO
                Engine, or Full-Stack Web Ecosystem.
              </span>
            </p>
          </motion.div>

          {/* Top-Right Compact Architect Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.45,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex items-center gap-3 self-start lg:self-end rounded-2xl border border-[#0B1F33]/10 dark:border-white/12 bg-white/90 dark:bg-[#0D2136]/95 px-3.5 py-2.5 shadow-[0_10px_28px_-12px_rgba(11,31,51,0.1)] dark:shadow-[0_12px_28px_-12px_rgba(0,0,0,0.5)] backdrop-blur-md"
          >
            <div className="flex items-center">
              {TEAM_AVATARS.map((member) => (
                <img
                  key={member.src}
                  src={member.src}
                  alt={member.alt}
                  loading="lazy"
                  width="28"
                  height="28"
                  className="h-7 w-7 rounded-full border-2 border-white dark:border-[#0D2136] object-cover -ml-2 first:ml-0 shadow-2xs"
                />
              ))}
            </div>
            <div className="text-left">
              <span className="block font-display text-xs font-bold text-[#0B1F33] dark:text-white">
                Direct Engineer Access
              </span>
              <span className="block font-mono text-[9.5px] font-semibold text-[#173B57]/75 dark:text-slate-300">
                Avg. response: &lt; 2 hours
              </span>
            </div>
          </motion.div>
        </div>

        {/* COMPACT BALANCED STUDIO BOARD (Zero Empty Gaps, Tight Proportions) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[1.5rem] sm:rounded-[1.85rem] border border-[#0B1F33]/10 dark:border-white/12 bg-white dark:bg-[#0B1D30] shadow-[0_28px_80px_-24px_rgba(11,31,51,0.14),0_0_50px_-20px_rgba(249,115,22,0.14)] dark:shadow-[0_28px_80px_-24px_rgba(0,0,0,0.65)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* RIGHT / COMPACT INTERACTIVE BRIEF FORM (First on Mobile, Right 7-Cols on Desktop) */}
            <div className="order-1 lg:order-2 lg:col-span-7 p-4.5 sm:p-6 lg:p-7 bg-white dark:bg-[#0B1D30] flex flex-col justify-center">
              {/* Compact Studio Form Header */}
              <div className="mb-4 pb-3 border-b border-[#0B1F33]/10 dark:border-white/10 flex items-center justify-between gap-2">
                <h3 className="font-display text-lg sm:text-[1.25rem] font-bold tracking-tight text-[#0B1F33] dark:text-white">
                  Configure Your Project Brief
                </h3>

                {/* Live 3-Dot Completion Status Pill */}
                <div className="inline-flex items-center gap-2 rounded-full border border-[#0B1F33]/10 dark:border-white/12 bg-[#FAF7F2] dark:bg-white/[0.06] px-3 py-1 shrink-0">
                  <div className="flex items-center gap-1" aria-hidden="true">
                    {[isNameValid, isEmailValid, isDetailsValid].map(
                      (done, i) => (
                        <span
                          key={i}
                          className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                            formStatus.submitted
                              ? formStatus.deliveryMode === 'delivered'
                                ? 'bg-emerald-500'
                                : 'bg-[#F97316]'
                              : done
                                ? 'bg-emerald-500'
                                : i === 0
                                  ? 'bg-[#F97316]'
                                  : 'bg-[#0B1F33]/20 dark:bg-white/25'
                          }`}
                        />
                      )
                    )}
                  </div>
                  <span className="font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#0B1F33] dark:text-slate-100">
                    {formStatus.submitted
                      ? formStatus.deliveryMode === 'delivered'
                        ? 'Sent ✓'
                        : 'Click Send in Email'
                      : completedCount === 3
                        ? 'Ready ✦'
                        : `${completedCount}/3 Done`}
                  </span>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {formStatus.submitted ? (
                  formStatus.deliveryMode === 'delivered' ? (
                    <motion.div
                      key="submitted-delivered"
                      initial={{ opacity: 0, scale: 0.95, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="py-8 text-center space-y-4"
                    >
                      <div className="relative mx-auto flex h-16 w-16 items-center justify-center">
                        {!reducedMotion && (
                          <motion.span
                            aria-hidden="true"
                            animate={{ scale: [1, 1.45], opacity: [0.45, 0] }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: 'easeOut',
                            }}
                            className="absolute inset-0 rounded-full border-2 border-emerald-500"
                          />
                        )}
                        <motion.div
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{
                            type: 'spring',
                            stiffness: 340,
                            damping: 20,
                          }}
                          className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-[0_12px_28px_-6px_rgba(16,185,129,0.5)]"
                        >
                          <svg
                            className="h-7 w-7"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <motion.path
                              d="M20 6 9 17 4 12"
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{
                                duration: 0.45,
                                delay: 0.2,
                                ease: 'easeOut',
                              }}
                            />
                          </svg>
                        </motion.div>
                      </div>

                      <div className="space-y-1.5">
                        <h4 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B1F33] dark:text-white">
                          We’ve Received Your Brief!
                        </h4>
                        <p className="mx-auto max-w-md text-xs sm:text-sm text-[#173B57] dark:text-slate-300 leading-relaxed">
                          Thank you,{' '}
                          <strong className="text-[#0B1F33] dark:text-white">
                            {formData.fullName || 'Partner'}
                          </strong>
                          . Your{' '}
                          <strong className="text-[#F97316]">
                            {formData.service}
                          </strong>{' '}
                          request has been delivered directly to our team and we will reply within 2 hours.
                        </p>
                      </div>

                      <div className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-2.5">
                        <motion.a
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          href={whatsappDirectUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#0B1F33] dark:bg-[#F97316] hover:bg-[#173B57] dark:hover:bg-[#EA580C] px-5 py-3 text-xs font-bold text-white shadow-md transition"
                        >
                          <SocialIcon
                            platform="whatsapp"
                            className="h-4 w-4 text-[#25D366] dark:text-white"
                          />
                          <span>Fast-Track on WhatsApp</span>
                        </motion.a>
                        <button
                          type="button"
                          onClick={() => {
                            setFormData({
                              fullName: '',
                              email: '',
                              service: formData.service,
                              details: '',
                            });
                            setFormStatus({
                              submitting: false,
                              submitted: false,
                              deliveryMode: null,
                              error: null,
                            });
                          }}
                          className="w-full sm:w-auto rounded-full border border-[#0B1F33]/15 dark:border-white/15 bg-[#FAF7F2] dark:bg-white/[0.08] px-5 py-3 text-xs font-bold text-[#0B1F33] dark:text-white hover:bg-[#F5F0E6] dark:hover:bg-white/15 transition cursor-pointer"
                        >
                          Send Another Inquiry
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="submitted-email-handoff"
                      initial={{ opacity: 0, scale: 0.96, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      className="py-5 text-center space-y-4"
                    >
                      <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#F97316]/35 bg-[#F97316]/12 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#EA580C] dark:text-[#FDBA74]">
                        <span className="h-2 w-2 rounded-full bg-[#F97316] animate-pulse" />
                        <span>Final Step Required</span>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B1F33] dark:text-white">
                          Please Click &ldquo;Send&rdquo; in Your Email App
                        </h4>
                        <p className="mx-auto max-w-md text-xs sm:text-sm text-[#173B57] dark:text-slate-300 leading-relaxed">
                          Your email app has opened with your{' '}
                          <strong className="text-[#F97316]">
                            {formData.service}
                          </strong>{' '}
                          details pre-filled —{' '}
                          <strong className="text-[#0B1F33] dark:text-white">
                            pressing Send there is required so your inquiry reaches us.
                          </strong>
                        </p>
                      </div>

                      <div className="mx-auto max-w-md rounded-xl border border-[#F97316]/25 bg-[#FAF7F2] dark:bg-[#081523] p-3 text-left text-xs text-[#173B57] dark:text-slate-300">
                        <p className="font-semibold text-[#0B1F33] dark:text-white">
                          Email app didn&apos;t open automatically?
                        </p>
                        <p className="mt-0.5 leading-relaxed">
                          Send your pre-filled brief in 1 click using Gmail Web or WhatsApp below — nothing you typed is lost.
                        </p>
                      </div>

                      <div className="pt-1 flex flex-wrap items-center justify-center gap-2.5">
                        {contactLinks?.gmailComposeUrl && (
                          <motion.a
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            href={contactLinks.gmailComposeUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F97316] to-[#EA580C] px-5 py-3 text-xs font-bold text-white shadow-md transition"
                          >
                            <span>Open in Gmail</span>
                            <span aria-hidden="true">↗</span>
                          </motion.a>
                        )}
                        {contactLinks?.mailtoUrl && (
                          <motion.a
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            href={contactLinks.mailtoUrl}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#0B1F33] dark:bg-white/[0.12] hover:bg-[#173B57] dark:hover:bg-white/20 px-5 py-3 text-xs font-bold text-white shadow-sm transition"
                          >
                            <span>Open Email App</span>
                          </motion.a>
                        )}
                        <motion.a
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          href={whatsappDirectUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/12 hover:bg-[#25D366] px-5 py-3 text-xs font-bold text-[#15803D] dark:text-[#4ADE80] hover:text-white transition"
                        >
                          <SocialIcon
                            platform="whatsapp"
                            className="h-4 w-4"
                          />
                          <span>Send on WhatsApp</span>
                        </motion.a>
                      </div>

                      <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={handleCopyBrief}
                          className="rounded-full border border-[#0B1F33]/15 dark:border-white/15 bg-[#FAF7F2] dark:bg-white/[0.08] px-4 py-2 text-[11px] font-bold text-[#0B1F33] dark:text-white hover:border-[#F97316] transition cursor-pointer"
                        >
                          {copiedBrief ? 'Brief Copied ✓' : 'Copy Brief Text'}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setFormStatus({
                              submitting: false,
                              submitted: false,
                              deliveryMode: null,
                              error: null,
                            })
                          }
                          className="rounded-full border border-[#0B1F33]/15 dark:border-white/15 bg-white dark:bg-white/[0.04] px-4 py-2 text-[11px] font-bold text-[#173B57] dark:text-slate-200 hover:border-[#F97316] transition cursor-pointer"
                        >
                          ← Edit Brief
                        </button>
                      </div>
                    </motion.div>
                  )
                ) : (
                  <motion.form
                    key="active-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleContactSubmit}
                    aria-label="AI and Software Strategy Consultation Form"
                    className="space-y-3.5 sm:space-y-4"
                  >
                    {/* STEP 01: Pick Your Focus Area Card */}
                    <div className="rounded-xl border border-[#0B1F33]/[0.08] dark:border-white/10 bg-[#FAF7F2]/65 dark:bg-[#081523]/80 p-3.5 sm:p-4 transition-all duration-200">
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <div
                          id="studio-service-label"
                          className="flex items-center gap-2"
                        >
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#0B1F33] dark:bg-[#F97316] font-mono text-[11px] font-bold text-white shadow-2xs">
                            01
                          </span>
                          <span className="font-display text-[15px] sm:text-base font-semibold tracking-tight text-[#0B1F33] dark:text-white">
                            Pick Your Focus Area
                          </span>
                        </div>
                        <span className="hidden sm:inline-block rounded-full bg-white dark:bg-white/[0.06] border border-[#0B1F33]/10 dark:border-white/12 px-2.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-wider text-[#0B1F33] dark:text-slate-200">
                          Select 1
                        </span>
                      </div>

                      <div
                        role="radiogroup"
                        aria-labelledby="studio-service-label"
                        className="flex flex-wrap gap-1.5"
                      >
                        {serviceOptions.map((option) => {
                          const isSelected = formData.service === option;
                          const label = SHORT_SERVICE_LABELS[option] || option;
                          const icon = SERVICE_ICONS[option] || null;

                          return (
                            <motion.button
                              key={option}
                              type="button"
                              role="radio"
                              aria-checked={isSelected}
                              whileHover={reducedMotion ? undefined : { y: -1 }}
                              whileTap={
                                reducedMotion ? undefined : { scale: 0.97 }
                              }
                              onClick={() =>
                                setFormData({ ...formData, service: option })
                              }
                              className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-200 cursor-pointer ${isSelected
                                ? 'text-white'
                                : 'text-[#0B1F33] dark:text-slate-200 hover:text-[#F97316] dark:hover:text-[#F97316]'
                                }`}
                            >
                              <span
                                aria-hidden="true"
                                className={`absolute inset-0 rounded-lg border transition-colors ${isSelected
                                  ? 'border-transparent'
                                  : 'border-[#0B1F33]/12 dark:border-white/12 bg-white dark:bg-[#0D2136] hover:border-[#F97316]/50 shadow-2xs'
                                  }`}
                              />
                              {isSelected && (
                                <motion.span
                                  layoutId="studioServiceActivePill"
                                  transition={{
                                    type: 'spring',
                                    stiffness: 420,
                                    damping: 32,
                                  }}
                                  aria-hidden="true"
                                  className="absolute inset-0 rounded-lg bg-[#0B1F33] dark:bg-[#F97316] shadow-[0_8px_18px_-6px_rgba(11,31,51,0.45)]"
                                />
                              )}
                              <span className="relative z-10 inline-flex items-center gap-1.5">
                                <span
                                  className={
                                    isSelected
                                      ? 'text-[#F97316] dark:text-white'
                                      : 'text-[#173B57]/70 dark:text-slate-400'
                                  }
                                >
                                  {icon}
                                </span>
                                <span>{label}</span>
                              </span>
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    {/* STEP 02: Your Contact Details Card (Matching Card Container & Balanced Gaps) */}
                    <div className="rounded-xl border border-[#0B1F33]/[0.08] dark:border-white/10 bg-[#FAF7F2]/65 dark:bg-[#081523]/80 p-3.5 sm:p-4 transition-all duration-200">
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#0B1F33] dark:bg-white/15 font-mono text-[11px] font-bold text-white">
                            02
                          </span>
                          <span className="font-display text-[15px] sm:text-base font-semibold tracking-tight text-[#0B1F33] dark:text-white">
                            Your Contact Details
                          </span>
                        </div>
                        <span className="hidden sm:inline-block rounded-full bg-white dark:bg-white/[0.06] border border-[#0B1F33]/10 dark:border-white/12 px-2.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-wider text-[#173B57]/70 dark:text-slate-300">
                          Direct Reply &lt; 2h
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
                        {/* Name Input */}
                        <div className="relative">
                          <label htmlFor="cta-fullName" className="sr-only">
                            Full Name
                          </label>
                          <input
                            id="cta-fullName"
                            name="name"
                            type="text"
                            autoComplete="name"
                            required
                            placeholder="Full Name *"
                            value={formData.fullName}
                            onFocus={() => setFocusedField('fullName')}
                            onBlur={() => setFocusedField(null)}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                fullName: e.target.value,
                              })
                            }
                            className="w-full rounded-xl border border-[#0B1F33]/12 dark:border-white/12 bg-white dark:bg-[#0D2136] px-3.5 pr-9 py-2.5 text-base sm:text-sm font-normal sm:font-medium text-[#0B1F33] dark:text-white placeholder:font-normal placeholder:text-[#173B57]/50 dark:placeholder:text-slate-400 focus:border-[#F97316] focus:bg-white dark:focus:bg-[#112A45] focus:outline-none focus:ring-4 focus:ring-[#F97316]/12 transition-all shadow-2xs"
                          />
                          <motion.span
                            aria-hidden="true"
                            initial={false}
                            animate={{
                              scaleX: focusedField === 'fullName' ? 1 : 0,
                            }}
                            transition={{ duration: 0.25, ease: 'easeOut' }}
                            className="pointer-events-none absolute left-3 right-3 bottom-0 h-[2px] origin-left rounded-full bg-[#F97316]"
                          />
                          <AnimatePresence>
                            {isNameValid && (
                              <motion.span
                                key="valid-name"
                                aria-hidden="true"
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0, opacity: 0 }}
                                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500"
                              >
                                <svg
                                  className="h-4 w-4"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <polyline points="20 6 9 17 4 12" />
                                </svg>
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </div>

                        {/* Email Input */}
                        <div className="relative">
                          <label htmlFor="cta-email" className="sr-only">
                            Work Email
                          </label>
                          <input
                            id="cta-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            placeholder="Work Email *"
                            value={formData.email}
                            onFocus={() => setFocusedField('email')}
                            onBlur={() => setFocusedField(null)}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                email: e.target.value,
                              })
                            }
                            className="w-full rounded-xl border border-[#0B1F33]/12 dark:border-white/12 bg-white dark:bg-[#0D2136] px-3.5 pr-9 py-2.5 text-base sm:text-sm font-normal sm:font-medium text-[#0B1F33] dark:text-white placeholder:font-normal placeholder:text-[#173B57]/50 dark:placeholder:text-slate-400 focus:border-[#F97316] focus:bg-white dark:focus:bg-[#112A45] focus:outline-none focus:ring-4 focus:ring-[#F97316]/12 transition-all shadow-2xs"
                          />
                          <motion.span
                            aria-hidden="true"
                            initial={false}
                            animate={{
                              scaleX: focusedField === 'email' ? 1 : 0,
                            }}
                            transition={{ duration: 0.25, ease: 'easeOut' }}
                            className="pointer-events-none absolute left-3 right-3 bottom-0 h-[2px] origin-left rounded-full bg-[#F97316]"
                          />
                          <AnimatePresence>
                            {isEmailValid && (
                              <motion.span
                                key="valid-email"
                                aria-hidden="true"
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0, opacity: 0 }}
                                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500"
                              >
                                <svg
                                  className="h-4 w-4"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <polyline points="20 6 9 17 4 12" />
                                </svg>
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </div>

                    {/* STEP 03: Project Scope & Goals Card (Matching Card Container & Balanced Gaps) */}
                    <div className="rounded-xl border border-[#0B1F33]/[0.08] dark:border-white/10 bg-[#FAF7F2]/65 dark:bg-[#081523]/80 p-3.5 sm:p-4 transition-all duration-200">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <label
                          htmlFor="cta-details"
                          className="flex items-center gap-2 cursor-pointer"
                        >
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#0B1F33] dark:bg-white/15 font-mono text-[11px] font-bold text-white">
                            03
                          </span>
                          <span className="font-display text-[15px] sm:text-base font-semibold tracking-tight text-[#0B1F33] dark:text-white">
                            Project Scope &amp; Goals
                          </span>
                        </label>

                        {/* Inline 1-Tap Quick Templates */}
                        <div className="flex flex-wrap gap-1">
                          {QUICK_PROMPTS.map((item) => (
                            <motion.button
                              key={item.label}
                              type="button"
                              whileHover={
                                reducedMotion ? undefined : { scale: 1.02 }
                              }
                              whileTap={
                                reducedMotion ? undefined : { scale: 0.97 }
                              }
                              onClick={() => handleQuickPrompt(item)}
                              className="rounded-md border border-[#F97316]/25 dark:border-[#F97316]/40 bg-white dark:bg-[#0D2136] hover:bg-[#F97316] hover:text-white px-2 py-0.5 font-mono text-[9px] sm:text-[9.5px] font-medium text-[#EA580C] dark:text-[#FDBA74] transition-colors cursor-pointer shadow-2xs"
                            >
                              {item.label}
                            </motion.button>
                          ))}
                        </div>
                      </div>

                      <textarea
                        id="cta-details"
                        name="details"
                        rows={2}
                        required
                        placeholder="Tell us what you want to build, automate, or scale..."
                        value={formData.details}
                        onFocus={() => setFocusedField('details')}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            details: e.target.value,
                          })
                        }
                        className="w-full resize-none rounded-xl border border-[#0B1F33]/12 dark:border-white/12 bg-white dark:bg-[#0D2136] px-3.5 py-2.5 text-base sm:text-sm font-normal sm:font-medium text-[#0B1F33] dark:text-white placeholder:font-normal placeholder:text-[#173B57]/50 dark:placeholder:text-slate-400 focus:border-[#F97316] focus:bg-white dark:focus:bg-[#112A45] focus:outline-none focus:ring-4 focus:ring-[#F97316]/12 transition-all shadow-2xs"
                      />
                    </div>

                    {/* CLEAN CTA BUTTON (NO BG SHADOW / GLOW) + SECURITY BADGE */}
                    <div className="pt-0.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="relative w-full sm:w-auto">
                        <motion.button
                          whileHover={
                            reducedMotion ? undefined : { scale: 1.02, y: -1 }
                          }
                          whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                          transition={{
                            type: 'spring',
                            stiffness: 400,
                            damping: 24,
                          }}
                          type="submit"
                          disabled={formStatus.submitting}
                          className="group/btn relative overflow-hidden w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-3.5 rounded-full bg-gradient-to-r from-[#F97316] to-[#EA580C] pl-6 pr-2 py-2 font-display text-sm sm:text-[15px] font-semibold text-white shadow-xs disabled:opacity-65 cursor-pointer"
                        >
                          {/* Liquid Deep-Navy Curtain Wipe on Hover */}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 -translate-x-full rounded-full bg-[#0B1F33] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0"
                          />

                          {/* Periodic Idle Silk Light Shimmer */}
                          {!reducedMotion && !formStatus.submitting && (
                            <motion.span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                              animate={{ x: ['-160%', '380%'] }}
                              transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                repeatDelay: 2.6,
                                ease: 'easeInOut',
                              }}
                            />
                          )}

                          <span className="relative z-10 tracking-tight">
                            {formStatus.submitting
                              ? 'Sending Brief...'
                              : 'Send Project Brief'}
                          </span>

                          {/* Dual-Arrow Relay Animated Circle Capsule */}
                          <span
                            aria-hidden="true"
                            className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white text-[#F97316] shadow-xs transition-colors duration-300 group-hover/btn:bg-[#F97316] group-hover/btn:text-white"
                          >
                            {formStatus.submitting ? (
                              <svg
                                className="h-4 w-4 animate-spin"
                                viewBox="0 0 24 24"
                                fill="none"
                              >
                                <circle
                                  className="opacity-25"
                                  cx="12"
                                  cy="12"
                                  r="10"
                                  stroke="currentColor"
                                  strokeWidth="3"
                                />
                                <path
                                  className="opacity-90"
                                  fill="currentColor"
                                  d="M4 12a8 8 0 018-8v3a5 5 0 00-5 5H4z"
                                />
                              </svg>
                            ) : (
                              <>
                                <svg
                                  className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-6 group-hover/btn:-translate-y-6"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <line x1="7" y1="17" x2="17" y2="7" />
                                  <polyline points="7 7 17 7 17 17" />
                                </svg>
                                <svg
                                  className="absolute h-4 w-4 -translate-x-6 translate-y-6 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0 group-hover/btn:translate-y-0"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <line x1="7" y1="17" x2="17" y2="7" />
                                  <polyline points="7 7 17 7 17 17" />
                                </svg>
                              </>
                            )}
                          </span>
                        </motion.button>
                      </div>

                      <span className="inline-flex items-center justify-center sm:justify-end gap-1.5 font-mono text-[10px] font-semibold text-[#173B57]/80 dark:text-slate-300">
                        <svg
                          className="h-3.5 w-3.5 text-[#F97316]"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <rect
                            x="3"
                            y="11"
                            width="18"
                            height="11"
                            rx="2"
                            ry="2"
                          />
                          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                        <span>NDA Protected · Reply &lt;2h</span>
                      </span>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* LEFT / SIDE STUDIO PASSPORT PANEL (Balanced Evenly — Zero Empty Gap!) */}
            <div
              itemScope
              itemType="https://schema.org/Organization"
              className="order-2 lg:order-1 lg:col-span-5 relative overflow-hidden bg-[#F5F0E6]/85 dark:bg-[#081524] border-t lg:border-t-0 lg:border-r border-[#0B1F33]/10 dark:border-white/10 p-4.5 sm:p-6 lg:p-7 flex flex-col justify-between gap-5"
            >
              <meta itemProp="name" content={AGENCY_INFO.name} />
              <meta itemProp="url" content={AGENCY_INFO.website} />

              {/* Soft Decorative Corner Orb */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-[#F97316]/15 blur-3xl"
              />

              <div className="relative z-10 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F97316]">
                    DIRECT CHANNELS
                  </span>
                  <h3 className="mt-1 font-display text-lg sm:text-[1.25rem] font-bold tracking-tight text-[#0B1F33] dark:text-white">
                    Skip the queue — reach us directly.
                  </h3>
                  <p className="mt-1 text-xs sm:text-[13px] text-[#173B57] dark:text-slate-300 leading-relaxed">
                    Prefer WhatsApp or email? Reach our core engineering team
                    directly for a fast technical roadmap.
                  </p>
                </div>

                {/* 4 Balanced Studio Cards Filling Column Cleanly (Zero Dead Space) */}
                <address className="not-italic space-y-3">
                  {/* 1. WhatsApp Priority Card */}
                  <motion.a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noreferrer"
                    itemProp="telephone"
                    whileHover={reducedMotion ? undefined : { y: -1.5 }}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-[#0B1F33]/10 dark:border-white/12 bg-white dark:bg-[#0D2136] p-3 sm:p-3.5 shadow-2xs transition-all duration-200 hover:border-[#25D366] hover:shadow-[0_10px_22px_-10px_rgba(37,211,102,0.25)]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/12 text-[#25D366] transition-colors duration-200 group-hover:bg-[#25D366] group-hover:text-white">
                        <SocialIcon
                          platform="whatsapp"
                          className="h-4.5 w-4.5"
                        />
                      </span>
                      <div className="min-w-0">
                        <span className="block font-mono text-[9px] font-medium uppercase tracking-wider text-[#173B57]/65 dark:text-slate-400">
                          Direct Messaging
                        </span>
                        <span className="block font-display text-sm sm:text-base font-semibold text-[#0B1F33] dark:text-white truncate group-hover:text-[#25D366] transition-colors">
                          WhatsApp
                        </span>
                        <span className="block text-[10.5px] font-medium text-[#173B57]/65 dark:text-slate-400 truncate">
                          Fastest reply · Typically &lt; 15 mins
                        </span>
                      </div>
                    </div>
                    <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#25D366]/12 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-wider text-[#15803D] dark:text-[#4ADE80] transition-transform duration-200 group-hover:translate-x-0.5">
                      <span>Chat</span>
                      <span aria-hidden="true">↗</span>
                    </span>
                  </motion.a>

                  {/* 2. Studio Email Card with 1-Click Copy */}
                  <motion.a
                    href={`mailto:${AGENCY_INFO.email}`}
                    itemProp="email"
                    whileHover={reducedMotion ? undefined : { y: -1.5 }}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-[#0B1F33]/10 dark:border-white/12 bg-white dark:bg-[#0D2136] p-3 sm:p-3.5 shadow-2xs transition-all duration-200 hover:border-[#F97316] hover:shadow-[0_10px_22px_-10px_rgba(249,115,22,0.2)]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F97316]/12 text-[#F97316] transition-colors duration-200 group-hover:bg-[#F97316] group-hover:text-white">
                        <svg
                          className="h-4.5 w-4.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <rect x="2" y="4" width="20" height="16" rx="2" />
                          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </svg>
                      </span>
                      <div className="min-w-0">
                        <span className="block font-mono text-[9px] font-medium uppercase tracking-wider text-[#173B57]/65 dark:text-slate-400">
                          Official Studio Inbox
                        </span>
                        <span className="block font-display text-sm sm:text-base font-semibold text-[#0B1F33] dark:text-white truncate group-hover:text-[#F97316] transition-colors">
                          Studio Email
                        </span>
                        <span className="block text-[10.5px] font-medium text-[#173B57]/65 dark:text-slate-400 truncate">
                          RFPs, technical briefs &amp; NDA
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy studio email address"
                      className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-wider transition-all cursor-pointer ${copiedEmail
                        ? 'bg-emerald-500 text-white'
                        : 'bg-[#FAF7F2] dark:bg-white/[0.08] border border-[#0B1F33]/12 dark:border-white/15 text-[#0B1F33] dark:text-slate-100 hover:bg-[#0B1F33] hover:text-white dark:hover:bg-[#F97316] dark:hover:border-[#F97316]'
                        }`}
                    >
                      {copiedEmail ? 'Copied ✓' : 'Copy'}
                    </button>
                  </motion.a>

                  {/* 3. Studio Location Card (Multan, Pakistan · Worldwide Clients) */}
                  <div
                    itemProp="address"
                    itemScope
                    itemType="https://schema.org/PostalAddress"
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#0B1F33]/10 dark:border-white/12 bg-white dark:bg-[#0D2136] p-3 sm:p-3.5 shadow-2xs"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F97316]/12 text-[#F97316]">
                        <svg
                          className="h-4.5 w-4.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                      </span>
                      <div className="min-w-0">
                        <span className="block font-mono text-[9px] font-medium uppercase tracking-wider text-[#173B57]/65 dark:text-slate-400">
                          Studio Location
                        </span>
                        <span
                          itemProp="addressLocality"
                          className="block font-display text-xs sm:text-[13.5px] font-semibold text-[#0B1F33] dark:text-white truncate"
                        >
                          Multan, Pakistan
                        </span>
                        <span className="block text-[10.5px] font-medium text-[#173B57]/65 dark:text-slate-400 truncate">
                          Serving US, UK, UAE &amp; Global Clients
                        </span>
                        <meta itemProp="addressCountry" content="Pakistan" />
                      </div>
                    </div>
                    <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#0B1F33]/[0.06] dark:bg-white/[0.08] border border-[#0B1F33]/10 dark:border-white/12 px-2.5 py-1 font-mono text-[9px] font-medium uppercase tracking-wider text-[#0B1F33] dark:text-slate-100">
                      <span>Global 🌐</span>
                    </span>
                  </div>

                  {/* 4. Live Studio SLA & Worldwide Availability Card */}
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-[#0B1F33]/10 dark:border-white/12 bg-white dark:bg-[#0D2136] p-3 sm:p-3.5 shadow-2xs">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B1F33]/[0.07] dark:bg-white/[0.08] text-[#0B1F33] dark:text-white">
                        <svg
                          className="h-4.5 w-4.5 text-[#F97316]"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <polyline points="12 6 12 12 16 14" />
                        </svg>
                      </span>
                      <div className="min-w-0">
                        <span className="block font-mono text-[9px] font-medium uppercase tracking-wider text-[#173B57]/65 dark:text-slate-400">
                          Response SLA · Worldwide
                        </span>
                        <span className="block font-display text-xs sm:text-[13.5px] font-semibold text-[#0B1F33] dark:text-white truncate">
                          {AGENCY_INFO.responseTime} · Mon–Sat
                        </span>
                        <span className="block text-[10.5px] font-medium text-[#173B57]/65 dark:text-slate-400 truncate">
                          Direct senior engineer review
                        </span>
                      </div>
                    </div>
                    <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 font-mono text-[9px] font-medium uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      </span>
                      <span>Online</span>
                    </span>
                  </div>
                </address>
              </div>

              {/* Bottom 3-Pillar Studio Guarantee — STRICTLY 1 SINGLE LINE */}
              <div className="relative z-10 pt-3 border-t border-[#0B1F33]/10 dark:border-white/10">
                <span className="mb-2 block font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-[#173B57]/75 dark:text-slate-400">
                  EVERY STRATEGY CALL INCLUDES
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {STRATEGY_CALL_PERKS.map((perk) => (
                    <span
                      key={perk}
                      className="inline-flex items-center justify-center gap-1 rounded-full border border-[#0B1F33]/10 dark:border-white/12 bg-white dark:bg-[#0D2136] px-2 py-1.5 text-[10px] sm:text-[10.5px] font-medium sm:font-semibold text-[#0B1F33] dark:text-slate-100 whitespace-nowrap shadow-2xs"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]"
                      />
                      <span>{perk}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
