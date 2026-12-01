import { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { AGENCY_INFO } from '../data/agencyData';
import {
  SERVICES_SEO_META,
  AI_TECH_ECOSYSTEM,
  AI_INDUSTRIES_POWERED,
  AI_SERVICES_SECTION,
  IT_MARKETING_SERVICES_SECTION,
  SERVICES_PAGE_FAQS,
} from '../data/servicesData';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MobileBottomNav from '../components/MobileBottomNav';
import { DynamicIcon } from '../components/Icons';

export default function ServicesPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeItCategory, setActiveItCategory] = useState('All');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [highlightedId, setHighlightedId] = useState(null);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = SERVICES_SEO_META.seoTitle;

    let metaDesc = document.querySelector('meta[name="description"]');
    const previousDesc = metaDesc ? metaDesc.getAttribute('content') : null;
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', SERVICES_SEO_META.metaDescription);

    return () => {
      document.title = previousTitle;
      if (metaDesc && previousDesc) metaDesc.setAttribute('content', previousDesc);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToServiceCard = (targetId) => {
    if (!targetId) return;
    const el = document.getElementById(targetId);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 96;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      setHighlightedId(targetId);
      setTimeout(() => setHighlightedId(null), 2200);
    }
  };

  useEffect(() => {
    const incomingId =
      location.state?.scrollToServiceId ||
      (location.hash ? location.hash.replace('#', '') : null);
    if (!incomingId) return;
    const timer = setTimeout(() => scrollToServiceCard(incomingId), 180);
    return () => clearTimeout(timer);
  }, [location.state?.scrollToServiceId, location.hash]);

  const handleNavClick = (e, targetId) => {
    if (e && e.preventDefault) e.preventDefault();
    setMobileMenuOpen(false);
    if (targetId === 'home') {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate(`/${targetId}`);
    }
  };

  const handleInquireService = (serviceHeading) => {
    setMobileMenuOpen(false);
    navigate('/contact', { state: { selectedService: serviceHeading } });
  };

  const filteredItServices = useMemo(() => {
    return IT_MARKETING_SERVICES_SECTION.services.filter(
      (srv) => activeItCategory === 'All' || srv.group === activeItCategory
    );
  }, [activeItCategory]);

  const whatsappDirectUrl = `https://wa.me/${AGENCY_INFO.whatsappRaw}?text=${encodeURIComponent(
    `Hello ${AGENCY_INFO.shortName}! I explored your AI & engineering services and would like to book a strategy audit.`
  )}`;

  return (
    <div className="subpage-theme min-h-screen flex flex-col bg-[#F5F0E6] dark:bg-[#06111D] text-[#0B1F33] dark:text-slate-100 overflow-x-clip transition-colors duration-300">
      <Navbar
        isScrolled={isScrolled}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        activeSection="ai-solutions"
        handleNavClick={handleNavClick}
        onSelectServiceItem={(item) => scrollToServiceCard(item?.id)}
      />

      <main className="flex-grow">
        {/* Hero */}
        <section className="relative bg-hero-light pt-28 pb-14 sm:pt-36 sm:pb-20 border-b border-[#173B57]/15">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-full border border-[#173B57]/20 bg-white px-3.5 py-1.5 font-mono text-[11px] font-bold text-[#0B1F33] hover:border-[#F97316] hover:text-[#F97316] transition"
              >
                ← Back to Home
              </Link>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-200 px-3.5 py-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#EA580C]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" />
                Enterprise AI &amp; Full-Stack Studio
              </span>
            </div>

            <h1 className="max-w-4xl font-display text-3xl sm:text-5xl lg:text-[3.3rem] font-extrabold tracking-[-0.03em] leading-[1.1] text-[#0B1F33]">
              AI Automation, Custom Software &amp;{' '}
              <span className="text-[#F97316]">Technical SEO Services</span>
            </h1>

            <p className="max-w-2xl text-base sm:text-lg text-[#173B57] leading-relaxed">
              Explore our complete catalog of custom AI chatbots, autonomous business agents, full-stack web engineering, and search growth solutions built for modern companies.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {AI_TECH_ECOSYSTEM.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[#173B57]/15 bg-white px-3 py-1 font-mono text-[11px] font-semibold text-[#0B1F33] shadow-2xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Section 1: Dedicated AI Services (#0B1F33) */}
        <section id="ai-services" className="bg-[#0B1F33] py-16 sm:py-24 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-3">
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#F97316]">
                {AI_SERVICES_SECTION.eyebrow}
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white">
                {AI_SERVICES_SECTION.heading}
              </h2>
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                {AI_SERVICES_SECTION.intro}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {AI_SERVICES_SECTION.services.map((service, index) => (
                <article
                  key={service.id}
                  id={service.id}
                  className={`group relative overflow-hidden flex flex-col justify-between rounded-2xl border bg-white p-6 text-[#0B1F33] transition-all duration-300 hover:-translate-y-1 shadow-sm ${
                    highlightedId === service.id
                      ? 'border-[#FAF7F2] ring-4 ring-[#FAF7F2]/40'
                      : 'border-[#173B57]/15 hover:border-[#173B57]/30 hover:shadow-md'
                  }`}
                >
                  {/* Off-White Sheen Sweep Animation on Card Hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#FAF7F2]/60 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full"
                  />
                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between border-b border-[#173B57]/15 pb-4 mb-4">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 border border-orange-200 text-[#F97316]">
                          <DynamicIcon name={service.icon} className="h-5 w-5" />
                        </span>
                        <span className="rounded-full bg-orange-50 border border-orange-200 px-3 py-1 font-mono text-[10px] font-bold text-[#EA580C]">
                          AI · 0{index + 1}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-extrabold text-[#0B1F33]">
                        {service.heading}
                      </h3>
                      <p className="mt-2 text-sm text-[#173B57] leading-relaxed">
                        {service.description}
                      </p>
                      <h4 className="mt-4 font-mono text-[10px] font-bold uppercase tracking-wider text-[#F97316]">
                        Key Deliverables
                      </h4>
                      <ul className="mt-2 space-y-1.5 text-xs text-[#0B1F33]/80">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleInquireService('Custom AI Chatbot & Agent')}
                      className="mt-6 w-full rounded-xl bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:opacity-95 py-2.5 font-display text-xs font-bold text-white transition cursor-pointer shadow-sm shadow-[#F97316]/20"
                    >
                      Discuss AI Scope →
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Industry Applications */}
            <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.05] p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {AI_INDUSTRIES_POWERED.map((ind) => (
                <div key={ind.sector} className="rounded-2xl border border-white/10 bg-[#11253E] p-4 space-y-1">
                  <h4 className="font-display text-sm font-bold text-white">
                    <span className="text-[#F97316] mr-1.5">•</span>
                    {ind.sector}
                  </h4>
                  <p className="text-xs text-[#CBD5E1] leading-relaxed">{ind.application}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Engineering & Digital Growth */}
        <section id="it-marketing-services" className="bg-[#FAF7F2] py-16 sm:py-24 border-t border-[#173B57]/15">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-2.5">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#F97316]">
                  {IT_MARKETING_SERVICES_SECTION.eyebrow}
                </span>
                <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0B1F33]">
                  {IT_MARKETING_SERVICES_SECTION.heading}
                </h2>
                <p className="text-sm sm:text-base text-[#173B57]">
                  {IT_MARKETING_SERVICES_SECTION.intro}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {IT_MARKETING_SERVICES_SECTION.categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveItCategory(cat)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                      activeItCategory === cat
                        ? 'bg-[#F97316] text-white shadow-sm shadow-[#F97316]/20'
                        : 'bg-white text-[#173B57] border border-[#173B57]/15 hover:text-[#0B1F33]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItServices.map((srv) => (
                <article
                  key={srv.id}
                  id={srv.id}
                  className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-[#173B57]/15 bg-white p-6 text-[#0B1F33] transition-all duration-300 hover:-translate-y-1 hover:border-[#173B57]/30 hover:shadow-lg"
                >
                  {/* Off-White Sheen Sweep Animation on Card Hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#FAF7F2]/60 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full"
                  />
                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between border-b border-[#173B57]/15 pb-4 mb-4">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-orange-200 bg-orange-50 text-[#F97316]">
                          <DynamicIcon name={srv.icon} className="h-4.5 w-4.5" />
                        </span>
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#EA580C]">
                          {srv.group}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-extrabold text-[#0B1F33]">
                        {srv.heading}
                      </h3>
                      <p className="mt-2 text-sm text-[#173B57] leading-relaxed">
                        {srv.description}
                      </p>
                      <ul className="mt-4 space-y-1.5 text-xs text-[#0B1F33]/80">
                        {srv.deliverables.map((d) => (
                          <li key={d} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleInquireService('AI-Powered Web App / SaaS')}
                      className="mt-6 w-full rounded-xl border border-orange-200 bg-orange-50/70 hover:bg-[#F97316] hover:text-white py-2.5 font-display text-xs font-bold text-[#EA580C] transition cursor-pointer"
                    >
                      Request Quote →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-[#F5F0E6] py-16 sm:py-20 border-t border-[#173B57]/15">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-3.5">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-center text-[#0B1F33] mb-8">
              Frequently Asked Questions
            </h2>
            {SERVICES_PAGE_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className="rounded-2xl border border-[#173B57]/15 bg-white">
                  <h3 className="font-display text-base font-bold text-[#0B1F33]">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between px-6 py-4 text-left cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <span className="text-[#F97316] font-extrabold">{isOpen ? '−' : '+'}</span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm text-[#475569] leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer
        onSelectService={handleInquireService}
        handleNavClick={handleNavClick}
        whatsappDirectUrl={whatsappDirectUrl}
      />

      <MobileBottomNav activeSection="ai-solutions" handleNavClick={handleNavClick} />
    </div>
  );
}
