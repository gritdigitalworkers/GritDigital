import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS, CORE_SERVICES_BENTO } from '../data/agencyData';
import { AI_SERVICES_SECTION } from '../data/servicesData';
import { BrandLogo, DynamicIcon } from './Icons';
import { useTheme } from '../context/ThemeContext';

function ThemeToggleButton({ isDark, toggleTheme, className = '' }) {
  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      whileTap={{ scale: 0.92 }}
      aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      className={`relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#173B57]/18 dark:border-white/15 bg-white/90 dark:bg-[#0D2238]/90 text-[#0B1F33] dark:text-[#FDBA74] shadow-xs transition-all duration-200 hover:border-[#F97316] hover:text-[#F97316] dark:hover:border-[#F97316] dark:hover:text-[#F97316] cursor-pointer ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.svg
            key="sun-icon"
            initial={{ rotate: -65, scale: 0.6, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 65, scale: 0.6, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="h-[18px] w-[18px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2" />
            <path d="M12 20v2" />
            <path d="m4.93 4.93 1.41 1.41" />
            <path d="m17.66 17.66 1.41 1.41" />
            <path d="M2 12h2" />
            <path d="M20 12h2" />
            <path d="m6.34 17.66-1.41 1.41" />
            <path d="m19.07 4.93-1.41 1.41" />
          </motion.svg>
        ) : (
          <motion.svg
            key="moon-icon"
            initial={{ rotate: 65, scale: 0.6, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: -65, scale: 0.6, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="h-[17px] w-[17px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          </motion.svg>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

const DROPDOWN_PILLARS = [
  {
    heading: 'AI Studio & Automation',
    isAiGroup: true,
    items: [
      { id: 'ai-automation-workflow-integration', title: 'AI Workflow Automation', icon: 'zap', summary: 'Connect tools & eliminate manual work' },
      { id: 'ai-chatbot-development-integration', title: 'Custom AI Chatbots', icon: 'bot', summary: '24/7 RAG web & WhatsApp bots' },
      { id: 'ai-agents-business-assistants', title: 'Autonomous AI Agents', icon: 'cpu', summary: 'Multi-step sales & ops assistants' },
      { id: 'ai-lead-management-crm', title: 'AI CRM & API Sync', icon: 'target', summary: 'Instant qualification & calendar sync' },
    ],
  },
  {
    heading: 'Engineering & Product',
    items: [
      { id: 'ai-powered-web-saas', title: 'AI-Powered Web & SaaS', icon: 'sparkles', summary: 'React, Next.js & vector databases' },
      { id: 'full-stack-web-development', title: 'Full-Stack Web Apps', icon: 'code', summary: 'High-speed stores & custom portals' },
      { id: 'ui-ux-product-design', title: 'UI/UX Product Design', icon: 'layout', summary: 'Figma design systems & conversion UX' },
    ],
  },
  {
    heading: 'Growth & Search',
    items: [
      { id: 'technical-ai-seo', title: 'Technical & AI SEO', icon: 'search', summary: 'Core Web Vitals & programmatic SEO' },
      { id: 'crm-api-integrations', title: 'CRM & API Integrations', icon: 'message', summary: 'HubSpot, Stripe & webhook pipelines' },
      { id: 'conversion-growth-marketing', title: 'Conversion Marketing', icon: 'chart', summary: 'High-ROAS funnels & live analytics' },
    ],
  },
];

const ALL_LOOKUP = Object.fromEntries(
  [...CORE_SERVICES_BENTO, ...AI_SERVICES_SECTION.services].map((s) => [s.id, s])
);

export default function Navbar({
  isScrolled,
  mobileMenuOpen,
  setMobileMenuOpen,
  activeSection,
  handleNavClick,
  onSelectServiceItem,
}) {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();
  const [aiDropdownOpen, setAiDropdownOpen] = useState(false);
  const [mobileAiOpen, setMobileAiOpen] = useState(false);
  const dropdownRef = useRef(null);
  const closeTimerRef = useRef(null);
  const hoverOpenedAtRef = useRef(0);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setAiDropdownOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setAiDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, [setMobileMenuOpen]);

  const openDropdownOnHover = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    if (!aiDropdownOpen) hoverOpenedAtRef.current = Date.now();
    setAiDropdownOpen(true);
  };

  const closeDropdownWithDelay = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setAiDropdownOpen(false);
    }, 150);
  };

  const handleTriggerClick = (e) => {
    e.preventDefault();
    if (aiDropdownOpen && Date.now() - hoverOpenedAtRef.current < 260) {
      handleNavClick(e, 'ai-solutions');
      setAiDropdownOpen(false);
      return;
    }
    setAiDropdownOpen((prev) => !prev);
  };

  const handleChooseItem = (item, isAiGroup = false) => {
    setAiDropdownOpen(false);
    setMobileAiOpen(false);
    setMobileMenuOpen(false);
    if (isAiGroup) {
      navigate(`/services#${item.id}`, { state: { scrollToServiceId: item.id } });
      return;
    }
    if (onSelectServiceItem) {
      onSelectServiceItem(item);
    } else {
      handleNavClick(null, 'ai-solutions');
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-0 transition-[background-color,padding,box-shadow] duration-300 ${
        isScrolled || mobileMenuOpen || aiDropdownOpen
          ? 'bg-[#F5F0E6]/95 dark:bg-[#071422]/92 backdrop-blur-xl border-b border-[#173B57]/15 dark:border-white/10 py-3 lg:py-3.5 shadow-[0_4px_24px_-6px_rgba(11,31,51,0.08)] dark:shadow-[0_4px_28px_-6px_rgba(0,0,0,0.45)]'
          : 'bg-transparent py-4 lg:py-5 shadow-none'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo (Dark text logo on cream header) */}
        <div className="flex items-center shrink-0">
          <a
            href="#home"
            onClick={(e) => {
              setAiDropdownOpen(false);
              setMobileAiOpen(false);
              handleNavClick(e, 'home');
              setMobileMenuOpen(false);
            }}
            aria-label="Grit Digital Home"
            className="focus:outline-none cursor-pointer"
          >
            <BrandLogo darkText={true} />
          </a>
        </div>

        {/* Center Links */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-9" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const sectionId = link.href.replace('#', '');
            const isActive = activeSection === sectionId;
            const isAiSolutions = sectionId === 'ai-solutions';

            if (isAiSolutions) {
              const isHighlighted = isActive || aiDropdownOpen;
              return (
                <div
                  key={link.label}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={openDropdownOnHover}
                  onMouseLeave={closeDropdownWithDelay}
                >
                  <button
                    type="button"
                    onClick={handleTriggerClick}
                    aria-expanded={aiDropdownOpen}
                    aria-haspopup="true"
                    className={`group relative inline-flex items-center gap-1 py-2 font-display text-[15px] font-semibold tracking-tight transition-colors duration-200 cursor-pointer focus:outline-none ${
                      isHighlighted
                        ? 'text-[#F97316]'
                        : 'text-[#0B1F33] dark:text-slate-100 hover:text-[#F97316] dark:hover:text-[#F97316]'
                    }`}
                  >
                    <span className="relative inline-flex items-center gap-1.5 pb-1">
                      <span>{link.label}</span>
                      <svg
                        className={`h-3.5 w-3.5 opacity-80 transition-transform duration-200 ${
                          aiDropdownOpen ? 'rotate-180 text-[#F97316] opacity-100' : ''
                        }`}
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path d="M5.5 7.5L10 12l4.5-4.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <svg
                        className={`absolute -left-1 -bottom-2 w-[calc(100%+8px)] h-[9px] text-[#F97316] overflow-visible pointer-events-none transition-all duration-300 origin-center ${
                          aiDropdownOpen
                            ? 'opacity-0 scale-x-75 translate-y-1'
                            : isActive
                              ? 'opacity-100 scale-x-100 translate-y-0'
                              : 'opacity-0 scale-x-50 translate-y-1 group-hover:opacity-100 group-hover:scale-x-100 group-hover:translate-y-0'
                        }`}
                        viewBox="0 0 100 12"
                        fill="none"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M 0 6 Q 6.25 1, 12.5 6 T 25 6 T 37.5 6 T 50 6 T 62.5 6 T 75 6 T 87.5 6 T 100 6"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </button>

                  {/* Executive Dropdown Menu (Crisp White + Orange & Navy Palette) */}
                  <AnimatePresence>
                    {aiDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.985 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.985 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute -left-24 top-full pt-3 w-[720px] xl:w-[760px] z-50"
                      >
                        <div className="relative rounded-2xl border border-[#173B57]/15 dark:border-white/12 bg-white dark:bg-[#0B1E32] shadow-[0_22px_50px_-12px_rgba(11,31,51,0.14),0_2px_8px_rgba(249,115,22,0.06)] dark:shadow-[0_24px_60px_-12px_rgba(0,0,0,0.65)]">
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -top-[6px] left-[138px] h-3 w-3 rotate-45 rounded-tl-[2px] border-l border-t border-[#173B57]/15 dark:border-white/12 bg-white dark:bg-[#0B1E32]"
                          />

                          <div className="relative z-10 grid grid-cols-3 divide-x divide-[#173B57]/10 dark:divide-white/10 p-4 xl:p-5">
                            {DROPDOWN_PILLARS.map((pillar, colIdx) => (
                              <div
                                key={pillar.heading}
                                className={
                                  colIdx === 0 ? 'pr-3.5' : colIdx === 1 ? 'px-3.5' : 'pl-3.5'
                                }
                              >
                                <div className="mb-2.5 flex items-center gap-1.5 px-2">
                                  <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                                  <span className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-[#F97316]">
                                    {pillar.heading}
                                  </span>
                                </div>

                                <div className="space-y-1">
                                  {pillar.items.map((item) => {
                                    const entry = ALL_LOOKUP[item.id] || item;
                                    return (
                                      <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => handleChooseItem(item, Boolean(pillar.isAiGroup))}
                                        className="group/item flex w-full items-start gap-2.5 rounded-xl px-2.5 py-2.5 text-left transition-colors duration-150 hover:bg-[#F5F0E6] dark:hover:bg-white/[0.06] cursor-pointer"
                                      >
                                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#173B57]/15 dark:border-white/12 bg-[#FAF7F2] dark:bg-[#112A45] text-[#F97316] transition-all duration-200 group-hover/item:border-[#F97316] group-hover/item:bg-[#F97316] group-hover/item:text-white">
                                          <DynamicIcon name={item.icon || entry.icon} className="h-4 w-4" />
                                        </span>
                                        <span className="min-w-0 flex-1">
                                          <span className="flex items-center justify-between gap-1">
                                            <span className="font-display text-[13px] font-bold leading-snug text-[#0B1F33] dark:text-white transition-colors group-hover/item:text-[#F97316]">
                                              {item.title}
                                            </span>
                                            <span
                                              aria-hidden="true"
                                              className="text-[11px] font-bold text-[#F97316] opacity-0 -translate-x-1 transition-all duration-150 group-hover/item:opacity-100 group-hover/item:translate-x-0"
                                            >
                                              →
                                            </span>
                                          </span>
                                          <span className="mt-0.5 block text-[11.5px] leading-snug text-[#173B57]/80 dark:text-slate-300">
                                            {item.summary}
                                          </span>
                                        </span>
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="flex items-center justify-between gap-4 rounded-b-2xl border-t border-[#173B57]/10 dark:border-white/10 bg-[#FAF7F2] dark:bg-[#081726] px-5 py-3">
                            <span className="text-xs font-medium text-[#173B57] dark:text-slate-300">
                              <strong className="font-semibold text-[#0B1F33] dark:text-white">AI-First Studio</strong> · Full-Stack Engineering &amp; SEO
                            </span>

                            <div className="flex items-center gap-4 shrink-0">
                              <Link
                                to="/services"
                                onClick={() => setAiDropdownOpen(false)}
                                className="font-display text-xs font-bold text-[#F97316] transition-colors hover:text-[#EA580C]"
                              >
                                Full Services Catalog
                              </Link>
                              <button
                                type="button"
                                onClick={(e) => {
                                  setAiDropdownOpen(false);
                                  handleNavClick(e, 'contact');
                                }}
                                className="group/btn inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#F97316] to-[#EA580C] px-3.5 py-1.5 font-display text-xs font-bold text-white transition-all duration-200 hover:shadow-md hover:shadow-[#F97316]/25 cursor-pointer"
                              >
                                <span>Book Free AI Audit</span>
                                <span aria-hidden="true" className="transition-transform group-hover/btn:translate-x-1">→</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  setAiDropdownOpen(false);
                  handleNavClick(e, sectionId);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative py-2 font-display text-[15px] font-semibold tracking-tight transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'text-[#F97316]'
                    : 'text-[#0B1F33] dark:text-slate-100 hover:text-[#F97316] dark:hover:text-[#F97316]'
                }`}
              >
                <span className="relative inline-block pb-1">
                  {link.label}
                  <svg
                    className={`absolute -left-1 -bottom-2 w-[calc(100%+8px)] h-[9px] text-[#F97316] overflow-visible pointer-events-none transition-all duration-300 origin-center ${
                      isActive
                        ? 'opacity-100 scale-x-100 translate-y-0'
                        : 'opacity-0 scale-x-50 translate-y-1 group-hover:opacity-100 group-hover:scale-x-100 group-hover:translate-y-0'
                    }`}
                    viewBox="0 0 100 12"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M 0 6 Q 6.25 1, 12.5 6 T 25 6 T 37.5 6 T 50 6 T 62.5 6 T 75 6 T 87.5 6 T 100 6"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Dark Mode Toggle + Book Free AI Audit */}
        <div className="hidden lg:flex items-center gap-3">
          <ThemeToggleButton isDark={isDark} toggleTheme={toggleTheme} />
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href="#contact"
            onClick={(e) => {
              setAiDropdownOpen(false);
              handleNavClick(e, 'contact');
            }}
            className={`group inline-flex items-center justify-center gap-2 rounded-full bg-[#F97316] hover:bg-[#EA580C] px-6 py-2.5 font-display text-[14.5px] font-bold text-white shadow-lg shadow-[#F97316]/25 transition-colors duration-200 cursor-pointer ${
              activeSection === 'contact' ? 'ring-2 ring-[#F97316] ring-offset-2 ring-offset-white dark:ring-offset-[#071422]' : ''
            }`}
          >
            <span>Book Free AI Audit</span>
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </motion.a>
        </div>

        {/* Mobile Right Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggleButton isDark={isDark} toggleTheme={toggleTheme} className="h-9 w-9" />
          <a
            href="#contact"
            onClick={(e) => {
              handleNavClick(e, 'contact');
              setMobileMenuOpen(false);
              setMobileAiOpen(false);
            }}
            className="inline-flex items-center justify-center rounded-full bg-[#F97316] hover:bg-[#EA580C] px-3.5 py-2 font-display text-xs font-bold text-white shadow-md shadow-[#F97316]/25 active:scale-95 transition cursor-pointer"
          >
            Free AI Audit
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            className="inline-flex items-center justify-center rounded-xl border border-[#173B57]/15 dark:border-white/15 bg-white dark:bg-[#0D2238] p-2 text-[#0B1F33] dark:text-white shadow-xs transition hover:bg-[#FAF7F2] dark:hover:bg-[#14304D] active:scale-95 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (Adapts to Light & Dark Theme) */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out ${
          mobileMenuOpen
            ? 'max-h-[82vh] overflow-y-auto opacity-100 shadow-[0_18px_36px_-12px_rgba(11,31,51,0.12)] dark:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.6)]'
            : 'max-h-0 opacity-0'
        } bg-[#F5F0E6]/98 dark:bg-[#071422]/98 backdrop-blur-2xl border-b border-[#173B57]/15 dark:border-white/10`}
      >
        <div className="space-y-1.5 px-4 pt-3 pb-5">
          {NAV_LINKS.map((link, idx) => {
            const sectionId = link.href.replace('#', '');
            const isActive = activeSection === sectionId;
            const isAiSolutions = sectionId === 'ai-solutions';

            if (isAiSolutions) {
              return (
                <div key={link.label}>
                  <button
                    type="button"
                    onClick={() => setMobileAiOpen((prev) => !prev)}
                    aria-expanded={mobileAiOpen}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium transition cursor-pointer ${
                      isActive || mobileAiOpen
                        ? 'text-[#F97316] bg-white dark:bg-[#0F263E] font-semibold shadow-xs'
                        : 'text-[#0B1F33] dark:text-slate-100 hover:bg-white/60 dark:hover:bg-white/[0.06]'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-[11px] font-semibold text-[#F97316]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{link.label}</span>
                    </span>
                    <svg
                      className={`h-4 w-4 text-[#F97316] transition-transform duration-200 ${
                        mobileAiOpen ? 'rotate-180' : ''
                      }`}
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M5.5 7.5L10 12l4.5-4.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>

                  <AnimatePresence initial={false}>
                    {mobileAiOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div className="ml-6 mt-1.5 mb-2 border-l-2 border-[#173B57]/15 dark:border-white/15 pl-3 space-y-3 py-1">
                          {DROPDOWN_PILLARS.map((pillar) => (
                            <div key={pillar.heading}>
                              <span className="block px-2 pb-1 font-display text-[10px] font-bold uppercase tracking-[0.14em] text-[#F97316]">
                                {pillar.heading}
                              </span>
                              <div className="space-y-0.5">
                                {pillar.items.map((item) => (
                                  <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => handleChooseItem(item, Boolean(pillar.isAiGroup))}
                                    className="flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left transition hover:bg-white dark:hover:bg-white/[0.06] cursor-pointer"
                                  >
                                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#173B57]/15 dark:border-white/12 bg-white dark:bg-[#0F263E] text-[#F97316]">
                                      <DynamicIcon name={item.icon} className="h-3.5 w-3.5" />
                                    </span>
                                    <span className="font-display text-[13px] font-semibold text-[#0B1F33] dark:text-slate-100 truncate">
                                      {item.title}
                                    </span>
                                  </button>
                                ))}
                              </div>
                            </div>
                          ))}

                          <Link
                            to="/services"
                            onClick={() => {
                              setMobileAiOpen(false);
                              setMobileMenuOpen(false);
                            }}
                            className="mx-2 inline-flex items-center gap-1.5 pt-1 font-display text-xs font-bold text-[#F97316]"
                          >
                            <span>Full Services Catalog</span>
                            <span aria-hidden="true">→</span>
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  handleNavClick(e, sectionId);
                  setMobileMenuOpen(false);
                  setMobileAiOpen(false);
                }}
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium transition ${
                  isActive
                    ? 'text-[#F97316] bg-white dark:bg-[#0F263E] font-semibold shadow-xs'
                    : 'text-[#0B1F33] dark:text-slate-100 hover:bg-white/60 dark:hover:bg-white/[0.06]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono text-[11px] font-semibold text-[#F97316]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{link.label}</span>
                </span>
                <span className="text-xs text-[#F97316]">→</span>
              </a>
            );
          })}
          <div className="pt-2.5">
            <a
              href="#contact"
              onClick={(e) => {
                handleNavClick(e, 'contact');
                setMobileMenuOpen(false);
                setMobileAiOpen(false);
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F97316] hover:bg-[#EA580C] px-6 py-3 text-center font-display text-sm font-bold text-white shadow-lg shadow-[#F97316]/25 transition"
            >
              <span>Book Free AI Audit →</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
